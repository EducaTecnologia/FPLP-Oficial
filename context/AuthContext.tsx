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
  roles: AppRole[];
  isAdmin: boolean;
  isAthlete: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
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

  const refreshRoles = useCallback(async (userId?: string): Promise<AppRole[]> => {
    const uid = userId || user?.id;
    if (!uid || !isSupabaseConfigured) {
      setRoles([]);
      return [];
    }

    const { data, error } = await supabase
      .from('papeis_usuario')
      .select('papel, status')
      .eq('perfil_id', uid)
      .eq('status', 'ativo');

    if (error) {
      console.error('[FPLP Auth] papeis_usuario', error);
      setRoles([]);
      return [];
    }

    const next = (data || []).map((r: { papel: AppRole }) => r.papel);
    setRoles(next);
    return next;
  }, [user?.id]);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        await refreshRoles(data.session.user.id);
      }
      setLoading(false);
    };

    void init();

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        await refreshRoles(nextSession.user.id);
      } else {
        setRoles([]);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [refreshRoles]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return {};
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

    // Papel padrão atleta (quando sessão já vem confirmada)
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
    await supabase.auth.signOut();
    setRoles([]);
  };

  const resetPassword = async (email: string, options?: { portal?: 'admin' | 'athlete' }) => {
    const path = options?.portal === 'admin' ? '/admin/login' : '/login';
    const redirectTo = `${window.location.origin}${path}`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) return { error: error.message };
    return {};
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      loading,
      roles,
      isAdmin: roles.some((r) => ADMIN_ROLES.includes(r)),
      isAthlete: roles.includes('atleta') || (!roles.some((r) => ADMIN_ROLES.includes(r)) && !!user),
      signIn,
      signUp,
      signOut,
      resetPassword,
      refreshRoles: async () => refreshRoles(),
    }),
    [session, user, loading, roles, refreshRoles]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
