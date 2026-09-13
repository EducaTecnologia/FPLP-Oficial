import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AthleteData } from '../data/mockAthleteData';
import { NewsItem, Competition, Modality } from '../types';
import { cmsApi, loadCmsSnapshot } from '../lib/cmsApi';
import { athletesApi, loadAthletesBundle } from '../lib/athletesApi';
import { adminUsersApi } from '../lib/adminUsersApi';
import { EMPTY_ATHLETE } from '../lib/athletesMappers';
import type {
  MedicalRecordRow,
  CompetitionEntryRow,
  FeeRecordRow,
  SupportTicketRow,
} from '../lib/athletesMappers';
import { isSupabaseConfigured } from '../lib/supabase';
import type { HomeBanner, HomeVideo, HomePartner } from '../lib/cmsMappers';

// Types for Federation Management
export interface FederationDirector {
  id: string;
  name: string;
  role: string;
  image: string;
  status: 'active' | 'honorary' | 'former';
  bio?: string;
}

export interface SocialMediaSetting {
  id: string;
  platform: 'instagram' | 'facebook' | 'youtube' | 'whatsapp' | 'twitter' | 'tiktok' | 'linkedin' | 'threads';
  label: string;
  url: string;
  handle: string;
  isActive: boolean;
  showInHeader: boolean;
  showInFooter: boolean;
  followersCount?: string;
  color?: string;
}

export interface PlatformSettings {
  federationName: string;
  legalName: string;
  cnpj: string;
  presidentName: string;
  officialEmail: string;
  affiliationEmail: string;
  officialPhone: string;
  officialWhatsapp: string;
  headquartersAddress: string;
  currentSeasonYear: number;
  standardAnnualFee: number;
  paraAthleteAnnualFee: number;
  entityAnnualFee: number;
  pixKey: string;
  pixKeyType: string;
  pixReceiver: string;
  pixBank: string;
  medicalReportValidityMonths: number;
  requireCrmValidation: boolean;
  autoApproveAffiliations: boolean;
  enableFloatingWhatsApp: boolean;
  floatingWhatsAppNumber: string;
  floatingWhatsAppDefaultMessage: string;
  notificationAlertEmails: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'technical_secretary' | 'medical_examiner' | 'ombudsman';
  roleLabel: string;
  status: 'active' | 'inactive';
  lastAccess: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  category: 'portal' | 'athlete' | 'financial' | 'settings';
  details: string;
}

export interface TransparencyDoc {
  id: string;
  title: string;
  category: 'Estatuto' | 'Ata' | 'Relatório' | 'Balancete';
  year: number;
  date: string;
  fileSize: string;
  pdfUrl: string;
}

export type AthleteRecord = AthleteData;

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date?: string;
  status: 'unread' | 'in_review' | 'resolved';
  type?: 'contact' | 'ouvidoria';
  priority?: 'normal' | 'urgent';
}

export interface RankingEntry {
  id: number;
  name: string;
  club: string;
  modality: string;
  category: string;
  sex: 'Feminino' | 'Masculino';
  points: number;
}

export interface ResultsDoc {
  id: string;
  title: string;
  date: string;
  modality: string;
  pdfUrl: string;
}

export interface FederationInfo {
  historyTitle: string;
  historyText1: string;
  historyText2: string;
  historyImage: string;
  ethicsChannelText: string;
  ethicsEmail: string;
  directors: FederationDirector[];
  documents: TransparencyDoc[];
}

export interface ContactSettings {
  phone1: string;
  phone2: string;
  emailContact: string;
  emailAffiliation: string;
  addressStreet: string;
  addressNeighborhood: string;
  addressCityStateZip: string;
  workingHours: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  affiliationEmail?: string;
  address?: string;
  cityState?: string;
  openingHours?: string;
  ombudsmanEmail?: string;
}

interface AdminDataContextType {
  // Federation
  federationInfo: FederationInfo;
  updateFederationHistory: (data: Partial<FederationInfo>) => void;
  addDirector: (director: Omit<FederationDirector, 'id'>) => void;
  updateDirector: (id: string, director: Partial<FederationDirector>) => void;
  deleteDirector: (id: string) => void;
  addDocument: (doc: Omit<TransparencyDoc, 'id'>) => void;
  deleteDocument: (id: string) => void;

  // Modalities
  modalities: Modality[];
  addModality: (modality: Omit<Modality, 'id'>) => void;
  updateModality: (id: string, modality: Partial<Modality>) => void;
  deleteModality: (id: string) => void;

  // Competitions & Rankings
  competitions: Competition[];
  addCompetition: (comp: Omit<Competition, 'id'>) => void;
  updateCompetition: (id: string, comp: Partial<Competition>) => void;
  deleteCompetition: (id: string) => void;
  rankings: RankingEntry[];
  addRankingEntry: (entry: Omit<RankingEntry, 'id'>) => void;
  updateRankingEntry: (id: number, entry: Partial<RankingEntry>) => void;
  deleteRankingEntry: (id: number) => void;
  resultsDocs: ResultsDoc[];
  addResultsDoc: (doc: Omit<ResultsDoc, 'id'>) => void;
  deleteResultsDoc: (id: string) => void;

  // News
  newsList: NewsItem[];
  addNews: (news: Omit<NewsItem, 'id'>) => void;
  updateNews: (id: string, news: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;

  // Gallery
  galleryItems: { id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }[];
  addGalleryItem: (item: Omit<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }, 'id'>) => void;
  updateGalleryItem: (id: string, item: Partial<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }>) => void;
  deleteGalleryItem: (id: string) => void;

  // Contact & Messages
  contactSettings: ContactSettings;
  updateContactSettings: (settings: Partial<ContactSettings>) => void;
  contactMessages: ContactMessage[];
  addContactMessage: (msg: Partial<ContactMessage> & { name: string; email: string; message: string }) => void;
  updateMessageStatus: (id: string, status: 'unread' | 'in_review' | 'resolved') => void;
  deleteMessage: (id: string) => void;

  // Athletes & Parathletes
  athletes: AthleteData[];
  selectedAthlete: AthleteData;
  setSelectedAthleteId: (id: string) => void;
  addAthlete: (athlete: any) => void;
  updateAthlete: (id: string, athlete: Partial<AthleteData> | any) => Promise<void>;
  deleteAthlete: (id: string) => void;
  approveMedicalDocument: (athleteId: string, docId: string) => void;
  medicalRecords: MedicalRecordRow[];
  competitionEntries: CompetitionEntryRow[];
  feeRecords: FeeRecordRow[];
  supportTickets: SupportTicketRow[];
  refreshAthletes: () => Promise<void>;
  addMedicalRecord: (record: Omit<MedicalRecordRow, 'id'>) => void;
  updateMedicalRecord: (id: string, record: Partial<MedicalRecordRow>) => void;
  deleteMedicalRecord: (id: string) => void;
  addCompetitionEntry: (entry: Omit<CompetitionEntryRow, 'id'>) => void;
  updateCompetitionEntry: (id: string, entry: Partial<CompetitionEntryRow>) => void;
  deleteCompetitionEntry: (id: string) => void;
  addFeeRecord: (fee: Omit<FeeRecordRow, 'id'>) => void;
  updateFeeRecord: (id: string, fee: Partial<FeeRecordRow>) => void;
  deleteFeeRecord: (id: string) => void;
  addSupportTicket: (ticket: Omit<SupportTicketRow, 'id' | 'createdAt'>) => void;
  updateSupportTicket: (id: string, ticket: Partial<SupportTicketRow>) => void;
  deleteSupportTicket: (id: string) => void;

  // Social Media Channels for Portal
  socialLinks: SocialMediaSetting[];
  addSocialLink: (link: Omit<SocialMediaSetting, 'id'>) => void;
  updateSocialLink: (id: string, link: Partial<SocialMediaSetting>) => void;
  deleteSocialLink: (id: string) => void;
  toggleSocialLinkActive: (id: string) => void;

  // Platform & System Settings
  platformSettings: PlatformSettings;
  updatePlatformSettings: (settings: Partial<PlatformSettings>) => void;

  // Admin Users & Permissions (perfis + papeis_usuario)
  adminUsers: AdminUser[];
  refreshAdminUsers: () => Promise<void>;
  addAdminUser: (user: Omit<AdminUser, 'id'>) => Promise<{ user: AdminUser; message: string; invited: boolean }>;
  updateAdminUser: (id: string, user: Partial<AdminUser>) => Promise<void>;
  deleteAdminUser: (id: string) => Promise<void>;

  // Audit Logs
  auditLogs: AuditLogEntry[];
  addAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;

  // Home CMS (Supabase)
  homeBanners: HomeBanner[];
  homeVideos: HomeVideo[];
  homePartners: HomePartner[];
  setHomeBanners: (items: HomeBanner[]) => void;
  setHomeVideos: (items: HomeVideo[]) => void;
  setHomePartners: (items: HomePartner[]) => void;
  cmsLoading: boolean;
  cmsReady: boolean;
  refreshCms: () => Promise<void>;

  // Theme functionality (Claro, Escuro, Alto Contraste)
  theme: 'light' | 'dark' | 'contrast';
  setTheme: (theme: 'light' | 'dark' | 'contrast') => void;

  // Reset demo data
  resetAllData: () => void;
}


// Initial Mock Data
const INITIAL_DIRECTORS: FederationDirector[] = [
  { id: 'dir-1', name: 'Dr. João Silva', role: 'Presidente', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300', status: 'active', bio: 'Faixa Preta 5º Dan, especialista em gestão esportiva pública e paradesporto.' },
  { id: 'dir-2', name: 'Maria Santos', role: 'Vice-Presidente', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300', status: 'active', bio: 'Ex-atleta da seleção brasileira de Judô e advogada desportiva.' },
  { id: 'dir-3', name: 'Ricardo Oliveira', role: 'Diretor Técnico', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300', status: 'active', bio: 'Coordenador técnico das seleções paraenses de luta olímpica e artes marciais.' },
  { id: 'dir-4', name: 'Ana Pereira', role: 'Diretora Financeira', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300', status: 'active', bio: 'Contadora especialista em prestação de contas governamentais e compliance.' },
];

const INITIAL_DOCS: TransparencyDoc[] = [
  { id: 'doc-1', title: 'Estatuto Social Atualizado 2026', category: 'Estatuto', year: 2026, date: '15/01/2026', fileSize: '2.4 MB', pdfUrl: '#' },
  { id: 'doc-2', title: 'Ata de Assembleia Geral Ordinária 2025', category: 'Ata', year: 2025, date: '12/12/2025', fileSize: '1.8 MB', pdfUrl: '#' },
  { id: 'doc-3', title: 'Relatório Anual de Atividades 2025', category: 'Relatório', year: 2025, date: '20/01/2026', fileSize: '4.2 MB', pdfUrl: '#' },
  { id: 'doc-4', title: 'Prestação de Contas Anual e Balanço 2025', category: 'Balancete', year: 2025, date: '10/02/2026', fileSize: '3.1 MB', pdfUrl: '#' },
];

const INITIAL_FEDERATION: FederationInfo = {
  historyTitle: 'Nossa História',
  historyText1: 'A Federação Paraense de Lutas e Paradesportos (FPLP) é a entidade máxima de administração de modalidades de luta e atividades paradesportivas vinculadas no estado do Pará.',
  historyText2: 'Fundada para organizar e promover o esporte de combate, a FPLP atua na regulamentação de competições, capacitação de profissionais e representação de atletas paraenses nos cenários nacional e internacional com inclusão total.',
  historyImage: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800',
  ethicsChannelText: 'Canal independente para recebimento de denúncias, solicitações de compliance ou sugestões sobre a conduta ética da federação.',
  ethicsEmail: 'ouvidoria@fplp.com.br',
  directors: INITIAL_DIRECTORS,
  documents: INITIAL_DOCS,
};

const INITIAL_RANKING_DATA: RankingEntry[] = [
  { id: 1, name: 'ANA SOUZA', club: 'BELÉM DO PARÁ', modality: 'Karatê', category: 'Sênior', sex: 'Feminino', points: 1500 },
  { id: 2, name: 'MARIA SILVA', club: 'ANANINDEUA', modality: 'Karatê', category: 'Sub-21', sex: 'Feminino', points: 1200 },
  { id: 3, name: 'JULIA COSTA', club: 'CASTANHAL', modality: 'Judô', category: 'Sênior', sex: 'Feminino', points: 1100 },
  { id: 4, name: 'BEATRIZ REIS', club: 'MARABÁ', modality: 'Jiu-Jitsu', category: 'Master', sex: 'Feminino', points: 950 },
  { id: 5, name: 'FERNANDA LIMA', club: 'SANTARÉM', modality: 'Wrestling', category: 'Sênior', sex: 'Feminino', points: 1300 },
  { id: 6, name: 'JOÃO PEDRO', club: 'SANTARÉM', modality: 'Karatê', category: 'Sênior', sex: 'Masculino', points: 1600 },
  { id: 7, name: 'FELIPE DUARTE', club: 'BELÉM', modality: 'Judô', category: 'Sênior', sex: 'Masculino', points: 1450 },
  { id: 8, name: 'GABRIEL LIMA', club: 'TUCURUÍ', modality: 'Jiu-Jitsu', category: 'Sub-21', sex: 'Masculino', points: 1100 },
  { id: 9, name: 'RODRIGO PAIVA', club: 'ABAETETUBA', modality: 'Karatê', category: 'Master', sex: 'Masculino', points: 1050 },
  { id: 10, name: 'LUCAS MATOS', club: 'ALTAMIRA', modality: 'Wrestling', category: 'Sênior', sex: 'Masculino', points: 900 }
];

const INITIAL_RESULTS_DOCS: ResultsDoc[] = [
  { id: 'res-1', title: 'Resultado Final: Copa Belém de Judô 2025', date: '20/12/2025', modality: 'Judô', pdfUrl: '#' },
  { id: 'res-2', title: 'Ata de Premiação: Estadual de Karatê Etapa Final 2025', date: '15/12/2025', modality: 'Karatê', pdfUrl: '#' },
  { id: 'res-3', title: 'Resultados Oficiais: Open Pará de Jiu-Jitsu 2025', date: '28/11/2025', modality: 'Jiu-Jitsu', pdfUrl: '#' },
  { id: 'res-4', title: 'Quadro de Medalhas: Seletiva Wrestling 2025', date: '10/11/2025', modality: 'Wrestling', pdfUrl: '#' }
];

const INITIAL_CONTACT_SETTINGS: ContactSettings = {
  phone1: '(91) 3222-1234',
  phone2: '(91) 98123-4567',
  emailContact: 'contato@fplp.com.br',
  emailAffiliation: 'filiacao@fplp.com.br',
  addressStreet: 'Av. Magalhães Barata, 1234',
  addressNeighborhood: 'Nazaré',
  addressCityStateZip: 'Belém, Pará - CEP 66060-281',
  workingHours: 'Segunda a Sexta, das 08h às 18h',
  phone: '(91) 3222-1234',
  whatsapp: '(91) 98123-4567',
  email: 'contato@fplp.com.br',
  affiliationEmail: 'filiacao@fplp.com.br',
  address: 'Av. Magalhães Barata, 1234 - Nazaré',
  cityState: 'Belém, Pará - CEP 66060-281',
  openingHours: 'Nossa equipe administrativa atende de Segunda a Sexta, das 08h às 18h.',
  ombudsmanEmail: 'ouvidoria@fplp.com.br'
};

const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Carlos Alberto Menezes',
    email: 'carlos.dojo@gmail.com',
    phone: '(91) 98456-7890',
    subject: 'Filiação de Academia',
    message: 'Gostaria de saber os procedimentos oficiais para cadastrar o dojô de Castanhal no circuito estadual de Karatê 2026.',
    date: '10/09/2026 09:30',
    status: 'unread',
    type: 'contact',
    priority: 'normal'
  },
  {
    id: 'msg-2',
    name: 'Dra. Camila Vasconcelos',
    email: 'camila.med@uepa.br',
    phone: '(91) 99122-3344',
    subject: 'Banca de Classificação Funcional',
    message: 'Encaminhando a ata da junta médica da UEPA sobre as avaliações de Parajudô e Parakarate realizadas no último final de semana.',
    date: '09/09/2026 16:45',
    status: 'in_review',
    type: 'contact',
    priority: 'urgent'
  },
  {
    id: 'msg-3',
    name: 'Atleta Anônimo / Ouvidoria',
    email: 'ouvidoria.anonima@fplp.com.br',
    phone: '(91) 98888-0000',
    subject: 'Sugestão de Acessibilidade em Ginásio',
    message: 'Sugerimos instalar rampa fixa e adequar os vestiários da Arena Guilherme Paraense para atletas em cadeira de rodas na próxima etapa.',
    date: '08/09/2026 14:15',
    status: 'resolved',
    type: 'ouvidoria',
    priority: 'normal'
  }
];

export const INITIAL_SOCIAL_LINKS: SocialMediaSetting[] = [
  {
    id: 'soc-1',
    platform: 'instagram',
    label: 'Instagram Oficial',
    url: 'https://instagram.com/fplp_para',
    handle: '@fplp_para',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: '14.8k',
    color: '#E1306C'
  },
  {
    id: 'soc-2',
    platform: 'facebook',
    label: 'Facebook Fanpage',
    url: 'https://facebook.com/fplppara',
    handle: 'FPLP - Federação Paraense de Lutas',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: '8.4k',
    color: '#1877F2'
  },
  {
    id: 'soc-3',
    platform: 'youtube',
    label: 'Canal TV FPLP',
    url: 'https://youtube.com/@fplppara',
    handle: 'TV FPLP Paradesporto',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: '5.2k',
    color: '#FF0000'
  },
  {
    id: 'soc-4',
    platform: 'whatsapp',
    label: 'WhatsApp Secretaria Geral',
    url: 'https://wa.me/5591981234567',
    handle: '(91) 98123-4567',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: 'Online',
    color: '#25D366'
  },
  {
    id: 'soc-5',
    platform: 'tiktok',
    label: 'TikTok Paradesporto',
    url: 'https://tiktok.com/@fplppara',
    handle: '@fplppara',
    isActive: true,
    showInHeader: true,
    showInFooter: false,
    followersCount: '19.3k',
    color: '#00F2FE'
  },
  {
    id: 'soc-6',
    platform: 'twitter',
    label: 'X (antigo Twitter)',
    url: 'https://x.com/fplppara',
    handle: '@fplppara',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: '3.1k',
    color: '#1DA1F2'
  },
  {
    id: 'soc-7',
    platform: 'linkedin',
    label: 'LinkedIn Institucional',
    url: 'https://linkedin.com/company/fplp-para',
    handle: 'Federação Paraense de Lutas e Paradesportos',
    isActive: true,
    showInHeader: true,
    showInFooter: true,
    followersCount: '1.2k',
    color: '#0A66C2'
  }
];

export const INITIAL_PLATFORM_SETTINGS: PlatformSettings = {
  federationName: 'Federação Paraense de Lutas e Paradesportos',
  legalName: 'Federação Paraense de Lutas e Paradesportos - FPLP',
  cnpj: '04.892.311/0001-45',
  presidentName: 'Dr. Roberto Magalhães Santos',
  officialEmail: 'contato@fplp.com.br',
  affiliationEmail: 'filiacao@fplp.com.br',
  officialPhone: '(91) 3222-1234',
  officialWhatsapp: '(91) 98123-4567',
  headquartersAddress: 'Av. Magalhães Barata, 1234 - Nazaré, Belém - PA, CEP 66060-281',
  currentSeasonYear: 2026,
  standardAnnualFee: 120,
  paraAthleteAnnualFee: 60,
  entityAnnualFee: 450,
  pixKey: '04.892.311/0001-45',
  pixKeyType: 'CNPJ',
  pixReceiver: 'Federação Paraense de Lutas e Paradesportos',
  pixBank: 'Banco do Estado do Pará (Banpará) - Agência 0019',
  medicalReportValidityMonths: 12,
  requireCrmValidation: true,
  autoApproveAffiliations: false,
  enableFloatingWhatsApp: true,
  floatingWhatsAppNumber: '5591981234567',
  floatingWhatsAppDefaultMessage: 'Olá! Vim pelo Portal FPLP e gostaria de informações sobre o paradesporto e competições.',
  notificationAlertEmails: 'presidencia@fplp.com.br, secretaria@fplp.com.br'
};

export const INITIAL_ADMIN_USERS: AdminUser[] = [];

const AdminDataContext = createContext<AdminDataContextType | undefined>(undefined);

// Helper to guarantee athlete records have all admin fields populated
const normalizeAthlete = (ath: AthleteData): AthleteData => {
  return {
    ...ath,
    registrationNumber: ath.registrationNumber || ath.federationCode || `FPLP-2026-0847`,
    modality: ath.modality || ath.modalities?.[0]?.name || 'Jiu-Jitsu / Paradesporto',
    belt: ath.belt || ath.modalities?.[0]?.beltOrGrade || 'Faixa Marrom',
    club: ath.club || 'FPLP Belém',
    coach: ath.coach || 'Comissão Técnica FPLP',
    functionalClassification: ath.functionalClassification || (ath.modalities?.some(m => m.isPara) ? 'F32 (Paratleta)' : 'Convencional'),
    status: ath.status || (ath.affiliationStatus as 'active' | 'pending' | 'suspended') || 'active',
    avatar: ath.avatar || ath.photoUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
    medicalCertificateExpiry: ath.medicalCertificateExpiry || '2026-12-31',
    bloodType: ath.bloodType || 'O+',
    emergencyContactName: ath.emergencyContactName || 'Contato de Emergência',
    emergencyContactPhone: ath.emergencyContactPhone || '(91) 99999-9999',
    emergencyContactRelation: ath.emergencyContactRelation || 'Familiar'
  };
};

export const AdminDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<'light' | 'dark' | 'contrast'>(() => {
    try {
      const saved = localStorage.getItem('fplp_theme');
      if (saved === 'light' || saved === 'dark' || saved === 'contrast') {
        return saved;
      }
    } catch (e) {}
    return 'light';
  });

  const setTheme = (newTheme: 'light' | 'dark' | 'contrast') => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('fplp_theme', newTheme);
      document.documentElement.classList.remove('theme-light', 'theme-dark', 'theme-contrast');
      document.documentElement.classList.add(`theme-${newTheme}`);
    } catch (e) {}
  };

  useEffect(() => {
    try {
      document.documentElement.classList.remove('theme-light', 'theme-dark', 'theme-contrast');
      document.documentElement.classList.add(`theme-${theme}`);
    } catch (e) {}
  }, [theme]);

  const [federationInfo, setFederationInfo] = useState<FederationInfo>(INITIAL_FEDERATION);
  const [modalities, setModalities] = useState<Modality[]>([]);
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [rankings, setRankings] = useState<RankingEntry[]>([]);
  const [resultsDocs, setResultsDocs] = useState<ResultsDoc[]>([]);
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [galleryItems, setGalleryItems] = useState<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }[]>([]);
  const [contactSettings, setContactSettings] = useState<ContactSettings>(INITIAL_CONTACT_SETTINGS);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [socialLinks, setSocialLinks] = useState<SocialMediaSetting[]>([]);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(INITIAL_PLATFORM_SETTINGS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [homeBanners, setHomeBannersState] = useState<HomeBanner[]>([]);
  const [homeVideos, setHomeVideosState] = useState<HomeVideo[]>([]);
  const [homePartners, setHomePartnersState] = useState<HomePartner[]>([]);
  const [cmsLoading, setCmsLoading] = useState(true);
  const [cmsReady, setCmsReady] = useState(false);

  const [athletes, setAthletes] = useState<AthleteData[]>([]);
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecordRow[]>([]);
  const [competitionEntries, setCompetitionEntries] = useState<CompetitionEntryRow[]>([]);
  const [feeRecords, setFeeRecords] = useState<FeeRecordRow[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicketRow[]>([]);

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);

  const refreshCms = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setCmsLoading(false);
      setCmsReady(false);
      return;
    }
    setCmsLoading(true);
    try {
      const snap = await loadCmsSnapshot();
      if (!snap) {
        setCmsReady(false);
        return;
      }
      setFederationInfo(snap.federationInfo);
      setModalities(snap.modalities);
      setCompetitions(snap.competitions);
      setRankings(snap.rankings);
      setResultsDocs(snap.resultsDocs);
      setNewsList(snap.newsList);
      setGalleryItems(snap.galleryItems);
      setContactSettings(snap.contactSettings);
      setContactMessages(snap.contactMessages);
      setSocialLinks(snap.socialLinks);
      setPlatformSettings(snap.platformSettings);
      setAuditLogs(snap.auditLogs);
      setHomeBannersState(snap.homeBanners);
      setHomeVideosState(snap.homeVideos);
      setHomePartnersState(snap.homePartners);
      setCmsReady(true);
    } catch (e) {
      console.error('[FPLP] Falha ao carregar CMS do Supabase', e);
      setCmsReady(false);
    } finally {
      setCmsLoading(false);
    }
  }, []);

  const refreshAthletes = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const bundle = await loadAthletesBundle();
      if (!bundle) return;
      const normalized = bundle.athletes.map(normalizeAthlete);
      setAthletes(normalized);
      setMedicalRecords(bundle.medicalRecords);
      setCompetitionEntries(bundle.competitionEntries);
      setFeeRecords(bundle.feeRecords);
      setSupportTickets(bundle.supportTickets);
      setSelectedAthleteId((prev) => {
        if (prev && normalized.some((a) => a.id === prev)) return prev;
        return normalized[0]?.id || '';
      });
    } catch (e) {
      console.error('[FPLP] Falha ao carregar atletas do Supabase', e);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
    void refreshAthletes();
  }, [refreshCms, refreshAthletes]);

  const selectedAthlete = athletes.find(a => a.id === selectedAthleteId) || athletes[0] || EMPTY_ATHLETE;

  // Federation Methods
  const updateFederationHistory = (data: Partial<FederationInfo>) => {
    setFederationInfo(prev => ({ ...prev, ...data }));
    void cmsApi.updateFederationHistory(data).catch(console.error);
  };

  const addDirector = (director: Omit<FederationDirector, 'id'>) => {
    void cmsApi.addDirector(director).then((saved) => {
      setFederationInfo(prev => ({ ...prev, directors: [...prev.directors, saved] }));
    }).catch(console.error);
  };

  const updateDirector = (id: string, updated: Partial<FederationDirector>) => {
    setFederationInfo(prev => ({
      ...prev,
      directors: prev.directors.map(d => d.id === id ? { ...d, ...updated } : d)
    }));
    void cmsApi.updateDirector(id, updated).catch(console.error);
  };

  const deleteDirector = (id: string) => {
    setFederationInfo(prev => ({
      ...prev,
      directors: prev.directors.filter(d => d.id !== id)
    }));
    void cmsApi.deleteDirector(id).catch(console.error);
  };

  const addDocument = (doc: Omit<TransparencyDoc, 'id'>) => {
    void cmsApi.addDocument(doc).then((newDoc) => {
      setFederationInfo(prev => ({ ...prev, documents: [newDoc, ...prev.documents] }));
    }).catch(console.error);
  };

  const deleteDocument = (id: string) => {
    setFederationInfo(prev => ({
      ...prev,
      documents: prev.documents.filter(d => d.id !== id)
    }));
    void cmsApi.deleteDocument(id).catch(console.error);
  };

  const addModality = (modality: Omit<Modality, 'id'>) => {
    void cmsApi.addModality(modality).then((newMod) => {
      setModalities(prev => [...prev, newMod]);
    }).catch(console.error);
  };

  const updateModality = (id: string, updated: Partial<Modality>) => {
    setModalities(prev => prev.map(m => m.id === id ? { ...m, ...updated } : m));
    void cmsApi.updateModality(id, updated).catch(console.error);
  };

  const deleteModality = (id: string) => {
    setModalities(prev => prev.filter(m => m.id !== id));
    void cmsApi.deleteModality(id).catch(console.error);
  };

  const addCompetition = (comp: Omit<Competition, 'id'>) => {
    void cmsApi.addCompetition(comp).then((newComp) => {
      setCompetitions(prev => [newComp, ...prev]);
    }).catch(console.error);
  };

  const updateCompetition = (id: string, updated: Partial<Competition>) => {
    setCompetitions(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
    void cmsApi.updateCompetition(id, updated).catch(console.error);
  };

  const deleteCompetition = (id: string) => {
    setCompetitions(prev => prev.filter(c => c.id !== id));
    void cmsApi.deleteCompetition(id).catch(console.error);
  };

  const addRankingEntry = (entry: Omit<RankingEntry, 'id'>) => {
    void cmsApi.addRankingEntry(entry).then((newEntry) => {
      setRankings(prev => [...prev, newEntry].sort((a, b) => b.points - a.points));
    }).catch(console.error);
  };

  const updateRankingEntry = (id: number, updated: Partial<RankingEntry>) => {
    setRankings(prev => prev.map(r => r.id === id ? { ...r, ...updated } : r));
    void cmsApi.updateRankingEntry(id, updated).catch(console.error);
  };

  const deleteRankingEntry = (id: number) => {
    setRankings(prev => prev.filter(r => r.id !== id));
    void cmsApi.deleteRankingEntry(id).catch(console.error);
  };

  const addResultsDoc = (doc: Omit<ResultsDoc, 'id'>) => {
    void cmsApi.addResultsDoc(doc).then((newDoc) => {
      setResultsDocs(prev => [newDoc, ...prev]);
    }).catch(console.error);
  };

  const deleteResultsDoc = (id: string) => {
    setResultsDocs(prev => prev.filter(d => d.id !== id));
    void cmsApi.deleteResultsDoc(id).catch(console.error);
  };

  const addNews = (news: Omit<NewsItem, 'id'>) => {
    void cmsApi.addNews(news).then((newItem) => {
      setNewsList(prev => [newItem, ...prev]);
    }).catch(console.error);
  };

  const updateNews = (id: string, updated: Partial<NewsItem>) => {
    setNewsList(prev => prev.map(n => n.id === id ? { ...n, ...updated } : n));
    void cmsApi.updateNews(id, updated).catch(console.error);
  };

  const deleteNews = (id: string) => {
    setNewsList(prev => prev.filter(n => n.id !== id));
    void cmsApi.deleteNews(id).catch(console.error);
  };

  const addGalleryItem = (item: Omit<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }, 'id'>) => {
    void cmsApi.addGalleryItem(item).then((newItem) => {
      setGalleryItems(prev => [newItem, ...prev]);
    }).catch(console.error);
  };

  const updateGalleryItem = (id: string, updated: Partial<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }>) => {
    setGalleryItems(prev => prev.map(g => g.id === id ? { ...g, ...updated } : g));
    void cmsApi.updateGalleryItem(id, updated).catch(console.error);
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItems(prev => prev.filter(g => g.id !== id));
    void cmsApi.deleteGalleryItem(id).catch(console.error);
  };

  const updateContactSettings = (settings: Partial<ContactSettings>) => {
    setContactSettings(prev => ({ ...prev, ...settings }));
    void cmsApi.updateContactSettings(settings).catch(console.error);
  };

  const addContactMessage = (msg: Partial<ContactMessage> & { name: string; email: string; message: string }) => {
    const now = new Date();
    const formattedDate = msg.date || (now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }));
    void cmsApi.addContactMessage({ ...msg, date: formattedDate }).then((newMsg) => {
      setContactMessages(prev => [newMsg, ...prev]);
    }).catch(console.error);
  };

  const updateMessageStatus = (id: string, status: 'unread' | 'in_review' | 'resolved') => {
    setContactMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
    void cmsApi.updateMessageStatus(id, status).catch(console.error);
  };

  const deleteMessage = (id: string) => {
    setContactMessages(prev => prev.filter(m => m.id !== id));
    void cmsApi.deleteMessage(id).catch(console.error);
  };

  // Athletes Methods
  const addAthlete = (athlete: any) => {
    void athletesApi.createAthlete(athlete).then((created) => {
      const normalized = normalizeAthlete(created);
      setAthletes(prev => [normalized, ...prev]);
      setSelectedAthleteId(normalized.id);
      void refreshAthletes();
    }).catch(console.error);
  };

  const updateAthlete = async (id: string, updated: Partial<AthleteData> | any) => {
    if (!id) {
      throw new Error('Atleta sem identificador — não é possível salvar.');
    }
    setAthletes(prev => prev.map(a => {
      if (a.id !== id) return a;
      const merged = { ...a, ...updated };
      if (updated.status) merged.affiliationStatus = updated.status;
      if (updated.affiliationStatus) merged.status = updated.affiliationStatus;
      if (updated.registrationNumber) merged.federationCode = updated.registrationNumber;
      if (updated.federationCode) merged.registrationNumber = updated.federationCode;
      if (updated.avatar) merged.photoUrl = updated.avatar;
      if (updated.photoUrl) merged.avatar = updated.photoUrl;
      if (updated.professionalProfile) {
        merged.professionalProfile = { ...a.professionalProfile, ...updated.professionalProfile };
      }
      if (updated.emergencyInfo) merged.emergencyInfo = updated.emergencyInfo;
      if (updated.documents) merged.documents = updated.documents;
      return merged;
    }));
    try {
      await athletesApi.updateAthlete(id, updated);
      await refreshAthletes();
    } catch (e) {
      console.error(e);
      await refreshAthletes();
      throw e;
    }
  };

  const deleteAthlete = (id: string) => {
    setAthletes(prev => prev.filter(a => a.id !== id));
    if (selectedAthleteId === id) {
      setSelectedAthleteId((prev) => {
        const remaining = athletes.filter(a => a.id !== id);
        return remaining[0]?.id || '';
      });
    }
    void athletesApi.deleteAthlete(id).then(() => refreshAthletes()).catch(console.error);
  };

  const approveMedicalDocument = (athleteId: string, docId: string) => {
    setAthletes(prev => prev.map(athlete => {
      if (athlete.id !== athleteId) return athlete;
      return {
        ...athlete,
        documents: athlete.documents.map(d => d.id === docId ? { ...d, status: 'approved' as const } : d)
      };
    }));
    void athletesApi.approveMedicalDocument(athleteId, docId).then(() => refreshAthletes()).catch(console.error);
  };

  const addMedicalRecord = (record: Omit<MedicalRecordRow, 'id'>) => {
    void athletesApi.addMedicalRecord(record).then(() => refreshAthletes()).catch(console.error);
  };
  const updateMedicalRecord = (id: string, record: Partial<MedicalRecordRow>) => {
    void athletesApi.updateMedicalRecord(id, record).then(() => refreshAthletes()).catch(console.error);
  };
  const deleteMedicalRecord = (id: string) => {
    void athletesApi.deleteMedicalRecord(id).then(() => refreshAthletes()).catch(console.error);
  };

  const addCompetitionEntry = (entry: Omit<CompetitionEntryRow, 'id'>) => {
    void athletesApi.addCompetitionEntry(entry).then(() => refreshAthletes()).catch(console.error);
  };
  const updateCompetitionEntry = (id: string, entry: Partial<CompetitionEntryRow>) => {
    void athletesApi.updateCompetitionEntry(id, entry).then(() => refreshAthletes()).catch(console.error);
  };
  const deleteCompetitionEntry = (id: string) => {
    void athletesApi.deleteCompetitionEntry(id).then(() => refreshAthletes()).catch(console.error);
  };

  const addFeeRecord = (fee: Omit<FeeRecordRow, 'id'>) => {
    void athletesApi.addFeeRecord(fee).then(() => refreshAthletes()).catch(console.error);
  };
  const updateFeeRecord = (id: string, fee: Partial<FeeRecordRow>) => {
    void athletesApi.updateFeeRecord(id, fee).then(() => refreshAthletes()).catch(console.error);
  };
  const deleteFeeRecord = (id: string) => {
    void athletesApi.deleteFeeRecord(id).then(() => refreshAthletes()).catch(console.error);
  };

  const addSupportTicket = (ticket: Omit<SupportTicketRow, 'id' | 'createdAt'>) => {
    void athletesApi.addSupportTicket(ticket).then(() => refreshAthletes()).catch(console.error);
  };
  const updateSupportTicket = (id: string, ticket: Partial<SupportTicketRow>) => {
    void athletesApi.updateSupportTicket(id, ticket).then(() => refreshAthletes()).catch(console.error);
  };
  const deleteSupportTicket = (id: string) => {
    void athletesApi.deleteSupportTicket(id).then(() => refreshAthletes()).catch(console.error);
  };

  // Social Links Methods
  const addSocialLink = (link: Omit<SocialMediaSetting, 'id'>) => {
    void cmsApi.addSocialLink(link).then((newLink) => {
      setSocialLinks(prev => [...prev, newLink]);
      addAuditLog({
        user: 'Administrador Geral',
        action: 'Adicionou Rede Social',
        category: 'portal',
        details: `Adicionou nova rede social: ${link.label} (${link.handle})`
      });
    }).catch(console.error);
  };

  const updateSocialLink = (id: string, updated: Partial<SocialMediaSetting>) => {
    setSocialLinks(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
    void cmsApi.updateSocialLink(id, updated).catch(console.error);
  };

  const deleteSocialLink = (id: string) => {
    setSocialLinks(prev => prev.filter(s => s.id !== id));
    void cmsApi.deleteSocialLink(id).catch(console.error);
  };

  const toggleSocialLinkActive = (id: string) => {
    setSocialLinks(prev => {
      const target = prev.find(s => s.id === id);
      if (target) {
        void cmsApi.updateSocialLink(id, { isActive: !target.isActive }).catch(console.error);
      }
      return prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s);
    });
  };

  // Platform Settings Methods
  const updatePlatformSettings = (settings: Partial<PlatformSettings>) => {
    setPlatformSettings(prev => ({ ...prev, ...settings }));
    void cmsApi.updatePlatformSettings(settings).catch(console.error);
    addAuditLog({
      user: 'Administrador Geral',
      action: 'Alteração de Configurações',
      category: 'settings',
      details: 'Parâmetros institucionais e financeiros atualizados.'
    });
  };

  const refreshAdminUsers = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setAdminUsers([]);
      return;
    }
    const rows = await adminUsersApi.list();
    setAdminUsers(rows);
  }, []);

  useEffect(() => {
    void refreshAdminUsers();
  }, [refreshAdminUsers]);

  // Admin Users Methods (Supabase: perfis + papeis_usuario)
  const addAdminUser = async (user: Omit<AdminUser, 'id'>) => {
    const result = await adminUsersApi.invite({
      name: user.name,
      email: user.email,
      role: user.role,
      roleLabel: user.roleLabel,
    });
    setAdminUsers((prev) => {
      const without = prev.filter(
        (u) => u.id !== result.user.id && u.email.toLowerCase() !== result.user.email.toLowerCase()
      );
      return [...without, result.user];
    });
    return result;
  };

  const updateAdminUser = async (id: string, user: Partial<AdminUser>) => {
    if (user.status) {
      await adminUsersApi.setStatus(id, user.status);
    }
    setAdminUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...user } : u)));
  };

  const deleteAdminUser = async (id: string) => {
    await adminUsersApi.revoke(id);
    setAdminUsers((prev) => prev.filter((u) => u.id !== id));
  };


  // Audit Logs Methods
  const addAuditLog = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const now = new Date();
    const formatted = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    const optimistic: AuditLogEntry = {
      ...entry,
      id: `log-${Date.now()}`,
      timestamp: formatted
    };
    setAuditLogs(prev => [optimistic, ...prev.slice(0, 49)]);
    void cmsApi.addAuditLog(entry).then((saved) => {
      setAuditLogs(prev => [saved, ...prev.filter(l => l.id !== optimistic.id)].slice(0, 50));
    }).catch(console.error);
  };

  const setHomeBanners = (items: HomeBanner[]) => {
    setHomeBannersState(items);
    void cmsApi.upsertBanners(items).then(setHomeBannersState).catch(console.error);
  };

  const setHomeVideos = (items: HomeVideo[]) => {
    setHomeVideosState(items);
    void cmsApi.upsertVideos(items).then(setHomeVideosState).catch(console.error);
  };

  const setHomePartners = (items: HomePartner[]) => {
    setHomePartnersState(items);
    void cmsApi.upsertPartners(items).then(setHomePartnersState).catch(console.error);
  };

  // Reset: recarrega CMS/atletas/admins do Supabase
  const resetAllData = () => {
    try {
      localStorage.removeItem('fplp_admin_data_v1_admin_users');
    } catch (e) {}
    void refreshCms();
    void refreshAthletes();
    void refreshAdminUsers();
  };

  return (
    <AdminDataContext.Provider
      value={{
        federationInfo,
        updateFederationHistory,
        addDirector,
        updateDirector,
        deleteDirector,
        addDocument,
        deleteDocument,

        modalities,
        addModality,
        updateModality,
        deleteModality,

        competitions,
        addCompetition,
        updateCompetition,
        deleteCompetition,
        rankings,
        addRankingEntry,
        updateRankingEntry,
        deleteRankingEntry,
        resultsDocs,
        addResultsDoc,
        deleteResultsDoc,

        newsList,
        addNews,
        updateNews,
        deleteNews,

        galleryItems,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,

        contactSettings,
        updateContactSettings,
        contactMessages,
        addContactMessage,
        updateMessageStatus,
        deleteMessage,

        athletes,
        selectedAthlete,
        setSelectedAthleteId,
        addAthlete,
        updateAthlete,
        deleteAthlete,
        approveMedicalDocument,
        medicalRecords,
        competitionEntries,
        feeRecords,
        supportTickets,
        refreshAthletes,
        addMedicalRecord,
        updateMedicalRecord,
        deleteMedicalRecord,
        addCompetitionEntry,
        updateCompetitionEntry,
        deleteCompetitionEntry,
        addFeeRecord,
        updateFeeRecord,
        deleteFeeRecord,
        addSupportTicket,
        updateSupportTicket,
        deleteSupportTicket,

        socialLinks,
        addSocialLink,
        updateSocialLink,
        deleteSocialLink,
        toggleSocialLinkActive,

        platformSettings,
        updatePlatformSettings,

        adminUsers,
        refreshAdminUsers,
        addAdminUser,
        updateAdminUser,
        deleteAdminUser,

        auditLogs,
        addAuditLog,

        homeBanners,
        homeVideos,
        homePartners,
        setHomeBanners,
        setHomeVideos,
        setHomePartners,
        cmsLoading,
        cmsReady,
        refreshCms,

        theme,
        setTheme,

        resetAllData
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error('useAdminData must be used within an AdminDataProvider');
  }
  return context;
};
