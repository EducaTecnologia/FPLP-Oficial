import type {
  ContactMessage,
  ContactSettings,
  FederationDirector,
  FederationInfo,
  PlatformSettings,
  RankingEntry,
  ResultsDoc,
  SocialMediaSetting,
  TransparencyDoc,
  AuditLogEntry,
} from '../context/AdminDataContext';
import type { Competition, Modality, NewsItem } from '../types';

type DirectorStatusDb = 'ativo' | 'honorario' | 'ex_membro';
type DirectorStatusUi = FederationDirector['status'];

const diretorStatusToUi = (s: DirectorStatusDb): DirectorStatusUi => {
  if (s === 'honorario') return 'honorary';
  if (s === 'ex_membro') return 'former';
  return 'active';
};

const diretorStatusToDb = (s: DirectorStatusUi): DirectorStatusDb => {
  if (s === 'honorary') return 'honorario';
  if (s === 'former') return 'ex_membro';
  return 'ativo';
};

export const mapModality = (row: any): Modality => ({
  id: row.id,
  name: row.nome,
  description: row.descricao || '',
  imageUrl: row.imagem_url || '',
  isPara: Boolean(row.eh_para),
});

export const modalityToDb = (m: Partial<Modality> & { name?: string }) => ({
  nome: m.name,
  descricao: m.description ?? '',
  imagem_url: m.imageUrl ?? '',
  eh_para: m.isPara ?? false,
});

export const mapCompetition = (row: any): Competition => ({
  id: row.id,
  title: row.titulo,
  date: row.data_evento || '',
  location: row.local || '',
  modality: row.modalidade || '',
  status: row.status,
  image: row.imagem || undefined,
});

export const competitionToDb = (c: Partial<Competition>) => ({
  titulo: c.title,
  data_evento: c.date ?? '',
  local: c.location ?? '',
  modalidade: c.modality ?? '',
  status: c.status,
  imagem: c.image ?? null,
});

export const mapRanking = (row: any): RankingEntry => ({
  id: Number(row.id),
  name: row.nome,
  club: row.clube || '',
  modality: row.modalidade || '',
  category: row.categoria || '',
  sex: row.sexo,
  points: Number(row.pontos) || 0,
});

export const rankingToDb = (r: Partial<RankingEntry>) => ({
  nome: r.name,
  clube: r.club ?? '',
  modalidade: r.modality ?? '',
  categoria: r.category ?? '',
  sexo: r.sex,
  pontos: r.points ?? 0,
});

export const mapResultsDoc = (row: any): ResultsDoc => ({
  id: row.id,
  title: row.titulo,
  date: row.data_documento || '',
  modality: row.modalidade || '',
  pdfUrl: row.pdf_url || '',
});

export const resultsDocToDb = (d: Partial<ResultsDoc>) => ({
  titulo: d.title,
  data_documento: d.date ?? '',
  modalidade: d.modality ?? '',
  pdf_url: d.pdfUrl ?? '',
});

export const mapNews = (row: any): NewsItem => ({
  id: row.id,
  title: row.titulo,
  excerpt: row.resumo || '',
  content: row.conteudo || undefined,
  author: row.autor || undefined,
  readTime: row.tempo_leitura || undefined,
  tags: row.tags || [],
  featured: Boolean(row.destaque),
  date: row.data_publicacao || '',
  category: row.categoria || '',
  imageUrl: row.imagem_url || '',
});

export const newsToDb = (n: Partial<NewsItem>) => ({
  titulo: n.title,
  resumo: n.excerpt ?? '',
  conteudo: n.content ?? null,
  autor: n.author ?? null,
  tempo_leitura: n.readTime ?? null,
  tags: n.tags ?? [],
  destaque: n.featured ?? false,
  data_publicacao: n.date ?? '',
  categoria: n.category ?? '',
  imagem_url: n.imageUrl ?? '',
});

export const mapGallery = (row: any) => ({
  id: row.id as string,
  type: row.tipo as 'photo' | 'video',
  url: row.url as string,
  title: (row.titulo || '') as string,
  date: (row.data_midia || undefined) as string | undefined,
  event: (row.evento || undefined) as string | undefined,
});

export const galleryToDb = (g: {
  type?: 'photo' | 'video';
  url?: string;
  title?: string;
  date?: string;
  event?: string;
}) => ({
  tipo: g.type,
  url: g.url,
  titulo: g.title ?? '',
  data_midia: g.date ?? null,
  evento: g.event ?? null,
});

export const mapDirector = (row: any): FederationDirector => ({
  id: row.id,
  name: row.nome,
  role: row.cargo,
  image: row.imagem || '',
  status: diretorStatusToUi(row.status),
  bio: row.bio || undefined,
});

export const directorToDb = (d: Partial<FederationDirector>) => ({
  nome: d.name,
  cargo: d.role,
  imagem: d.image ?? '',
  status: d.status ? diretorStatusToDb(d.status) : undefined,
  bio: d.bio ?? null,
});

export const mapTransparencyDoc = (row: any): TransparencyDoc => ({
  id: row.id,
  title: row.titulo,
  category: row.categoria,
  year: Number(row.ano),
  date: row.data_documento || '',
  fileSize: row.tamanho_arquivo || '',
  pdfUrl: row.pdf_url || '',
});

export const transparencyToDb = (d: Partial<TransparencyDoc>) => ({
  titulo: d.title,
  categoria: d.category,
  ano: d.year,
  data_documento: d.date ?? '',
  tamanho_arquivo: d.fileSize ?? '',
  pdf_url: d.pdfUrl ?? '',
});

export const mapFederationContent = (
  row: any,
  directors: FederationDirector[],
  documents: TransparencyDoc[]
): FederationInfo => ({
  historyTitle: row?.historia_titulo || 'Nossa História',
  historyText1: row?.historia_texto1 || '',
  historyText2: row?.historia_texto2 || '',
  historyImage: row?.historia_imagem || '',
  ethicsChannelText: row?.etica_texto || '',
  ethicsEmail: row?.etica_email || '',
  directors,
  documents,
});

export const federationHistoryToDb = (data: Partial<FederationInfo>) => ({
  historia_titulo: data.historyTitle,
  historia_texto1: data.historyText1,
  historia_texto2: data.historyText2,
  historia_imagem: data.historyImage,
  etica_texto: data.ethicsChannelText,
  etica_email: data.ethicsEmail,
});

export const mapContactSettings = (row: any): ContactSettings => ({
  phone1: row.telefone1 || '',
  phone2: row.telefone2 || '',
  emailContact: row.email_contato || '',
  emailAffiliation: row.email_filiacao || '',
  addressStreet: row.endereco_rua || '',
  addressNeighborhood: row.endereco_bairro || '',
  addressCityStateZip: row.endereco_cidade_uf_cep || '',
  workingHours: row.horario_atendimento || '',
  phone: row.telefone1 || '',
  whatsapp: row.telefone2 || '',
  email: row.email_contato || '',
  affiliationEmail: row.email_filiacao || '',
  address: `${row.endereco_rua || ''}${row.endereco_bairro ? ` - ${row.endereco_bairro}` : ''}`.trim(),
  cityState: row.endereco_cidade_uf_cep || '',
  openingHours: row.horario_atendimento || '',
  ombudsmanEmail: row.email_ouvidoria || '',
});

export const contactSettingsToDb = (s: Partial<ContactSettings>) => ({
  telefone1: s.phone1 ?? s.phone,
  telefone2: s.phone2 ?? s.whatsapp,
  email_contato: s.emailContact ?? s.email,
  email_filiacao: s.emailAffiliation ?? s.affiliationEmail,
  email_ouvidoria: s.ombudsmanEmail,
  endereco_rua: s.addressStreet,
  endereco_bairro: s.addressNeighborhood,
  endereco_cidade_uf_cep: s.addressCityStateZip ?? s.cityState,
  horario_atendimento: s.workingHours ?? s.openingHours,
});

export const mapContactMessage = (row: any): ContactMessage => ({
  id: row.id,
  name: row.nome,
  email: row.email,
  phone: row.telefone || '',
  subject: row.assunto || '',
  message: row.mensagem,
  date: row.data_exibicao || undefined,
  status: row.status,
  type: row.tipo,
  priority: row.prioridade,
});

export const contactMessageToDb = (
  msg: Partial<ContactMessage> & { name: string; email: string; message: string }
) => ({
  nome: msg.name,
  email: msg.email,
  telefone: msg.phone || '',
  assunto: msg.subject || 'Contato Geral',
  mensagem: msg.message,
  data_exibicao: msg.date || null,
  status: msg.status || 'unread',
  tipo: msg.type || 'contact',
  prioridade: msg.priority || 'normal',
});

export const mapSocial = (row: any): SocialMediaSetting => ({
  id: row.id,
  platform: row.plataforma,
  label: row.rotulo,
  url: row.url,
  handle: row.handle || '',
  isActive: Boolean(row.ativo),
  showInHeader: Boolean(row.exibir_header),
  showInFooter: Boolean(row.exibir_footer),
  followersCount: row.seguidores || undefined,
  color: row.cor || undefined,
});

export const socialToDb = (s: Partial<SocialMediaSetting>) => ({
  plataforma: s.platform,
  rotulo: s.label,
  url: s.url,
  handle: s.handle ?? '',
  ativo: s.isActive ?? true,
  exibir_header: s.showInHeader ?? true,
  exibir_footer: s.showInFooter ?? true,
  seguidores: s.followersCount ?? null,
  cor: s.color ?? null,
});

export const mapPlatformSettings = (row: any): PlatformSettings => ({
  federationName: row.nome_federacao || '',
  legalName: row.razao_social || '',
  cnpj: row.cnpj || '',
  presidentName: row.nome_presidente || '',
  officialEmail: row.email_oficial || '',
  affiliationEmail: row.email_filiacao || '',
  officialPhone: row.telefone_oficial || '',
  officialWhatsapp: row.whatsapp_oficial || '',
  headquartersAddress: row.endereco_sede || '',
  currentSeasonYear: Number(row.ano_temporada) || new Date().getFullYear(),
  standardAnnualFee: Number(row.anuidade_padrao) || 0,
  paraAthleteAnnualFee: Number(row.anuidade_paratleta) || 0,
  entityAnnualFee: Number(row.anuidade_entidade) || 0,
  pixKey: row.pix_chave || '',
  pixKeyType: row.pix_tipo_chave || 'CNPJ',
  pixReceiver: row.pix_recebedor || '',
  pixBank: row.pix_banco || '',
  medicalReportValidityMonths: Number(row.validade_laudo_meses) || 12,
  requireCrmValidation: Boolean(row.exigir_validacao_crm),
  autoApproveAffiliations: Boolean(row.auto_aprovar_filiacoes),
  enableFloatingWhatsApp: Boolean(row.habilitar_whatsapp_flutuante),
  floatingWhatsAppNumber: row.whatsapp_flutuante_numero || '',
  floatingWhatsAppDefaultMessage: row.whatsapp_flutuante_mensagem || '',
  notificationAlertEmails: row.emails_alerta || '',
});

export const platformSettingsToDb = (s: Partial<PlatformSettings>) => ({
  nome_federacao: s.federationName,
  razao_social: s.legalName,
  cnpj: s.cnpj,
  nome_presidente: s.presidentName,
  email_oficial: s.officialEmail,
  email_filiacao: s.affiliationEmail,
  telefone_oficial: s.officialPhone,
  whatsapp_oficial: s.officialWhatsapp,
  endereco_sede: s.headquartersAddress,
  ano_temporada: s.currentSeasonYear,
  anuidade_padrao: s.standardAnnualFee,
  anuidade_paratleta: s.paraAthleteAnnualFee,
  anuidade_entidade: s.entityAnnualFee,
  pix_chave: s.pixKey,
  pix_tipo_chave: s.pixKeyType,
  pix_recebedor: s.pixReceiver,
  pix_banco: s.pixBank,
  validade_laudo_meses: s.medicalReportValidityMonths,
  exigir_validacao_crm: s.requireCrmValidation,
  auto_aprovar_filiacoes: s.autoApproveAffiliations,
  habilitar_whatsapp_flutuante: s.enableFloatingWhatsApp,
  whatsapp_flutuante_numero: s.floatingWhatsAppNumber,
  whatsapp_flutuante_mensagem: s.floatingWhatsAppDefaultMessage,
  emails_alerta: s.notificationAlertEmails,
});

export const mapAuditLog = (row: any): AuditLogEntry => ({
  id: row.id,
  timestamp: row.registrado_em
    ? new Date(row.registrado_em).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '',
  user: row.usuario_nome || '',
  action: row.acao,
  category: row.categoria,
  details: row.detalhes || '',
});

export type HomeBanner = {
  id: string;
  sport: string;
  title: string;
  description: string;
  image: string;
  link: string;
  cta: string;
  isActive: boolean;
};

export type HomeVideo = {
  id: string;
  num: string;
  title: string;
  thumb: string;
  videoUrl: string;
  channel: string;
  isActive: boolean;
};

export type HomePartner = {
  id: string;
  name: string;
  url: string;
  category: string;
  link: string;
  isActive: boolean;
};

export const mapBanner = (row: any): HomeBanner => ({
  id: row.id,
  sport: row.esporte || '',
  title: row.titulo,
  description: row.descricao || '',
  image: row.imagem || '',
  link: row.link || '',
  cta: row.cta || '',
  isActive: Boolean(row.ativo),
});

export const bannerToDb = (b: Partial<HomeBanner>) => ({
  esporte: b.sport ?? '',
  titulo: b.title,
  descricao: b.description ?? '',
  imagem: b.image ?? '',
  link: b.link ?? '',
  cta: b.cta ?? '',
  ativo: b.isActive ?? true,
});

export const mapVideo = (row: any): HomeVideo => ({
  id: row.id,
  num: row.numero || '',
  title: row.titulo,
  thumb: row.thumb || '',
  videoUrl: row.video_url || '',
  channel: row.canal || '',
  isActive: Boolean(row.ativo),
});

export const videoToDb = (v: Partial<HomeVideo>) => ({
  numero: v.num ?? '',
  titulo: v.title,
  thumb: v.thumb ?? '',
  video_url: v.videoUrl ?? '',
  canal: v.channel ?? '',
  ativo: v.isActive ?? true,
});

export const mapPartner = (row: any): HomePartner => ({
  id: row.id,
  name: row.nome,
  url: row.url_logo || '',
  category: row.categoria || 'parceiro',
  link: row.link || '',
  isActive: Boolean(row.ativo),
});

export const partnerToDb = (p: Partial<HomePartner>) => ({
  nome: p.name,
  url_logo: p.url ?? '',
  categoria: p.category ?? 'parceiro',
  link: p.link ?? '',
  ativo: p.isActive ?? true,
});
