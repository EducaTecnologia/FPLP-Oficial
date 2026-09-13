import type { AthleteData } from '../data/mockAthleteData';
import type {
  AthleteNotification,
  AthleteStats,
  CompetitionEvent,
  EmergencyInfo,
  FinancialTransaction,
  MedalAchievement,
  MedicalDocument,
  ProfessionalProfile,
  SponsorshipGrant,
  SportModalityItem,
} from '../types';

export type MedicalRecordRow = {
  id: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  modality: string;
  disabilityType: string;
  functionalClass: string;
  crmDoctor: string;
  doctorName: string;
  cid: string;
  issueDate: string;
  validUntil: string;
  status: 'approved' | 'pending' | 'expired' | 'under_review' | 'rejected';
  notes: string;
  fileUrl: string;
};

export type CompetitionEntryRow = {
  id: string;
  competitionId: string;
  competitionName: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  modality: string;
  category: string;
  belt: string;
  weightClass: string;
  club: string;
  isParathlete: boolean;
  functionalClass: string;
  registeredAt: string;
  weighInStatus: 'pending' | 'cleared' | 'overweight' | 'underweight' | 'confirmed' | 'disqualified' | 'weighed';
  officialWeight?: number | string;
};

export type FeeRecordRow = {
  id: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  description: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  paymentMethod?: string;
  status: 'paid' | 'pending' | 'overdue' | 'exempt';
  pixCode?: string;
  receiptNumber?: string;
  scholarshipGrant: boolean | string;
};

export type SupportTicketRow = {
  id: string;
  athleteId?: string;
  athleteName: string;
  federationCode: string;
  subject: string;
  category: string;
  message: string;
  response?: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
};

const emptyEmergency = (): EmergencyInfo => ({
  mobilityType: 'Nenhuma',
  requiresGuideOrStaff: false,
  bloodType: 'O+',
  allergies: [],
  medications: [],
  emergencyContactName: 'Contato de Emergência',
  emergencyContactRelation: 'Familiar',
  emergencyContactPhone: '',
});

const emptyStats = (): AthleteStats => ({
  totalFights: 0,
  victories: 0,
  losses: 0,
  winRate: '0%',
  goldMedals: 0,
  silverMedals: 0,
  bronzeMedals: 0,
});

export const mapModalityRow = (row: any): SportModalityItem => ({
  id: row.id,
  name: row.nome,
  isPara: Boolean(row.eh_para),
  category: row.categoria || '',
  beltOrGrade: row.faixa_graduacao || '',
  rankPosition: Number(row.posicao_ranking) || 0,
  totalPoints: Number(row.pontos_totais) || 0,
  functionalClass: row.classe_funcional || '',
  classStatus: row.status_classe || 'pending',
  academy: row.academia || '',
  coach: row.tecnico || '',
  rankingHistory: row.historico_ranking || [],
});

export const modalityRowToDb = (m: Partial<SportModalityItem>, atletaId: string) => ({
  atleta_id: atletaId,
  nome: m.name,
  eh_para: m.isPara ?? false,
  categoria: m.category ?? '',
  faixa_graduacao: m.beltOrGrade ?? '',
  posicao_ranking: m.rankPosition ?? 0,
  pontos_totais: m.totalPoints ?? 0,
  classe_funcional: m.functionalClass ?? '',
  status_classe: m.classStatus ?? 'pending',
  academia: m.academy ?? '',
  tecnico: m.coach ?? '',
  historico_ranking: m.rankingHistory ?? [],
});

export const mapMedalRow = (row: any): MedalAchievement => ({
  id: row.id,
  title: row.titulo,
  year: row.ano || '',
  type: row.tipo,
  category: row.categoria || '',
  eventName: row.nome_evento || '',
  modality: row.modalidade || '',
  location: row.local || '',
});

export const medalToDb = (m: Partial<MedalAchievement>, atletaId: string) => ({
  atleta_id: atletaId,
  titulo: m.title,
  ano: m.year ?? '',
  tipo: m.type,
  categoria: m.category ?? '',
  nome_evento: m.eventName ?? m.event ?? m.competition ?? '',
  modalidade: m.modality ?? '',
  local: m.location ?? '',
});

export const mapDocRow = (row: any): MedicalDocument => ({
  id: row.id,
  title: row.titulo || 'Documento médico',
  category: (row.categoria || 'Outro') as MedicalDocument['category'],
  status: row.status,
  issueDate: row.data_emissao || '',
  expiryDate: row.data_validade || '',
  crmOrDoctor: row.crm_medico || row.nome_medico || '',
  fileSize: row.tamanho_arquivo || '',
  fileUrl: row.arquivo_url || '',
});

export const athleteDocToDb = (doc: Partial<MedicalDocument> & { athleteId: string }) => ({
  atleta_id: doc.athleteId,
  titulo: doc.title || 'Documento médico',
  categoria: doc.category || 'Atestado de Aptidão',
  status: doc.status || 'pending',
  data_emissao: doc.issueDate || '',
  data_validade: doc.expiryDate || '',
  crm_medico: doc.crmOrDoctor || '',
  nome_medico: doc.crmOrDoctor || null,
  tamanho_arquivo: doc.fileSize || '',
  arquivo_url: doc.fileUrl || '',
});

export const mapMedicalRecord = (row: any, athlete?: { nome?: string; codigo_federacao?: string; modalidade_principal?: string }): MedicalRecordRow => ({
  id: row.id,
  athleteId: row.atleta_id,
  athleteName: athlete?.nome || '',
  federationCode: athlete?.codigo_federacao || '',
  modality: athlete?.modalidade_principal || '',
  disabilityType: '',
  functionalClass: '',
  crmDoctor: row.crm_medico || '',
  doctorName: row.nome_medico || '',
  cid: row.cid || '',
  issueDate: row.data_emissao || '',
  validUntil: row.data_validade || '',
  status: row.status,
  notes: row.observacoes || '',
  fileUrl: row.arquivo_url || '',
});

export const medicalRecordToDb = (r: Partial<MedicalRecordRow> & { athleteId: string }) => ({
  atleta_id: r.athleteId,
  titulo: r.notes || r.cid || 'Laudo Médico',
  categoria: 'Laudo Médico' as const,
  status: r.status || 'pending',
  data_emissao: r.issueDate || '',
  data_validade: r.validUntil || '',
  crm_medico: r.crmDoctor || '',
  nome_medico: r.doctorName || null,
  cid: r.cid || null,
  arquivo_url: r.fileUrl || '',
  observacoes: r.notes || null,
});

export const mapEmergency = (row: any | null): EmergencyInfo => {
  if (!row) return emptyEmergency();
  return {
    mobilityType: row.tipo_mobilidade || '',
    requiresGuideOrStaff: Boolean(row.precisa_guia),
    guideDetails: row.detalhes_guia || undefined,
    bloodType: row.tipo_sanguineo || '',
    allergies: row.alergias || [],
    medications: row.medicamentos || [],
    emergencyContactName: row.contato_nome || '',
    emergencyContactRelation: row.contato_parentesco || '',
    emergencyContactPhone: row.contato_telefone || '',
    secondaryContactPhone: row.contato_secundario || undefined,
    healthInsurance: row.plano_saude || undefined,
    hospitalPreference: row.hospital_preferencia || undefined,
  };
};

export const emergencyToDb = (e: Partial<EmergencyInfo>, atletaId: string) => ({
  atleta_id: atletaId,
  tipo_mobilidade: e.mobilityType ?? '',
  precisa_guia: e.requiresGuideOrStaff ?? false,
  detalhes_guia: e.guideDetails ?? null,
  tipo_sanguineo: e.bloodType ?? '',
  alergias: e.allergies ?? [],
  medicamentos: e.medications ?? [],
  contato_nome: e.emergencyContactName ?? '',
  contato_parentesco: e.emergencyContactRelation ?? '',
  contato_telefone: e.emergencyContactPhone ?? '',
  contato_secundario: e.secondaryContactPhone ?? null,
  plano_saude: e.healthInsurance ?? null,
  hospital_preferencia: e.hospitalPreference ?? null,
});

export const mapStats = (row: any | null): AthleteStats => {
  if (!row) return emptyStats();
  return {
    totalFights: Number(row.total_lutas) || 0,
    victories: Number(row.vitorias) || 0,
    losses: Number(row.derrotas) || 0,
    winRate: row.taxa_vitoria || '0%',
    goldMedals: Number(row.medalhas_ouro) || 0,
    silverMedals: Number(row.medalhas_prata) || 0,
    bronzeMedals: Number(row.medalhas_bronze) || 0,
  };
};

export const mapProfessional = (row: any | null): ProfessionalProfile | undefined => {
  if (!row) return undefined;
  return {
    academicDegree: row.grau_academico || '',
    profession: row.profissao || '',
    crefNumber: row.cref || '',
    crefStatus: (row.status_cref || 'active') as ProfessionalProfile['crefStatus'],
    workplace: row.local_trabalho || '',
    workLocation: row.cidade_trabalho || '',
    workRegime: row.regime_trabalho || '',
    yearsOfExperience: row.anos_experiencia || '',
    summary: row.resumo || '',
    specialties: row.especialidades || [],
    education: row.formacoes || [],
    certifications: row.certificacoes || [],
    experience: row.experiencias || [],
    socialInitiatives: row.iniciativas_sociais || [],
    hardSkills: row.hard_skills || [],
    softSkills: row.soft_skills || [],
    languages: row.idiomas || [],
    linkedinUrl: row.linkedin_url || undefined,
    lattesUrl: row.lattes_url || undefined,
    corporateEmail: row.email_corporativo || undefined,
  };
};

export const professionalToDb = (p: Partial<ProfessionalProfile>, atletaId: string) => ({
  atleta_id: atletaId,
  grau_academico: p.academicDegree ?? '',
  profissao: p.profession ?? '',
  cref: p.crefNumber ?? '',
  status_cref: p.crefStatus ?? 'active',
  local_trabalho: p.workplace ?? '',
  cidade_trabalho: p.workLocation ?? '',
  regime_trabalho: p.workRegime ?? '',
  anos_experiencia: p.yearsOfExperience ?? '',
  resumo: p.summary ?? '',
  especialidades: p.specialties ?? [],
  formacoes: p.education ?? [],
  certificacoes: p.certifications ?? [],
  experiencias: p.experience ?? [],
  iniciativas_sociais: p.socialInitiatives ?? [],
  hard_skills: p.hardSkills ?? [],
  soft_skills: p.softSkills ?? [],
  idiomas: p.languages ?? [],
  linkedin_url: p.linkedinUrl ?? null,
  lattes_url: p.lattesUrl ?? null,
  email_corporativo: p.corporateEmail ?? null,
});

export const mapEventRow = (row: any): CompetitionEvent => ({
  id: row.id,
  title: row.titulo || '',
  date: row.data_evento || '',
  registrationDeadline: row.prazo_inscricao || '',
  location: row.local || '',
  modality: row.modalidade || '',
  category: row.categoria || '',
  status: row.status,
  entryFee: Number(row.taxa_inscricao) || 0,
  rankingPointsWeight: Number(row.peso_ranking) || 0,
  result: row.resultado || undefined,
  medalWon: row.medalha_obtida || undefined,
  earnedPoints: row.pontos_ganhos ?? undefined,
});

export const mapEntryRow = (row: any, athlete?: { nome?: string; codigo_federacao?: string }): CompetitionEntryRow => ({
  id: row.id,
  competitionId: row.competicao_id || '',
  competitionName: row.titulo || '',
  athleteId: row.atleta_id,
  athleteName: athlete?.nome || '',
  federationCode: athlete?.codigo_federacao || '',
  modality: row.modalidade || '',
  category: row.categoria || '',
  belt: row.faixa || '',
  weightClass: row.classe_peso || '',
  club: '',
  isParathlete: false,
  functionalClass: '',
  registeredAt: row.inscrito_em || row.criado_em || '',
  weighInStatus: row.status_pesagem || 'pending',
  officialWeight: row.peso_oficial ?? undefined,
});

export const entryToDb = (e: Partial<CompetitionEntryRow> & { athleteId: string }) => ({
  atleta_id: e.athleteId,
  competicao_id: e.competitionId || null,
  titulo: e.competitionName || '',
  modalidade: e.modality || '',
  categoria: e.category || '',
  faixa: e.belt || null,
  classe_peso: e.weightClass || null,
  status: 'registered' as const,
  status_pesagem: e.weighInStatus || 'pending',
  peso_oficial: e.officialWeight ?? null,
});

export const mapTransaction = (row: any): FinancialTransaction => ({
  id: row.id,
  description: row.descricao,
  type: row.tipo === 'outra' ? 'anuidade' : row.tipo,
  amount: Number(row.valor) || 0,
  date: row.data_referencia || '',
  dueDate: row.data_vencimento || '',
  status: row.status,
  receiptCode: row.codigo_recibo || undefined,
  pixQrCode: row.codigo_pix || undefined,
});

export const mapFeeRow = (row: any, athlete?: { nome?: string; codigo_federacao?: string }): FeeRecordRow => ({
  id: row.id,
  athleteId: row.atleta_id,
  athleteName: athlete?.nome || '',
  federationCode: athlete?.codigo_federacao || '',
  description: row.descricao,
  amount: Number(row.valor) || 0,
  dueDate: row.data_vencimento || '',
  paidDate: row.data_pagamento || undefined,
  paymentMethod: row.metodo_pagamento || undefined,
  status: row.status,
  pixCode: row.codigo_pix || undefined,
  receiptNumber: row.codigo_recibo || undefined,
  scholarshipGrant: Boolean(row.bolsa_concedida),
});

export const feeToDb = (f: Partial<FeeRecordRow> & { athleteId: string }) => ({
  atleta_id: f.athleteId,
  descricao: f.description,
  tipo: 'anuidade' as const,
  valor: f.amount ?? 0,
  data_vencimento: f.dueDate || '',
  data_pagamento: f.paidDate || null,
  status: f.status || 'pending',
  metodo_pagamento: f.paymentMethod || null,
  codigo_pix: f.pixCode || null,
  codigo_recibo: f.receiptNumber || null,
  bolsa_concedida: f.scholarshipGrant ?? false,
});

export const mapSponsorship = (row: any): SponsorshipGrant => ({
  id: row.id,
  name: row.nome,
  sponsorType: (row.tipo_patrocinio || 'Privado') as SponsorshipGrant['sponsorType'],
  monthlyAmount: Number(row.valor_mensal) || 0,
  period: row.periodo || '',
  status: row.status,
  reportingStatus: row.status_relatorio,
  nextReportDeadline: row.proximo_prazo_relatorio || '',
});

export const mapNotification = (row: any): AthleteNotification => ({
  id: row.id,
  title: row.titulo,
  message: row.mensagem || '',
  description: row.descricao || undefined,
  timestamp: row.criado_em
    ? new Date(row.criado_em).toLocaleString('pt-BR')
    : '',
  read: Boolean(row.lida),
  type: row.tipo,
  actionUrl: row.url_acao || undefined,
});

export const mapTicket = (row: any): SupportTicketRow => ({
  id: row.id,
  athleteId: row.atleta_id || undefined,
  athleteName: row.nome_atleta || '',
  federationCode: row.codigo_federacao || '',
  subject: row.assunto,
  category: row.categoria || 'Geral',
  message: row.mensagem || '',
  response: row.resposta || undefined,
  status: row.status,
  createdAt: row.criado_em
    ? new Date(row.criado_em).toLocaleString('pt-BR')
    : '',
});

export const ticketToDb = (t: Partial<SupportTicketRow>) => ({
  atleta_id: t.athleteId || null,
  nome_atleta: t.athleteName || '',
  codigo_federacao: t.federationCode || '',
  assunto: t.subject,
  categoria: t.category || 'Geral',
  mensagem: t.message || '',
  resposta: t.response || null,
  status: t.status || 'open',
});

/** Só inclui colunas presentes no patch (evita zerar campos em update parcial). */
export const athleteCoreToDb = (a: Partial<AthleteData>) => {
  const row: Record<string, unknown> = {};
  if (a.name !== undefined) row.nome = a.name;
  if (a.nickname !== undefined) row.apelido = a.nickname ?? null;
  if (a.photoUrl !== undefined || a.avatar !== undefined || a.avatarUrl !== undefined) {
    row.foto_url = a.photoUrl || a.avatar || a.avatarUrl || '';
  }
  if (a.federationCode !== undefined || a.registrationNumber !== undefined) {
    row.codigo_federacao = a.federationCode || a.registrationNumber;
  }
  if (a.cpf !== undefined) row.cpf = a.cpf ?? '';
  if (a.rg !== undefined) row.rg = a.rg ?? null;
  if (a.birthDate !== undefined) row.data_nascimento = a.birthDate ?? null;
  if (a.gender !== undefined) row.genero = a.gender ?? null;
  if (a.affiliationYear !== undefined) row.ano_filiacao = a.affiliationYear ?? null;
  if (a.affiliationStatus !== undefined || a.status !== undefined) {
    row.status_filiacao = a.affiliationStatus || a.status || 'pending';
  }
  if (a.email !== undefined) row.email = a.email ?? '';
  if (a.phone !== undefined) row.telefone = a.phone ?? '';
  if (a.city !== undefined) row.cidade = a.city ?? null;
  if (a.state !== undefined) row.estado = a.state ?? null;
  if (a.address !== undefined) row.endereco = typeof a.address === 'string' ? a.address : '';
  if (a.addressNumber !== undefined) row.numero = a.addressNumber ?? null;
  if (a.neighborhood !== undefined) row.bairro = a.neighborhood ?? null;
  if (a.complement !== undefined) row.complemento = a.complement ?? null;
  if (a.cep !== undefined) row.cep = a.cep ?? null;
  if (a.instagram !== undefined) row.instagram = a.instagram ?? null;
  if (a.strava !== undefined) row.strava = a.strava ?? null;
  if (a.club !== undefined) row.clube = a.club ?? '';
  if (a.coach !== undefined) row.tecnico = a.coach ?? '';
  if (a.academicDegree !== undefined) row.grau_academico = a.academicDegree ?? null;
  if (a.profession !== undefined) row.profissao = a.profession ?? null;
  if (a.organization !== undefined) row.organizacao = a.organization ?? null;
  if (a.socialProjects !== undefined) row.projetos_sociais = a.socialProjects ?? null;
  if (a.modality !== undefined) row.modalidade_principal = a.modality ?? null;
  if (a.belt !== undefined) row.faixa = a.belt ?? null;
  if (a.functionalClassification !== undefined || a.functionalClass !== undefined) {
    row.classe_funcional = a.functionalClassification || a.functionalClass || null;
  }
  if (a.isParathlete !== undefined) row.eh_paratleta = a.isParathlete ?? false;
  if (a.disabilityType !== undefined) row.tipo_deficiencia = a.disabilityType ?? null;
  if (a.medicalStatus !== undefined) row.status_medico = a.medicalStatus ?? null;
  if (a.medicalCertificateExpiry !== undefined || a.validUntil !== undefined) {
    row.validade_atestado = a.medicalCertificateExpiry || a.validUntil || null;
  }
  if (a.points !== undefined) row.pontos = a.points ?? 0;
  return row;
};

export const mapAthlete = (
  row: any,
  extras: {
    modalities?: SportModalityItem[];
    medals?: MedalAchievement[];
    documents?: MedicalDocument[];
    emergency?: EmergencyInfo;
    events?: CompetitionEvent[];
    transactions?: FinancialTransaction[];
    sponsorships?: SponsorshipGrant[];
    notifications?: AthleteNotification[];
    stats?: AthleteStats;
    professional?: ProfessionalProfile;
  } = {}
): AthleteData => {
  const emergency = extras.emergency || emptyEmergency();
  return {
    id: row.id,
    userId: row.usuario_id || undefined,
    name: row.nome,
    nickname: row.apelido || undefined,
    photoUrl: row.foto_url || '',
    federationCode: row.codigo_federacao,
    registrationNumber: row.codigo_federacao,
    cpf: row.cpf || '',
    rg: row.rg || undefined,
    birthDate: row.data_nascimento || undefined,
    gender: row.genero || undefined,
    affiliationYear: row.ano_filiacao || undefined,
    affiliationStatus: row.status_filiacao || 'pending',
    status: row.status_filiacao || 'pending',
    email: row.email || '',
    phone: row.telefone || '',
    city: row.cidade || undefined,
    state: row.estado || undefined,
    address: row.endereco || '',
    addressNumber: row.numero || undefined,
    neighborhood: row.bairro || undefined,
    complement: row.complemento || undefined,
    cep: row.cep || undefined,
    instagram: row.instagram || undefined,
    strava: row.strava || undefined,
    club: row.clube || '',
    coach: row.tecnico || '',
    academicDegree: row.grau_academico || '',
    profession: row.profissao || '',
    organization: row.organizacao || '',
    socialProjects: row.projetos_sociais || '',
    modality: row.modalidade_principal || '',
    belt: row.faixa || '',
    functionalClassification: row.classe_funcional || '',
    functionalClass: row.classe_funcional || '',
    isParathlete: Boolean(row.eh_paratleta),
    disabilityType: row.tipo_deficiencia || '',
    medicalStatus: row.status_medico || '',
    medicalCertificateExpiry: row.validade_atestado || '',
    validUntil: row.validade_atestado || '',
    avatar: row.foto_url || '',
    avatarUrl: row.foto_url || undefined,
    points: Number(row.pontos) || 0,
    bloodType: emergency.bloodType,
    emergencyContactName: emergency.emergencyContactName,
    emergencyContactPhone: emergency.emergencyContactPhone,
    emergencyContactRelation: emergency.emergencyContactRelation,
    modalities: extras.modalities || [],
    medals: extras.medals || [],
    documents: extras.documents || [],
    emergencyInfo: emergency,
    events: extras.events || [],
    transactions: extras.transactions || [],
    sponsorships: extras.sponsorships || [],
    notifications: extras.notifications || [],
    stats: extras.stats || emptyStats(),
    professionalProfile: extras.professional,
  };
};

export const EMPTY_ATHLETE: AthleteData = {
  id: '',
  name: 'Nenhum atleta selecionado',
  photoUrl: '',
  federationCode: '',
  cpf: '',
  affiliationStatus: 'pending',
  email: '',
  phone: '',
  address: '',
  club: '',
  coach: '',
  academicDegree: '',
  profession: '',
  modalities: [],
  medals: [],
  documents: [],
  emergencyInfo: emptyEmergency(),
  events: [],
  transactions: [],
  sponsorships: [],
  notifications: [],
  stats: emptyStats(),
};
