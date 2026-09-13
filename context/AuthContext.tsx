import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type AppRole =
  | 'super_admin'
  | 'secretario_tecnico'
  | 'medico_avaliador'
  | 'ouvidor'
  | 'atleta';

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  /** false enquanto os papéis do usuário autenticado ainda não foram carregados */
  rolesReady: boolean;
  roles: AppRole[];
  isAdmin: boolean;
  isAthlete: boolean;
  passwordRecoveryPending: boolean;
  clearPasswordRecovery: () => void;
  signIn: (email: string, password: string) => Promise<{ error?: string; roles?: AppRole[] }>;
  signUp: (input: {
    email: string;
    password: string;
    nome: string;
    cpf?: string;
  }) => Promise<{ error?: string; needsEmailConfirmation?: boolean }>;
  signOut: () => Promise<void>;
  resetPassword: (
    email: string,
    options?: { portal?: 'admin' | 'athlete' }
  ) => Promise<{ error?: string }>;
  updatePassword: (password: string) => Promise<{ error?: string }>;
  refreshRoles: () => Promise<AppRole[]>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const ADMIN_ROLES: AppRole[] = [
  'super_admin',
  'secretario_tecnico',
  'medico_avaliador',
  'ouvidor',
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [rolesReady, setRolesReady] = useState(false);
  const [passwordRecoveryPending, setPasswordRecoveryPending] = useState(false);

  const refreshRoles = useCallback(async (userId?: string): Promise<AppRole[]> => {
    const uid = userId || user?.id;
    if (!uid || !isSupabaseConfigured) {
      setRoles([]);
      setRolesReady(true);
      return [];
    }

    setRolesReady(false);
    const { data, error } = await supabase
      .from('papeis_usuario')
      .select('papel, status')
      .eq('perfil_id', uid)
      .eq('status', 'ativo');

    if (error) {
      console.error('[FPLP Auth] papeis_usuario', error);
      setRoles([]);
      setRolesReady(true);
      return [];
    }

    const next = (data || []).map((r: { papel: AppRole }) => r.papel);
    setRoles(next);
    setRolesReady(true);
    return next;
  }, [user?.id]);

  const clearPasswordRecovery = useCallback(() => {
    setPasswordRecoveryPending(false);
  }, []);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false);
        setRolesReady(true);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await refreshRoles(data.session.user.id);
      } else {
        setRoles([]);
        setRolesReady(true);
      }
      if (mounted) setLoading(false);
    };

    void init();

    const { data: sub } = supabase.auth.onAuthStateChange(async (event, nextSession) => {
      if (event === 'PASSWORD_RECOVERY') {
        setPasswordRecoveryPending(true);
      }
      if (event === 'SIGNED_IN' && typeof window !== 'undefined') {
        const path = window.location.pathname;
        if (path.startsWith('/redefinir-senha')) {
          setPasswordRecoveryPending(true);
        }
      }

      setSession(nextSession);
      setUser(nextSession?.user ?? null);

      if (nextSession?.user) {
        // Evita deadlocks conhecidos do Supabase: não await longo dentro do callback
        void refreshRoles(nextSession.user.id);
      } else {
        setRoles([]);
        setRolesReady(true);
        setPasswordRecoveryPending(false);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [refreshRoles]);

  const signIn = async (email: string, password: string) => {
    setRolesReady(false);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setRolesReady(true);
      return { error: error.message };
    }
    const uid = data.user?.id;
    const nextRoles = uid ? await refreshRoles(uid) : [];
    return { roles: nextRoles };
  };

  const signUp = async (input: {
    email: string;
    password: string;
    nome: string;
    cpf?: string;
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: {
          nome: input.nome,
          cpf: input.cpf || '',
        },
      },
    });
    if (error) return { error: error.message };

    if (data.user) {
      await supabase.from('papeis_usuario').upsert(
        {
          perfil_id: data.user.id,
          papel: 'atleta',
          rotulo: 'Atleta / Filiado',
          status: 'ativo',
        },
        { onConflict: 'perfil_id,papel' }
      );

      if (input.cpf) {
        await supabase.from('perfis').update({ cpf: input.cpf, nome: input.nome }).eq('id', data.user.id);
      }
    }

    return {
      needsEmailConfirmation: !data.session,
    };
  };

  const signOut = async () => {
    // Limpa estado local imediatamente para o UI não “voltar” ao painel
    setSession(null);
    setUser(null);
    setRoles([]);
    setRolesReady(true);
    setPasswordRecoveryPending(false);
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('[FPLP Auth] signOut', error);
    }
  };

  const resetPassword = async (email: string, options?: { portal?: 'admin' | 'athlete' }) => {
    const portal = options?.portal === 'admin' ? 'admin' : 'athlete';
    const redirectTo = `${window.location.origin}/redefinir-senha?portal=${portal}`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) return { error: error.message };
    return {};
  };

  const updatePassword = async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return { error: error.message };
    return {};
  };

  const isAdmin = roles.some((r) => ADMIN_ROLES.includes(r));
  const isAthlete = roles.includes('atleta') || (!isAdmin && !!user);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      loading,
      rolesReady,
      roles,
      isAdmin,
      isAthlete,
      passwordRecoveryPending,
      clearPasswordRecovery,
      signIn,
      signUp,
      signOut,
      resetPassword,
      updatePassword,
      refreshRoles: async () => refreshRoles(),
    }),
    [
      session,
      user,
      loading,
      rolesReady,
      roles,
      isAdmin,
      isAthlete,
      passwordRecoveryPending,
      clearPasswordRecovery,
      refreshRoles,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
