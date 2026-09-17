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
  /** false enquanto o vínculo com cadastro de atleta ainda não foi verificado */
  athleteProfileReady: boolean;
  /** true se existe linha em `atletas` vinculada ao usuário */
  hasAthleteProfile: boolean;
  roles: AppRole[];
  isAdmin: boolean;
  isAthlete: boolean;
  passwordRecoveryPending: boolean;
  clearPasswordRecovery: () => void;
  signIn: (email: string, password: string) => Promise<{
    error?: string;
    roles?: AppRole[];
    hasAthleteProfile?: boolean;
  }>;
  signUp: (input: {
    email: string;
    password: string;
    nome: string;
    cpf?: string;
  }) => Promise<{ error?: string; needsEmailConfirmation?: boolean; hasAthleteProfile?: boolean }>;
  signOut: () => Promise<void>;
  resetPassword: (
    email: string,
    options?: { portal?: 'admin' | 'athlete' }
  ) => Promise<{ error?: string }>;
  updatePassword: (password: string) => Promise<{ error?: string }>;
  refreshRoles: () => Promise<AppRole[]>;
  ensureAthleteProfile: (opts?: { nome?: string; cpf?: string }) => Promise<boolean>;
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
  const [athleteProfileReady, setAthleteProfileReady] = useState(true);
  const [hasAthleteProfile, setHasAthleteProfile] = useState(false);
  const [passwordRecoveryPending, setPasswordRecoveryPending] = useState(false);

  const checkAthleteRow = useCallback(async (uid: string): Promise<boolean> => {
    const { data, error } = await supabase
      .from('atletas')
      .select('id')
      .eq('usuario_id', uid)
      .maybeSingle();
    if (error) {
      console.error('[FPLP Auth] atletas', error);
      return false;
    }
    return !!data?.id;
  }, []);

  const ensureAthleteProfile = useCallback(
    async (opts?: { nome?: string; cpf?: string }): Promise<boolean> => {
      if (!isSupabaseConfigured) return false;
      const {
        data: { session: current },
      } = await supabase.auth.getSession();
      const uid = current?.user?.id;
      if (!uid) {
        setHasAthleteProfile(false);
        setAthleteProfileReady(true);
        return false;
      }

      setAthleteProfileReady(false);
      const { error } = await supabase.rpc('fn_garantir_cadastro_atleta_sessao', {
        p_nome: opts?.nome || null,
        p_cpf: opts?.cpf || null,
      });
      if (error) {
        console.error('[FPLP Auth] fn_garantir_cadastro_atleta_sessao', error);
      }

      const ok = await checkAthleteRow(uid);
      setHasAthleteProfile(ok);
      setAthleteProfileReady(true);
      return ok;
    },
    [checkAthleteRow]
  );

  const refreshRoles = useCallback(async (userId?: string): Promise<AppRole[]> => {
    const uid = userId || user?.id;
    if (!uid || !isSupabaseConfigured) {
      setRoles([]);
      setRolesReady(true);
      setHasAthleteProfile(false);
      setAthleteProfileReady(true);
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

    const hydrateAthlete = async (uid: string, nextRoles: AppRole[]) => {
      const isAdminOnly =
        nextRoles.some((r) => ADMIN_ROLES.includes(r)) && !nextRoles.includes('atleta');
      if (isAdminOnly) {
        if (!mounted) return;
        setHasAthleteProfile(false);
        setAthleteProfileReady(true);
        return;
      }
      if (!mounted) return;
      setAthleteProfileReady(false);
      const { error } = await supabase.rpc('fn_garantir_cadastro_atleta_sessao', {
        p_nome: null,
        p_cpf: null,
      });
      if (error) console.error('[FPLP Auth] ensure on session', error);
      const ok = await checkAthleteRow(uid);
      if (!mounted) return;
      setHasAthleteProfile(ok);
      setAthleteProfileReady(true);
    };

    const init = async () => {
      if (!isSupabaseConfigured) {
        setLoading(false);
        setRolesReady(true);
        setAthleteProfileReady(true);
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      if (data.session?.user) {
        const nextRoles = await refreshRoles(data.session.user.id);
        await hydrateAthlete(data.session.user.id, nextRoles);
      } else {
        setRoles([]);
        setRolesReady(true);
        setHasAthleteProfile(false);
        setAthleteProfileReady(true);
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
        void (async () => {
          const nextRoles = await refreshRoles(nextSession.user!.id);
          await hydrateAthlete(nextSession.user!.id, nextRoles);
        })();
      } else {
        setRoles([]);
        setRolesReady(true);
        setHasAthleteProfile(false);
        setAthleteProfileReady(true);
        setPasswordRecoveryPending(false);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [refreshRoles, checkAthleteRow]);

  const signIn = async (email: string, password: string) => {
    setRolesReady(false);
    setAthleteProfileReady(false);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setRolesReady(true);
      setAthleteProfileReady(true);
      return { error: error.message };
    }
    const uid = data.user?.id;
    const nextRoles = uid ? await refreshRoles(uid) : [];
    const adminOnly =
      nextRoles.some((r) => ADMIN_ROLES.includes(r)) && !nextRoles.includes('atleta');

    if (adminOnly) {
      setHasAthleteProfile(false);
      setAthleteProfileReady(true);
      return { roles: nextRoles, hasAthleteProfile: false };
    }

    const ok = uid ? await ensureAthleteProfile() : false;
    if (!ok) {
      setSession(null);
      setUser(null);
      setRoles([]);
      setRolesReady(true);
      setHasAthleteProfile(false);
      setAthleteProfileReady(true);
      await supabase.auth.signOut();
      return {
        error:
          'Não encontramos um cadastro de atleta para esta conta. Conclua o cadastro em /cadastro ou fale com a secretaria.',
      };
    }

    return { roles: nextRoles, hasAthleteProfile: true };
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
      // Trigger no banco já cria perfil + atleta; reforçamos via RPC se houver sessão
      if (data.session) {
        const ok = await ensureAthleteProfile({ nome: input.nome, cpf: input.cpf });
        await refreshRoles(data.user.id);
        if (!ok) {
          await supabase.auth.signOut();
          setSession(null);
          setUser(null);
          setRoles([]);
          setHasAthleteProfile(false);
          return {
            error:
              'Conta criada, mas o cadastro de atleta não foi concluído. Tente novamente ou fale com a secretaria.',
          };
        }
        return { hasAthleteProfile: true };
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
    setHasAthleteProfile(false);
    setAthleteProfileReady(true);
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
  // Só é atleta com papel explícito + cadastro vinculado (evita painel "Nenhum")
  const isAthlete = roles.includes('atleta') && hasAthleteProfile;

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      loading,
      rolesReady,
      athleteProfileReady,
      hasAthleteProfile,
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
      ensureAthleteProfile,
    }),
    [
      session,
      user,
      loading,
      rolesReady,
      athleteProfileReady,
      hasAthleteProfile,
      roles,
      isAdmin,
      isAthlete,
      passwordRecoveryPending,
      clearPasswordRecovery,
      refreshRoles,
      ensureAthleteProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
