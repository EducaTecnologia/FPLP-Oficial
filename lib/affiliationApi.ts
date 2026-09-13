import { supabase, isSupabaseConfigured } from './supabase';
import {
  mapAffiliationRequest,
  mapPageContent,
  type AffiliationAttachment,
  type AffiliationRequest,
  type AffiliationRequestStatus,
  type AffiliationRequestType,
  type PageContent,
} from './affiliationMappers';

const logErr = (scope: string, error: unknown) => {
  console.error(`[FPLP Filiação] ${scope}`, error);
};

export type CreateAffiliationInput = {
  tipo: AffiliationRequestType;
  nome: string;
  documento: string;
  email: string;
  whatsapp: string;
  modalidade?: string;
  ehParatleta?: boolean;
  valorAnuidade: number;
  anoReferencia: number;
  observacoes?: string;
  anexos?: AffiliationAttachment[];
  comprovanteUrl?: string;
};

const sanitizeFileName = (name: string) =>
  name.replace(/[^\w.\-()+ ]+/g, '_').replace(/\s+/g, '_').slice(0, 80);

export async function getPageContent(slug: string): Promise<PageContent | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from('conteudo_paginas')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  if (error) {
    logErr('getPageContent', error);
    return null;
  }
  return data ? mapPageContent(data) : null;
}

export async function listAffiliationRequests(): Promise<AffiliationRequest[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase
    .from('solicitacoes_filiacao')
    .select('*')
    .order('criado_em', { ascending: false });
  if (error) {
    logErr('listAffiliationRequests', error);
    return [];
  }
  return (data || []).map(mapAffiliationRequest);
}

export const affiliationApi = {
  uploadAttachment: async (
    file: File,
    tipo: AffiliationAttachment['tipo']
  ): Promise<AffiliationAttachment> => {
    const ext = file.name.includes('.') ? file.name.split('.').pop() : 'bin';
    const path = `filiacao/${tipo}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(file.name) || `arquivo.${ext}`}`;

    const { error } = await supabase.storage.from('comprovantes').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || undefined,
    });
    if (error) {
      logErr('uploadAttachment', error);
      throw error;
    }

    // Bucket privado: URL assinada curta para o solicitante; admin gera nova depois
    const { data: signed, error: signErr } = await supabase.storage
      .from('comprovantes')
      .createSignedUrl(path, 60 * 60 * 24 * 7);
    if (signErr) {
      logErr('signAttachment', signErr);
    }

    return {
      tipo,
      nome: file.name,
      path,
      url: signed?.signedUrl || '',
      tamanho: file.size,
      mime: file.type || 'application/octet-stream',
    };
  },

  getAttachmentUrl: async (path: string) => {
    const { data, error } = await supabase.storage
      .from('comprovantes')
      .createSignedUrl(path, 60 * 30);
    if (error) {
      logErr('getAttachmentUrl', error);
      throw error;
    }
    return data.signedUrl;
  },

  createRequest: async (input: CreateAffiliationInput) => {
    const anexos = input.anexos || [];
    const comprovante =
      input.comprovanteUrl ||
      anexos.find((a) => a.tipo === 'comprovante_pix')?.url ||
      null;

    const { data, error } = await supabase
      .from('solicitacoes_filiacao')
      .insert({
        tipo: input.tipo,
        nome: input.nome,
        documento: input.documento,
        email: input.email,
        whatsapp: input.whatsapp,
        modalidade: input.modalidade || null,
        eh_paratleta: Boolean(input.ehParatleta),
        valor_anuidade: input.valorAnuidade,
        ano_referencia: input.anoReferencia,
        observacoes: input.observacoes || '',
        anexos,
        comprovante_url: comprovante,
        status: 'pendente',
      })
      .select('*')
      .single();
    if (error) {
      logErr('createRequest', error);
      throw error;
    }
    return mapAffiliationRequest(data);
  },

  updateStatus: async (
    id: string,
    status: AffiliationRequestStatus,
    notasAdmin?: string
  ) => {
    const payload: Record<string, unknown> = {
      status,
      revisado_em: new Date().toISOString(),
    };
    if (notasAdmin !== undefined) payload.notas_admin = notasAdmin;
    const { error } = await supabase
      .from('solicitacoes_filiacao')
      .update(payload)
      .eq('id', id);
    if (error) {
      logErr('updateStatus', error);
      throw error;
    }
  },

  updatePageContent: async (
    slug: string,
    patch: Partial<Pick<PageContent, 'titulo' | 'subtitulo' | 'heroImagem' | 'conteudo' | 'ativo'>>
  ) => {
    const payload: Record<string, unknown> = {};
    if (patch.titulo !== undefined) payload.titulo = patch.titulo;
    if (patch.subtitulo !== undefined) payload.subtitulo = patch.subtitulo;
    if (patch.heroImagem !== undefined) payload.hero_imagem = patch.heroImagem;
    if (patch.conteudo !== undefined) payload.conteudo = patch.conteudo;
    if (patch.ativo !== undefined) payload.ativo = patch.ativo;
    const { error } = await supabase.from('conteudo_paginas').update(payload).eq('slug', slug);
    if (error) {
      logErr('updatePageContent', error);
      throw error;
    }
  },

  listRequests: listAffiliationRequests,
  getPage: getPageContent,
};
