export type AffiliationRequestType = 'atleta' | 'entidade';
export type AffiliationRequestStatus =
  | 'pendente'
  | 'em_analise'
  | 'aprovada'
  | 'recusada'
  | 'cancelada';

export type AffiliationAttachment = {
  tipo: 'documento_id' | 'atestado' | 'residencia' | 'declaracao_clube' | 'comprovante_pix' | 'outro';
  nome: string;
  path: string;
  url: string;
  tamanho?: number;
  mime?: string;
};

export type AffiliationRequest = {
  id: string;
  tipo: AffiliationRequestType;
  nome: string;
  documento: string;
  email: string;
  whatsapp: string;
  modalidade?: string;
  ehParatleta: boolean;
  valorAnuidade: number;
  anoReferencia: number;
  status: AffiliationRequestStatus;
  observacoes: string;
  notasAdmin: string;
  comprovanteUrl?: string;
  anexos: AffiliationAttachment[];
  criadoEm: string;
};

export type PageContent = {
  slug: string;
  titulo: string;
  subtitulo: string;
  heroImagem: string;
  conteudo: Record<string, unknown>;
  ativo: boolean;
};

export const mapAffiliationRequest = (row: any): AffiliationRequest => ({
  id: row.id,
  tipo: row.tipo,
  nome: row.nome || '',
  documento: row.documento || '',
  email: row.email || '',
  whatsapp: row.whatsapp || '',
  modalidade: row.modalidade || undefined,
  ehParatleta: Boolean(row.eh_paratleta),
  valorAnuidade: Number(row.valor_anuidade) || 0,
  anoReferencia: Number(row.ano_referencia) || new Date().getFullYear(),
  status: row.status,
  observacoes: row.observacoes || '',
  notasAdmin: row.notas_admin || '',
  comprovanteUrl: row.comprovante_url || undefined,
  anexos: Array.isArray(row.anexos) ? row.anexos : [],
  criadoEm: row.criado_em || '',
});

export const mapPageContent = (row: any): PageContent => ({
  slug: row.slug,
  titulo: row.titulo || '',
  subtitulo: row.subtitulo || '',
  heroImagem: row.hero_imagem || '',
  conteudo: (row.conteudo as Record<string, unknown>) || {},
  ativo: row.ativo !== false,
});

export const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
