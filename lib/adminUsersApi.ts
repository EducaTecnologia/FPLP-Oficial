import { supabase, isSupabaseConfigured } from './supabase';
import type { AdminUser } from '../context/AdminDataContext';

const ADMIN_PAPEIS = [
  'super_admin',
  'secretario_tecnico',
  'medico_avaliador',
  'ouvidor',
] as const;

type DbPapel = (typeof ADMIN_PAPEIS)[number];

const toUiRole = (papel: string): AdminUser['role'] => {
  switch (papel) {
    case 'super_admin':
      return 'super_admin';
    case 'medico_avaliador':
      return 'medical_examiner';
    case 'ouvidor':
      return 'ombudsman';
    default:
      return 'technical_secretary';
  }
};

const toDbPapel = (role: AdminUser['role']): DbPapel => {
  switch (role) {
    case 'super_admin':
      return 'super_admin';
    case 'medical_examiner':
      return 'medico_avaliador';
    case 'ombudsman':
      return 'ouvidor';
    default:
      return 'secretario_tecnico';
  }
};

const defaultLabel = (role: AdminUser['role']) => {
  switch (role) {
    case 'super_admin':
      return 'Administrador Geral';
    case 'medical_examiner':
      return 'Médico Perito / Classificador';
    case 'ombudsman':
      return 'Ouvidor & Compliance';
    default:
      return 'Secretário Técnico';
  }
};

const mapRow = (row: any): AdminUser => ({
  id: row.id,
  name: row.perfis?.nome || row.nome || 'Sem nome',
  email: row.perfis?.email || row.email || '',
  role: toUiRole(row.papel),
  roleLabel: row.rotulo || defaultLabel(toUiRole(row.papel)),
  status: row.status === 'ativo' ? 'active' : 'inactive',
  lastAccess: row.ultimo_acesso
    ? new Date(row.ultimo_acesso).toLocaleString('pt-BR')
    : 'Nunca acessou',
});

export async function listAdminUsers(): Promise<AdminUser[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('papeis_usuario')
    .select('id, papel, rotulo, status, ultimo_acesso, perfil_id, perfis(nome, email)')
    .in('papel', [...ADMIN_PAPEIS])
    .order('criado_em', { ascending: true });
  if (error) {
    console.error('[FPLP AdminUsers] list', error);
    return [];
  }
  return (data || []).map(mapRow);
}

export const adminUsersApi = {
  list: listAdminUsers,

  /** Convida por e-mail (Edge Function) ou concede papel se a conta já existir. */
  invite: async (input: {
    name: string;
    email: string;
    role: AdminUser['role'];
    roleLabel?: string;
  }): Promise<{ user: AdminUser; message: string; invited: boolean }> => {
    const papel = toDbPapel(input.role);
    const rotulo = input.roleLabel || defaultLabel(input.role);
    const redirectTo = `${window.location.origin}${window.location.pathname || '/'}#/login`;

    const { data, error } = await supabase.functions.invoke('convidar-admin', {
      body: {
        email: input.email.trim().toLowerCase(),
        nome: input.name.trim(),
        papel,
        rotulo,
        redirectTo,
      },
    });

    if (error) {
      throw new Error(error.message || 'Falha ao chamar convite de administrador');
    }
    if (data?.error) {
      throw new Error(data.error);
    }

    const rows = await listAdminUsers();
    const user =
      rows.find((u) => u.email.toLowerCase() === input.email.trim().toLowerCase() && u.role === input.role) ||
      rows.find((u) => u.email.toLowerCase() === input.email.trim().toLowerCase());

    if (!user) {
      // Fallback mínimo se listagem atrasar
      return {
        user: {
          id: data?.papel?.id || `tmp-${Date.now()}`,
          name: input.name,
          email: input.email.trim().toLowerCase(),
          role: input.role,
          roleLabel: rotulo,
          status: 'active',
          lastAccess: 'Nunca acessou',
        },
        message: data?.message || 'Convite processado.',
        invited: Boolean(data?.invited),
      };
    }

    return {
      user,
      message: data?.message || 'Convite processado.',
      invited: Boolean(data?.invited),
    };
  },

  grant: async (input: {
    name: string;
    email: string;
    role: AdminUser['role'];
    roleLabel?: string;
  }): Promise<AdminUser> => {
    // Preferir convite (cria conta se necessário)
    const result = await adminUsersApi.invite(input);
    return result.user;
  },

  setStatus: async (papelId: string, status: 'active' | 'inactive') => {
    const { error } = await supabase
      .from('papeis_usuario')
      .update({ status: status === 'active' ? 'ativo' : 'inativo' })
      .eq('id', papelId);
    if (error) throw error;
  },

  revoke: async (papelId: string) => {
    const { error } = await supabase.from('papeis_usuario').delete().eq('id', papelId);
    if (error) throw error;
  },
};
