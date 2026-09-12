import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  MOCK_NEWS, 
  MOCK_COMPETITIONS, 
  MOCK_MODALITIES, 
  MOCK_GALLERY,
  TAB_COMPETITIONS 
} from '../constants';
import { MOCK_ATHLETE, AthleteData } from '../data/mockAthleteData';
import { NewsItem, Competition, Modality } from '../types';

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
  updateAthlete: (id: string, athlete: Partial<AthleteData> | any) => void;
  deleteAthlete: (id: string) => void;
  approveMedicalDocument: (athleteId: string, docId: string) => void;

  // Social Media Channels for Portal
  socialLinks: SocialMediaSetting[];
  addSocialLink: (link: Omit<SocialMediaSetting, 'id'>) => void;
  updateSocialLink: (id: string, link: Partial<SocialMediaSetting>) => void;
  deleteSocialLink: (id: string) => void;
  toggleSocialLinkActive: (id: string) => void;

  // Platform & System Settings
  platformSettings: PlatformSettings;
  updatePlatformSettings: (settings: Partial<PlatformSettings>) => void;

  // Admin Users & Permissions
  adminUsers: AdminUser[];
  addAdminUser: (user: Omit<AdminUser, 'id'>) => void;
  updateAdminUser: (id: string, user: Partial<AdminUser>) => void;
  deleteAdminUser: (id: string) => void;

  // Audit Logs
  auditLogs: AuditLogEntry[];
  addAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => void;

  // Theme functionality (Claro, Escuro, Alto Contraste)
  theme: 'light' | 'dark' | 'contrast';
  setTheme: (theme: 'light' | 'dark' | 'contrast') => void;

  // Reset demo data
  resetAllData: () => void;
}

const STORAGE_KEY = 'fplp_admin_data_v1';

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
  standardAnnualFee: 360,
  paraAthleteAnnualFee: 180,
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

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'usr-1',
    name: 'Roberto Magalhães (Admin)',
    email: 'admin@fplp.com.br',
    role: 'super_admin',
    roleLabel: 'Administrador Geral',
    status: 'active',
    lastAccess: 'Hoje às 11:42'
  },
  {
    id: 'usr-2',
    name: 'Prof. Cláudio Nogueira',
    email: 'tecnico@fplp.com.br',
    role: 'technical_secretary',
    roleLabel: 'Secretário Técnico',
    status: 'active',
    lastAccess: 'Hoje às 09:15'
  },
  {
    id: 'usr-3',
    name: 'Dra. Camila Vasconcelos',
    email: 'junta.medica@fplp.com.br',
    role: 'medical_examiner',
    roleLabel: 'Médica Perita / Classificadora',
    status: 'active',
    lastAccess: 'Ontem às 16:30'
  },
  {
    id: 'usr-4',
    name: 'Dr. Fernando Peixoto',
    email: 'ouvidoria@fplp.com.br',
    role: 'ombudsman',
    roleLabel: 'Ouvidor & Compliance',
    status: 'active',
    lastAccess: '08/09/2026'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '10/09/2026 11:30',
    user: 'Administrador Geral',
    action: 'Atualização de Redes Sociais',
    category: 'portal',
    details: 'Inserção do canal oficial de WhatsApp e Instagram no topo do Portal FPLP.'
  },
  {
    id: 'log-2',
    timestamp: '10/09/2026 10:15',
    user: 'Dra. Camila Vasconcelos',
    action: 'Homologação de Laudo Médico',
    category: 'athlete',
    details: 'Laudo médico PJ2 homologado para o paratleta Lucas Silveira (Belém).'
  },
  {
    id: 'log-3',
    timestamp: '09/09/2026 15:40',
    user: 'Secretaria Técnica',
    action: 'Publicação de Competição',
    category: 'portal',
    details: 'Abertas as inscrições da 1ª Etapa Paraense de Paradesporto 2026.'
  },
  {
    id: 'log-4',
    timestamp: '08/09/2026 14:00',
    user: 'Administrador Geral',
    action: 'Ajuste de Parâmetros de Anuidade',
    category: 'settings',
    details: 'Configurado desconto legal de 50% para filiação de paratletas da temporada 2026.'
  }
];

// Additional mock athlete profiles to demonstrate multi-athlete management
const ADDITIONAL_ATHLETES: AthleteData[] = [
  {
    id: 'fplp-atleta-2026-0120',
    name: 'Ana Carolina de Souza',
    nickname: 'Carol "Relâmpago"',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    federationCode: 'FPLP-PA-2026-0120',
    registrationNumber: 'FPLP-PA-2026-0120',
    cpf: '452.***.***-89',
    rg: '7.123.456 - SEGUP/PA',
    birthDate: '22/03/2001 (25 anos)',
    gender: 'Feminino',
    affiliationYear: 2026,
    affiliationStatus: 'active',
    status: 'active',
    email: 'ana.souza.karate@fplp.com.br',
    phone: '(91) 98234-5678',
    city: 'Belém',
    state: 'PA',
    address: 'Travessa 14 de Março, 850 - Umarizal',
    neighborhood: 'Umarizal',
    cep: '66055-490',
    instagram: '@anacarol_karate',
    club: 'Associação Machida Belém',
    coach: 'Sensei Roberto Machida',
    academicDegree: 'Graduação em Fisioterapia',
    profession: 'Atleta Profissional & Fisioterapeuta',
    organization: 'CT Machida',
    socialProjects: 'Aulas comunitárias de autodefesa para mulheres',
    modality: 'Karatê WKF',
    belt: 'Faixa Preta 2º Dan',
    functionalClassification: 'Convencional',
    modalities: [
      {
        id: 'mod-karate-carol',
        name: 'Karatê WKF',
        category: 'Kata Sênior Feminino',
        beltOrGrade: 'Faixa Preta 2º Dan',
        isPara: false,
        rankPosition: 1,
        totalPoints: 1500,
        functionalClass: 'Convencional',
        classStatus: 'confirmed',
        academy: 'Associação Machida Belém',
        coach: 'Sensei Roberto Machida',
        rankingHistory: []
      }
    ],
    medals: [
      {
        id: 'med-1',
        title: 'Campeonato Paraense de Karatê 2025',
        eventName: 'Campeonato Paraense de Karatê 2025',
        year: '2025',
        type: 'gold',
        category: 'Kata Individual Sênior',
        modality: 'Karatê WKF',
        location: 'Belém - PA'
      }
    ],
    documents: [
      {
        id: 'doc-med-carol-1',
        title: 'Atestado Médico Cardiológico de Alto Rendimento',
        category: 'Atestado de Aptidão',
        issueDate: '12/01/2026',
        expiryDate: '12/01/2027',
        status: 'approved',
        crmOrDoctor: 'Dr. Marcelo Fonseca (CRM 8923-PA)',
        fileSize: '2.4 MB'
      }
    ],
    emergencyInfo: {
      mobilityType: 'Nenhuma',
      requiresGuideOrStaff: false,
      bloodType: 'A+',
      allergies: ['Nenhuma'],
      medications: [],
      emergencyContactName: 'Marta de Souza (Mãe)',
      emergencyContactRelation: 'Mãe',
      emergencyContactPhone: '(91) 98111-2233'
    },
    events: [],
    transactions: [],
    sponsorships: [],
    notifications: []
  },
  {
    id: 'fplp-atleta-2026-0344',
    name: 'Felipe Duarte Albuquerque',
    nickname: 'Felipe "Tigre"',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    federationCode: 'FPLP-PA-2026-0344',
    registrationNumber: 'FPLP-PA-2026-0344',
    cpf: '891.***.***-12',
    rg: '5.998.112 - SEGUP/PA',
    birthDate: '05/11/1998 (27 anos)',
    gender: 'Masculino',
    affiliationYear: 2026,
    affiliationStatus: 'pending',
    status: 'pending',
    email: 'felipe.duarte@fplp.com.br',
    phone: '(91) 99345-6789',
    city: 'Belém',
    state: 'PA',
    address: 'Av. Almirante Barroso, 2100 - Marco',
    neighborhood: 'Marco',
    cep: '66093-020',
    instagram: '@felipe_judo_pa',
    club: 'Clube do Remo Judô',
    coach: 'Sensei Antônio Pinheiro',
    academicDegree: 'Educação Física - Cursando',
    profession: 'Atleta e Monitor Esportivo',
    organization: 'Remo Judô',
    socialProjects: 'Projeto Judô nas Escolas',
    modality: 'Judô CBJ',
    belt: 'Faixa Marrom',
    functionalClassification: 'Convencional',
    modalities: [
      {
        id: 'mod-judo-felipe',
        name: 'Judô CBJ',
        category: 'Meio-Médio (-81kg)',
        beltOrGrade: 'Faixa Marrom',
        isPara: false,
        rankPosition: 2,
        totalPoints: 1450,
        functionalClass: 'Convencional',
        classStatus: 'confirmed',
        academy: 'Clube do Remo Judô',
        coach: 'Sensei Antônio Pinheiro',
        rankingHistory: []
      }
    ],
    medals: [],
    documents: [
      {
        id: 'doc-med-felipe-1',
        title: 'Exame Médico e Eletrocardiograma 2026',
        category: 'Atestado de Aptidão',
        issueDate: '02/02/2026',
        expiryDate: '02/02/2027',
        status: 'pending',
        crmOrDoctor: 'Dra. Lúcia Tavares (CRM 7412-PA)',
        fileSize: '3.1 MB'
      }
    ],
    emergencyInfo: {
      mobilityType: 'Nenhuma',
      requiresGuideOrStaff: false,
      bloodType: 'O+',
      allergies: ['Penicilina'],
      medications: [],
      emergencyContactName: 'Cláudio Albuquerque (Pai)',
      emergencyContactRelation: 'Pai',
      emergencyContactPhone: '(91) 98877-6655'
    },
    events: [],
    transactions: [],
    sponsorships: [],
    notifications: []
  }
];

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
  // Try loading from localStorage, fallback to defaults
  const loadStored = <T,>(key: string, defaultValue: T): T => {
    try {
      const stored = localStorage.getItem(`${STORAGE_KEY}_${key}`);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (e) {
      console.warn(`Error reading localStorage for key ${key}`, e);
      return defaultValue;
    }
  };

  const saveStored = <T,>(key: string, value: T) => {
    try {
      localStorage.setItem(`${STORAGE_KEY}_${key}`, JSON.stringify(value));
    } catch (e) {
      console.warn(`Error writing localStorage for key ${key}`, e);
    }
  };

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

  const [federationInfo, setFederationInfo] = useState<FederationInfo>(() => 
    loadStored('federation', INITIAL_FEDERATION)
  );

  const [modalities, setModalities] = useState<Modality[]>(() => 
    loadStored('modalities', MOCK_MODALITIES)
  );

  const [competitions, setCompetitions] = useState<Competition[]>(() => 
    loadStored('competitions', MOCK_COMPETITIONS)
  );

  const [rankings, setRankings] = useState<RankingEntry[]>(() => 
    loadStored('rankings', INITIAL_RANKING_DATA)
  );

  const [resultsDocs, setResultsDocs] = useState<ResultsDoc[]>(() => 
    loadStored('results_docs', INITIAL_RESULTS_DOCS)
  );

  const [newsList, setNewsList] = useState<NewsItem[]>(() => 
    loadStored('news', MOCK_NEWS)
  );

  const [galleryItems, setGalleryItems] = useState(() => 
    loadStored('gallery', MOCK_GALLERY)
  );

  const [contactSettings, setContactSettings] = useState<ContactSettings>(() => 
    loadStored('contact_settings', INITIAL_CONTACT_SETTINGS)
  );

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => 
    loadStored('contact_messages', INITIAL_MESSAGES)
  );

  const [athletes, setAthletes] = useState<AthleteData[]>(() => {
    const raw = loadStored('athletes', [MOCK_ATHLETE, ...ADDITIONAL_ATHLETES]);
    return Array.isArray(raw) ? raw.map(normalizeAthlete) : [normalizeAthlete(MOCK_ATHLETE)];
  });

  const [selectedAthleteId, setSelectedAthleteId] = useState<string>(MOCK_ATHLETE.id);

  const [socialLinks, setSocialLinks] = useState<SocialMediaSetting[]>(() =>
    loadStored('social_links', INITIAL_SOCIAL_LINKS)
  );

  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(() =>
    loadStored('platform_settings', INITIAL_PLATFORM_SETTINGS)
  );

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(() =>
    loadStored('admin_users', INITIAL_ADMIN_USERS)
  );

  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    loadStored('audit_logs', INITIAL_AUDIT_LOGS)
  );

  // Sync back to storage on updates
  useEffect(() => { saveStored('federation', federationInfo); }, [federationInfo]);
  useEffect(() => { saveStored('modalities', modalities); }, [modalities]);
  useEffect(() => { saveStored('competitions', competitions); }, [competitions]);
  useEffect(() => { saveStored('rankings', rankings); }, [rankings]);
  useEffect(() => { saveStored('results_docs', resultsDocs); }, [resultsDocs]);
  useEffect(() => { saveStored('news', newsList); }, [newsList]);
  useEffect(() => { saveStored('gallery', galleryItems); }, [galleryItems]);
  useEffect(() => { saveStored('contact_settings', contactSettings); }, [contactSettings]);
  useEffect(() => { saveStored('contact_messages', contactMessages); }, [contactMessages]);
  useEffect(() => { saveStored('athletes', athletes); }, [athletes]);
  useEffect(() => { saveStored('social_links', socialLinks); }, [socialLinks]);
  useEffect(() => { saveStored('platform_settings', platformSettings); }, [platformSettings]);
  useEffect(() => { saveStored('admin_users', adminUsers); }, [adminUsers]);
  useEffect(() => { saveStored('audit_logs', auditLogs); }, [auditLogs]);

  // Selected athlete helper
  const selectedAthlete = athletes.find(a => a.id === selectedAthleteId) || athletes[0] || MOCK_ATHLETE;

  // Federation Methods
  const updateFederationHistory = (data: Partial<FederationInfo>) => {
    setFederationInfo(prev => ({ ...prev, ...data }));
  };

  const addDirector = (director: Omit<FederationDirector, 'id'>) => {
    const newDir: FederationDirector = {
      ...director,
      id: `dir-${Date.now()}`
    };
    setFederationInfo(prev => ({
      ...prev,
      directors: [...prev.directors, newDir]
    }));
  };

  const updateDirector = (id: string, updated: Partial<FederationDirector>) => {
    setFederationInfo(prev => ({
      ...prev,
      directors: prev.directors.map(d => d.id === id ? { ...d, ...updated } : d)
    }));
  };

  const deleteDirector = (id: string) => {
    setFederationInfo(prev => ({
      ...prev,
      directors: prev.directors.filter(d => d.id !== id)
    }));
  };

  const addDocument = (doc: Omit<TransparencyDoc, 'id'>) => {
    const newDoc: TransparencyDoc = {
      ...doc,
      id: `doc-${Date.now()}`
    };
    setFederationInfo(prev => ({
      ...prev,
      documents: [newDoc, ...prev.documents]
    }));
  };

  const deleteDocument = (id: string) => {
    setFederationInfo(prev => ({
      ...prev,
      documents: prev.documents.filter(d => d.id !== id)
    }));
  };

  // Modalities Methods
  const addModality = (modality: Omit<Modality, 'id'>) => {
    const newMod: Modality = {
      ...modality,
      id: `m-${Date.now()}`
    };
    setModalities(prev => [...prev, newMod]);
  };

  const updateModality = (id: string, updated: Partial<Modality>) => {
    setModalities(prev => prev.map(m => m.id === id ? { ...m, ...updated } : m));
  };

  const deleteModality = (id: string) => {
    setModalities(prev => prev.filter(m => m.id !== id));
  };

  // Competitions Methods
  const addCompetition = (comp: Omit<Competition, 'id'>) => {
    const newComp: Competition = {
      ...comp,
      id: `comp-${Date.now()}`
    };
    setCompetitions(prev => [newComp, ...prev]);
  };

  const updateCompetition = (id: string, updated: Partial<Competition>) => {
    setCompetitions(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
  };

  const deleteCompetition = (id: string) => {
    setCompetitions(prev => prev.filter(c => c.id !== id));
  };

  const addRankingEntry = (entry: Omit<RankingEntry, 'id'>) => {
    const newEntry: RankingEntry = {
      ...entry,
      id: Date.now()
    };
    setRankings(prev => [...prev, newEntry].sort((a, b) => b.points - a.points));
  };

  const updateRankingEntry = (id: number, updated: Partial<RankingEntry>) => {
    setRankings(prev => prev.map(r => r.id === id ? { ...r, ...updated } : r));
  };

  const deleteRankingEntry = (id: number) => {
    setRankings(prev => prev.filter(r => r.id !== id));
  };

  const addResultsDoc = (doc: Omit<ResultsDoc, 'id'>) => {
    const newDoc: ResultsDoc = {
      ...doc,
      id: `res-${Date.now()}`
    };
    setResultsDocs(prev => [newDoc, ...prev]);
  };

  const deleteResultsDoc = (id: string) => {
    setResultsDocs(prev => prev.filter(d => d.id !== id));
  };

  // News Methods
  const addNews = (news: Omit<NewsItem, 'id'>) => {
    const newItem: NewsItem = {
      ...news,
      id: `news-${Date.now()}`
    };
    setNewsList(prev => [newItem, ...prev]);
  };

  const updateNews = (id: string, updated: Partial<NewsItem>) => {
    setNewsList(prev => prev.map(n => n.id === id ? { ...n, ...updated } : n));
  };

  const deleteNews = (id: string) => {
    setNewsList(prev => prev.filter(n => n.id !== id));
  };

  // Gallery Methods
  const addGalleryItem = (item: Omit<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }, 'id'>) => {
    const newItem = {
      ...item,
      id: `gal-${Date.now()}`
    };
    setGalleryItems(prev => [newItem, ...prev]);
  };

  const updateGalleryItem = (id: string, updated: Partial<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string }>) => {
    setGalleryItems(prev => prev.map(g => g.id === id ? { ...g, ...updated } : g));
  };

  const deleteGalleryItem = (id: string) => {
    setGalleryItems(prev => prev.filter(g => g.id !== id));
  };

  // Contact & Messages
  const updateContactSettings = (settings: Partial<ContactSettings>) => {
    setContactSettings(prev => ({ ...prev, ...settings }));
  };

  const addContactMessage = (msg: Partial<ContactMessage> & { name: string; email: string; message: string }) => {
    const now = new Date();
    const formattedDate = msg.date || `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    const newMsg: ContactMessage = {
      id: msg.id || `msg-${Date.now()}`,
      name: msg.name,
      email: msg.email,
      phone: msg.phone || '(91) -',
      subject: msg.subject || 'Contato Geral',
      message: msg.message,
      date: formattedDate,
      status: msg.status || 'unread',
      type: msg.type || 'contact',
      priority: msg.priority || 'normal'
    };
    setContactMessages(prev => [newMsg, ...prev]);
  };

  const updateMessageStatus = (id: string, status: 'unread' | 'in_review' | 'resolved') => {
    setContactMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  const deleteMessage = (id: string) => {
    setContactMessages(prev => prev.filter(m => m.id !== id));
  };

  // Athletes Methods
  const addAthlete = (athlete: any) => {
    const nextId = athlete.id || `fplp-atleta-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullAthlete: AthleteData = {
      id: nextId,
      name: athlete.name,
      nickname: athlete.nickname || athlete.name.split(' ')[0],
      photoUrl: athlete.photoUrl || athlete.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
      federationCode: athlete.federationCode || athlete.registrationNumber || `FPLP-PA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      registrationNumber: athlete.registrationNumber || athlete.federationCode,
      cpf: athlete.cpf || '000.***.***-00',
      rg: athlete.rg || '0.000.000 - SEGUP/PA',
      birthDate: athlete.birthDate || '1995-01-01',
      gender: athlete.gender || 'Masculino',
      affiliationYear: athlete.affiliationYear || 2026,
      affiliationStatus: athlete.affiliationStatus || athlete.status || 'active',
      status: athlete.status || athlete.affiliationStatus || 'active',
      email: athlete.email || '',
      phone: athlete.phone || '',
      city: athlete.city || (typeof athlete.address === 'object' ? athlete.address.city : 'Belém'),
      state: athlete.state || (typeof athlete.address === 'object' ? athlete.address.state : 'PA'),
      address: athlete.address || 'Belém - Pará',
      club: athlete.club || 'FPLP Geral',
      coach: athlete.coach || 'Técnico FPLP',
      academicDegree: athlete.academicDegree || '',
      profession: athlete.profession || '',
      organization: athlete.organization || '',
      socialProjects: athlete.socialProjects || '',
      modality: athlete.modality || (athlete.modalities?.[0]?.name) || 'Karatê',
      belt: athlete.belt || (athlete.modalities?.[0]?.beltOrGrade) || 'Faixa Branca',
      functionalClassification: athlete.functionalClassification || (athlete.modalities?.[0]?.functionalClass) || 'Convencional',
      modalities: athlete.modalities || [
        {
          id: `mod-${Date.now()}`,
          name: athlete.modality || 'Karatê',
          isPara: false,
          category: 'Sênior',
          beltOrGrade: athlete.belt || 'Faixa Branca',
          rankPosition: 1,
          totalPoints: 1000,
          functionalClass: athlete.functionalClassification || 'Convencional',
          classStatus: 'confirmed',
          academy: athlete.club || 'Dojô FPLP',
          coach: athlete.coach || 'Técnico FPLP',
          rankingHistory: []
        }
      ],
      medals: athlete.medals || [],
      documents: athlete.documents || [],
      emergencyInfo: athlete.emergencyInfo || {
        mobilityType: 'Nenhuma',
        requiresGuideOrStaff: false,
        bloodType: athlete.bloodType || 'O+',
        allergies: [],
        medications: [],
        emergencyContactName: athlete.emergencyContactName || 'Contato de Emergência',
        emergencyContactRelation: athlete.emergencyContactRelation || 'Familiar',
        emergencyContactPhone: athlete.emergencyContactPhone || '(91) 98000-0000'
      },
      events: athlete.events || [],
      transactions: athlete.transactions || [],
      sponsorships: athlete.sponsorships || [],
      notifications: athlete.notifications || [],
      ...athlete
    };
    setAthletes(prev => [fullAthlete, ...prev]);
    setSelectedAthleteId(fullAthlete.id);
  };

  const updateAthlete = (id: string, updated: Partial<AthleteData> | any) => {
    setAthletes(prev => prev.map(a => {
      if (a.id !== id) return a;
      const merged = { ...a, ...updated };
      if (updated.status) merged.affiliationStatus = updated.status;
      if (updated.affiliationStatus) merged.status = updated.affiliationStatus;
      if (updated.registrationNumber) merged.federationCode = updated.registrationNumber;
      if (updated.federationCode) merged.registrationNumber = updated.federationCode;
      if (updated.avatar) merged.photoUrl = updated.avatar;
      return merged;
    }));
  };

  const deleteAthlete = (id: string) => {
    setAthletes(prev => prev.filter(a => a.id !== id));
    if (selectedAthleteId === id) {
      const remaining = athletes.filter(a => a.id !== id);
      if (remaining.length > 0) {
        setSelectedAthleteId(remaining[0].id);
      }
    }
  };

  const approveMedicalDocument = (athleteId: string, docId: string) => {
    setAthletes(prev => prev.map(athlete => {
      if (athlete.id !== athleteId) return athlete;
      return {
        ...athlete,
        documents: athlete.documents.map(d => d.id === docId ? { ...d, status: 'approved' as const } : d)
      };
    }));
  };

  // Social Links Methods
  const addSocialLink = (link: Omit<SocialMediaSetting, 'id'>) => {
    const newLink: SocialMediaSetting = {
      ...link,
      id: `soc-${Date.now()}`
    };
    setSocialLinks(prev => [...prev, newLink]);
    addAuditLog({
      user: 'Administrador Geral',
      action: 'Adicionou Rede Social',
      category: 'portal',
      details: `Adicionou nova rede social: ${link.label} (${link.handle})`
    });
  };

  const updateSocialLink = (id: string, updated: Partial<SocialMediaSetting>) => {
    setSocialLinks(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));
  };

  const deleteSocialLink = (id: string) => {
    setSocialLinks(prev => prev.filter(s => s.id !== id));
  };

  const toggleSocialLinkActive = (id: string) => {
    setSocialLinks(prev => prev.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };

  // Platform Settings Methods
  const updatePlatformSettings = (settings: Partial<PlatformSettings>) => {
    setPlatformSettings(prev => ({ ...prev, ...settings }));
    addAuditLog({
      user: 'Administrador Geral',
      action: 'Alteração de Configurações',
      category: 'settings',
      details: 'Parâmetros institucionais e financeiros atualizados.'
    });
  };

  // Admin Users Methods
  const addAdminUser = (user: Omit<AdminUser, 'id'>) => {
    const newUser: AdminUser = {
      ...user,
      id: `usr-${Date.now()}`
    };
    setAdminUsers(prev => [...prev, newUser]);
  };

  const updateAdminUser = (id: string, user: Partial<AdminUser>) => {
    setAdminUsers(prev => prev.map(u => u.id === id ? { ...u, ...user } : u));
  };

  const deleteAdminUser = (id: string) => {
    setAdminUsers(prev => prev.filter(u => u.id !== id));
  };

  // Audit Logs Methods
  const addAuditLog = (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const now = new Date();
    const formatted = `${now.toLocaleDateString('pt-BR')} ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
    const newLog: AuditLogEntry = {
      ...entry,
      id: `log-${Date.now()}`,
      timestamp: formatted
    };
    setAuditLogs(prev => [newLog, ...prev.slice(0, 49)]); // Keep last 50 logs
  };

  // Reset to initial defaults
  const resetAllData = () => {
    setFederationInfo(INITIAL_FEDERATION);
    setModalities(MOCK_MODALITIES);
    setCompetitions(MOCK_COMPETITIONS);
    setRankings(INITIAL_RANKING_DATA);
    setResultsDocs(INITIAL_RESULTS_DOCS);
    setNewsList(MOCK_NEWS);
    setGalleryItems(MOCK_GALLERY);
    setContactSettings(INITIAL_CONTACT_SETTINGS);
    setContactMessages(INITIAL_MESSAGES);
    setAthletes([MOCK_ATHLETE, ...ADDITIONAL_ATHLETES]);
    setSelectedAthleteId(MOCK_ATHLETE.id);
    setSocialLinks(INITIAL_SOCIAL_LINKS);
    setPlatformSettings(INITIAL_PLATFORM_SETTINGS);
    setAdminUsers(INITIAL_ADMIN_USERS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    localStorage.clear();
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

        socialLinks,
        addSocialLink,
        updateSocialLink,
        deleteSocialLink,
        toggleSocialLinkActive,

        platformSettings,
        updatePlatformSettings,

        adminUsers,
        addAdminUser,
        updateAdminUser,
        deleteAdminUser,

        auditLogs,
        addAuditLog,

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
