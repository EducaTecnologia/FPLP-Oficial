
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author?: string;
  readTime?: string;
  tags?: string[];
  featured?: boolean;
  date: string;
  category: string;
  imageUrl: string;
}

export interface Competition {
  id: string;
  title: string;
  date: string;
  location: string;
  modality: string;
  status: 'upcoming' | 'ongoing' | 'finished';
  image?: string;
}

export interface Modality {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  isPara: boolean;
}

export interface NavItem {
  label: string;
  path: string;
  children?: { label: string; path: string }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  status: 'concluded' | 'in_progress';
  honors?: string;
  description?: string;
}

export interface CourseCertificationItem {
  id: string;
  title: string;
  institution: string;
  workload: string;
  year: string;
  credentialCode?: string;
  validUntil?: string;
  category: 'sports' | 'health' | 'management' | 'accessibility';
}

export interface WorkExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  employmentType: string;
  description: string;
  responsibilities: string[];
}

export interface ProfessionalProfile {
  academicDegree: string;
  profession: string;
  crefNumber: string;
  crefStatus: 'active' | 'regular' | 'in_review';
  workplace: string;
  workLocation: string;
  workRegime: string;
  yearsOfExperience: string;
  summary: string;
  specialties: string[];
  education: EducationItem[];
  certifications: CourseCertificationItem[];
  experience: WorkExperienceItem[];
  socialInitiatives: {
    title: string;
    role: string;
    organization: string;
    beneficiaries: string;
    description: string;
  }[];
  hardSkills: string[];
  softSkills: string[];
  languages: { language: string; level: string }[];
  linkedinUrl?: string;
  lattesUrl?: string;
  corporateEmail?: string;
}

// Parathlete Dashboard Types
export interface AthleteStats {
  totalFights: number;
  victories: number;
  losses: number;
  winRate: string;
  goldMedals: number;
  silverMedals: number;
  bronzeMedals: number;
}

export interface AthleteRankingEntry {
  id: string;
  modality: string;
  division: string;
  position: number;
  points: number;
  season: string;
}

export type AthleteEvent = CompetitionEvent;

export interface SportModalityItem {
  id: string;
  name: string;
  isPara: boolean;
  category: string;
  beltOrGrade: string;
  rankPosition: number;
  totalPoints: number;
  functionalClass: string;
  classStatus: 'confirmed' | 'review' | 'pending';
  academy: string;
  coach: string;
  rankingHistory: { date: string; points: number; position: number; event: string }[];
}

export interface MedalAchievement {
  id: string;
  title: string;
  year: string;
  type: 'gold' | 'silver' | 'bronze';
  category: string;
  eventName: string;
  event?: string;
  competition?: string;
  modality: string;
  location: string;
}

export interface MedicalDocument {
  id: string;
  title: string;
  category: 'Atestado de Aptidão' | 'Laudo de Classificação' | 'Exame Cardiológico' | 'Termo de Responsabilidade';
  status: 'approved' | 'pending' | 'expired';
  issueDate: string;
  expiryDate: string;
  crmOrDoctor: string;
  fileSize: string;
  fileUrl?: string;
  filePath?: string;
}

export interface EmergencyInfo {
  mobilityType: string;
  requiresGuideOrStaff: boolean;
  guideDetails?: string;
  bloodType: string;
  allergies: string[];
  medications: string[];
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
  secondaryContactPhone?: string;
  healthInsurance?: string;
  hospitalPreference?: string;
}

export interface CompetitionEvent {
  id: string;
  title: string;
  date: string;
  registrationDeadline: string;
  location: string;
  modality: string;
  category: string;
  status: 'open' | 'registered' | 'closed' | 'finished';
  entryFee: number;
  rankingPointsWeight: number;
  result?: string;
  medalWon?: 'gold' | 'silver' | 'bronze';
  earnedPoints?: number;
}

export interface FinancialTransaction {
  id: string;
  description: string;
  type: 'anuidade' | 'inscricao' | 'taxa_graduacao' | 'bolsa_auxilio';
  amount: number;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  receiptCode?: string;
  pixQrCode?: string;
}

export interface SponsorshipGrant {
  id: string;
  name: string;
  sponsorType: 'Governamental (SEEL)' | 'Privado' | 'Clube / Academia';
  monthlyAmount: number;
  period: string;
  status: 'active' | 'in_review' | 'concluded';
  reportingStatus: 'up_to_date' | 'pending_report';
  nextReportDeadline: string;
}

export interface AthleteNotification {
  id: string;
  title: string;
  message: string;
  description?: string;
  timestamp: string;
  read: boolean;
  type: 'ranking' | 'document' | 'event' | 'financial' | 'system';
  actionUrl?: string;
}

export interface SupportChatMessage {
  id: string;
  sender: string;
  senderRole: string;
  avatar: string;
  text: string;
  timestamp: string;
  isAthlete: boolean;
  department: 'Secretaria Geral' | 'Depto. Médico e Classificação' | 'Arbitragem e Rankings';
}

