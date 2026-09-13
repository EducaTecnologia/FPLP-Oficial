import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Medal, 
  Star, 
  TrendingUp, 
  MapPin, 
  Calendar, 
  QrCode, 
  ShieldCheck, 
  Swords, 
  ExternalLink,
  Edit3,
  Share2,
  Printer,
  Sparkles,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  BookOpen,
  Building2,
  Clock,
  FileCheck,
  HeartHandshake,
  Mail,
  Linkedin,
  Copy,
  BadgeCheck,
  Layers,
  ChevronRight,
  Globe,
  UserCheck,
  FileText,
  Plus,
  Trash2,
  Check
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { 
  EducationItem, 
  WorkExperienceItem, 
  CourseCertificationItem 
} from '../../types';
import { 
  EditProfessionalItemModal, 
  ProfessionalItemType, 
  SocialInitiativeItem 
} from '../../components/dashboard/EditProfessionalItemModal';
import { DeleteConfirmModal } from '../../components/dashboard/DeleteConfirmModal';

interface AthleteProfileProps {
  athlete: AthleteData;
  onOpenCardModal: () => void;
  onOpenEditProfile: () => void;
  onOpenShareModal: (title: string, url: string, desc?: string) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  onUpdateAthlete?: (updated: Partial<AthleteData>) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const AthleteProfile: React.FC<AthleteProfileProps> = ({
  athlete,
  onOpenCardModal,
  onOpenEditProfile,
  onOpenShareModal,
  onShowToast,
  onUpdateAthlete,
  theme
}) => {
  const [activeProfileTab, setActiveProfileTab] = useState<'athlete' | 'professional'>('athlete');
  const [certFilter, setCertFilter] = useState<'all' | 'sports' | 'health' | 'management' | 'accessibility'>('all');

  // Professional CRUD Modals State
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [itemModalType, setItemModalType] = useState<ProfessionalItemType>('education');
  const [selectedItemData, setSelectedItemData] = useState<any>(null);

  // Delete Confirm Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: ProfessionalItemType;
    idOrIndex: any;
    title: string;
  } | null>(null);

  const professional = athlete.professionalProfile;

  const handlePrintCurriculum = (type: 'esportivo' | 'profissional' = 'esportivo') => {
    window.print();
    onShowToast('Impressão Iniciada', `Preparando currículo ${type} para impressão ou salvamento em PDF.`, 'info');
  };

  const handleShareProfile = () => {
    const title = activeProfileTab === 'athlete' 
      ? `Currículo Esportivo do Paratleta - ${athlete.name}`
      : `Perfil Profissional & Acadêmico - ${athlete.name}`;
    const desc = activeProfileTab === 'athlete'
      ? `Veja o histórico de medalhas, rankings e graduações de ${athlete.name} na Federação Paraense de Lutas.`
      : `Veja a formação acadêmica, especialidades, cursos e registro CREF de ${athlete.name}.`;

    onOpenShareModal(
      title,
      `https://fplp.com.br/atleta/${athlete.federationCode}?tab=${activeProfileTab}`,
      desc
    );
  };

  const handleCopyText = (text: string, label: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      onShowToast('Copiado com Sucesso', `${label} copiado para a área de transferência.`, 'success');
    }
  };

  // Open Add modal
  const handleOpenAdd = (type: ProfessionalItemType) => {
    setItemModalType(type);
    setSelectedItemData(null);
    setIsItemModalOpen(true);
  };

  // Open Edit modal
  const handleOpenEdit = (type: ProfessionalItemType, item: any) => {
    setItemModalType(type);
    setSelectedItemData(item);
    setIsItemModalOpen(true);
  };

  // Open Delete modal
  const handleOpenDelete = (type: ProfessionalItemType, idOrIndex: any, title: string) => {
    setDeleteTarget({ type, idOrIndex, title });
    setIsDeleteModalOpen(true);
  };

  // Save changes for all 5 professional types
  const handleSaveProfessionalItem = (type: ProfessionalItemType, data: any) => {
    if (!professional) return;

    let updatedProfessional = { ...professional };

    if (type === 'education') {
      const eduItem = data as EducationItem;
      const exists = (updatedProfessional.education || []).some(e => e.id === eduItem.id);
      if (exists) {
        updatedProfessional.education = (updatedProfessional.education || []).map(e => 
          e.id === eduItem.id ? eduItem : e
        );
        onShowToast('Formação Atualizada', `"${eduItem.degree}" foi alterada com sucesso.`, 'success');
      } else {
        updatedProfessional.education = [eduItem, ...(updatedProfessional.education || [])];
        onShowToast('Formação Adicionada', `"${eduItem.degree}" foi cadastrada com sucesso.`, 'success');
      }
    } else if (type === 'experience') {
      const expItem = data as WorkExperienceItem;
      const exists = (updatedProfessional.experience || []).some(e => e.id === expItem.id);
      if (exists) {
        updatedProfessional.experience = (updatedProfessional.experience || []).map(e => 
          e.id === expItem.id ? expItem : e
        );
        onShowToast('Cargo Atualizado', `"${expItem.role}" foi alterado com sucesso.`, 'success');
      } else {
        updatedProfessional.experience = [expItem, ...(updatedProfessional.experience || [])];
        onShowToast('Cargo Adicionado', `"${expItem.role}" foi cadastrado com sucesso.`, 'success');
      }
    } else if (type === 'certification') {
      const certItem = data as CourseCertificationItem;
      const exists = (updatedProfessional.certifications || []).some(c => c.id === certItem.id);
      if (exists) {
        updatedProfessional.certifications = (updatedProfessional.certifications || []).map(c => 
          c.id === certItem.id ? certItem : c
        );
        onShowToast('Certificação Atualizada', `"${certItem.title}" foi alterada com sucesso.`, 'success');
      } else {
        updatedProfessional.certifications = [certItem, ...(updatedProfessional.certifications || [])];
        onShowToast('Certificação Adicionada', `"${certItem.title}" foi cadastrada com sucesso.`, 'success');
      }
    } else if (type === 'specialty') {
      const { original, value } = data;
      if (!value) return;

      if (original) {
        updatedProfessional.specialties = (updatedProfessional.specialties || []).map(s => 
          s === original ? value : s
        );
        onShowToast('Especialidade Atualizada', `Especialidade alterada para "${value}".`, 'success');
      } else {
        if (!(updatedProfessional.specialties || []).includes(value)) {
          updatedProfessional.specialties = [...(updatedProfessional.specialties || []), value];
          onShowToast('Especialidade Adicionada', `"${value}" foi incluída na sua lista.`, 'success');
        }
      }
    } else if (type === 'social') {
      const { original, value } = data;
      const newSocial = value as SocialInitiativeItem;

      if (original) {
        updatedProfessional.socialInitiatives = (updatedProfessional.socialInitiatives || []).map(s => 
          s.title === original.title ? newSocial : s
        );
        onShowToast('Projeto Social Atualizado', `"${newSocial.title}" foi atualizado com sucesso.`, 'success');
      } else {
        updatedProfessional.socialInitiatives = [newSocial, ...(updatedProfessional.socialInitiatives || [])];
        onShowToast('Projeto Social Cadastrado', `"${newSocial.title}" foi adicionado com sucesso.`, 'success');
      }
    }

    if (onUpdateAthlete) {
      onUpdateAthlete({
        professionalProfile: updatedProfessional
      });
    }
  };

  // Confirm delete handler
  const handleConfirmDelete = () => {
    if (!deleteTarget || !professional) return;

    let updatedProfessional = { ...professional };

    if (deleteTarget.type === 'education') {
      updatedProfessional.education = (updatedProfessional.education || []).filter(
        e => e.id !== deleteTarget.idOrIndex
      );
      onShowToast('Formação Removida', `A formação foi excluída do seu currículo.`, 'info');
    } else if (deleteTarget.type === 'experience') {
      updatedProfessional.experience = (updatedProfessional.experience || []).filter(
        e => e.id !== deleteTarget.idOrIndex
      );
      onShowToast('Cargo Removido', `O registro de experiência foi excluído.`, 'info');
    } else if (deleteTarget.type === 'certification') {
      updatedProfessional.certifications = (updatedProfessional.certifications || []).filter(
        c => c.id !== deleteTarget.idOrIndex
      );
      onShowToast('Certificação Removida', `O curso/certificação foi excluído.`, 'info');
    } else if (deleteTarget.type === 'specialty') {
      updatedProfessional.specialties = (updatedProfessional.specialties || []).filter(
        s => s !== deleteTarget.idOrIndex
      );
      onShowToast('Especialidade Removida', `A especialidade foi removida da sua lista.`, 'info');
    } else if (deleteTarget.type === 'social') {
      updatedProfessional.socialInitiatives = (updatedProfessional.socialInitiatives || []).filter(
        (s, idx) => typeof deleteTarget.idOrIndex === 'number' ? idx !== deleteTarget.idOrIndex : s.title !== deleteTarget.idOrIndex
      );
      onShowToast('Projeto Social Removido', `O projeto social foi removido.`, 'info');
    }

    if (onUpdateAthlete) {
      onUpdateAthlete({
        professionalProfile: updatedProfessional
      });
    }

    setDeleteTarget(null);
    setIsDeleteModalOpen(false);
  };

  const filteredCertifications = (professional?.certifications || []).filter(c => {
    if (certFilter === 'all') return true;
    return c.category === certFilter;
  });

  return (
    <div className="space-y-5 sm:space-y-7 animate-in fade-in duration-300">
      
      {/* Profile Top Hero Card */}
      <div className={`p-5 sm:p-7 md:p-8 rounded-3xl border transition-all ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}>
        <div className="flex flex-col items-center text-center justify-center space-y-5 max-w-3xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-3.5">
            <div className="relative shrink-0 mx-auto">
              <img 
                src={athlete.photoUrl} 
                alt={athlete.name} 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover border-2 border-fplp-red shadow-xl"
              />
              <button
                onClick={onOpenEditProfile}
                className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-fplp-red text-white shadow-lg hover:scale-110 transition-transform"
                title="Editar foto e dados cadastrais"
                aria-label="Editar foto e dados cadastrais"
              >
                <Edit3 size={15} />
              </button>
            </div>

            <div className="space-y-2 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-wider">
                  Atleta de Alto Rendimento
                </span>
                <span className="text-xs font-mono font-bold text-slate-400 px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5">
                  {athlete.federationCode}
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider">
                  Classes PJ2 / K30
                </span>
                {professional?.crefNumber && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                    <BadgeCheck size={12} />
                    {professional.crefNumber}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-black uppercase tracking-wide">
                {athlete.name}
              </h1>
              
              <p className={`text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
                {athlete.nickname} • {athlete.club}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MapPin size={13} /> {athlete.city} / {athlete.state}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar size={13} /> Filiado desde {athlete.affiliationYear ?? 2021}</span>
                {professional && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-fplp-red dark:text-red-400 font-bold">
                      <GraduationCap size={13} /> Ed. Física (UEPA)
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              onClick={onOpenCardModal}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-red-950/30 transition-all hover:scale-[1.02] active:scale-95"
            >
              <QrCode size={16} />
              <span>Abrir Carteira Digital FPLP</span>
            </button>

            <button
              onClick={onOpenEditProfile}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all ${
                theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white' : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
              }`}
            >
              <Edit3 size={15} />
              <span>Editar Dados</span>
            </button>

            <button
              onClick={handleShareProfile}
              className={`p-2.5 rounded-2xl border transition-all ${
                theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white' : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
              }`}
              title="Compartilhar Perfil"
              aria-label="Compartilhar Perfil"
            >
              <Share2 size={16} />
            </button>

            <button
              onClick={() => handlePrintCurriculum(activeProfileTab === 'athlete' ? 'esportivo' : 'profissional')}
              className={`p-2.5 rounded-2xl border transition-all ${
                theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white' : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
              }`}
              title="Imprimir Currículo"
              aria-label="Imprimir Currículo"
            >
              <Printer size={16} />
            </button>
          </div>
        </div>

        {/* Profile Switcher Tabs */}
        <div className="mt-8 pt-5 border-t border-slate-200 dark:border-white/10 flex items-center justify-center">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 max-w-md w-full">
            <button
              onClick={() => setActiveProfileTab('athlete')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
                activeProfileTab === 'athlete'
                  ? 'bg-fplp-red text-white shadow-md'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Swords size={15} />
              <span>1. Perfil Atleta</span>
            </button>

            <button
              onClick={() => setActiveProfileTab('professional')}
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
                activeProfileTab === 'professional'
                  ? 'bg-fplp-blue text-white shadow-md'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase size={15} />
              <span>2. Perfil Profissional</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ABA 1: PERFIL DO ATLETA (Histórico esportivo, medalhas, rankings oficiais) */}
      {/* ========================================================================= */}
      {activeProfileTab === 'athlete' && (
        <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
          
          {/* Quick Stats Bento */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-2 text-slate-400 mb-1">
                <Trophy size={16} className="text-amber-500" />
                <span className="text-[10px] font-bold uppercase">Lutas Oficiais</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-oswald font-black">{athlete.stats?.totalFights ?? 32}</span>
                <span className="text-xs text-emerald-500 font-bold">{athlete.stats?.victories ?? 28} Vitórias</span>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-2 text-slate-400 mb-1">
                <TrendingUp size={16} className="text-emerald-500" />
                <span className="text-[10px] font-bold uppercase">Aproveitamento</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-oswald font-black">{athlete.stats?.winRate ?? '87.5%'}</span>
                <span className="text-xs text-slate-400 font-medium">{athlete.stats?.losses ?? 4} Derrotas</span>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-2 text-slate-400 mb-1">
                <Medal size={16} className="text-blue-500" />
                <span className="text-[10px] font-bold uppercase">Medalhas Estaduais</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-oswald font-black">
                  {(athlete.stats?.goldMedals ?? 6) + (athlete.stats?.silverMedals ?? 2) + (athlete.stats?.bronzeMedals ?? 1)}
                </span>
                <span className="text-xs text-amber-500 font-bold">{athlete.stats?.goldMedals ?? 6} Ouros • {athlete.stats?.silverMedals ?? 2} Pratas</span>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border ${theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center space-x-2 text-slate-400 mb-1">
                <Star size={16} className="text-fplp-red" />
                <span className="text-[10px] font-bold uppercase">Ranking Geral</span>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-oswald font-black text-fplp-red">1º Lugar</span>
                <span className="text-xs text-slate-400 font-medium">Para-Jiu-Jitsu PA</span>
              </div>
            </div>
          </div>

          {/* Rankings & Medals Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            
            {/* Rankings FPLP (7 cols) */}
            <div className={`lg:col-span-7 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <h2 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                  <Trophy size={18} className="text-amber-500" />
                  <span>Rankings Oficiais do Pará 2026</span>
                </h2>
                <span className="text-xs font-mono font-bold text-slate-400">Atualizado FPLP</span>
              </div>

              <div className="space-y-3">
                {(athlete.rankings || []).map((rank) => (
                  <div 
                    key={rank.id}
                    className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                      rank.position === 1
                        ? 'border-amber-500/40 bg-amber-500/5'
                        : theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                          rank.position === 1 ? 'bg-amber-500 text-white' : 'bg-slate-600 text-white'
                        }`}>
                          {rank.position}º Lugar
                        </span>
                        <h3 className="text-sm font-bold">{rank.modality}</h3>
                      </div>
                      <p className="text-xs text-slate-400">{rank.division}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-oswald font-black text-fplp-red">{rank.points} pts</span>
                      <p className="text-[10px] text-slate-400">{rank.season}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Conquistas Recentes (5 cols) */}
            <div className={`lg:col-span-5 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <h2 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                  <Medal size={18} className="text-fplp-red" />
                  <span>Conquistas &amp; Hall da Fama</span>
                </h2>
                <span className="text-xs font-mono font-bold text-slate-400">Total: {athlete.medals?.length ?? 0}</span>
              </div>

              <div className="space-y-3">
                {(athlete.medals || []).map((ach) => (
                  <div 
                    key={ach.id}
                    className={`p-3.5 rounded-2xl border flex items-center space-x-3 transition-all ${
                      theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 ${
                      ach.type === 'gold' 
                        ? 'bg-amber-500/20 text-amber-500' 
                        : ach.type === 'silver'
                          ? 'bg-slate-400/20 text-slate-300'
                          : 'bg-amber-800/20 text-amber-700'
                    }`}>
                      <Medal size={20} />
                    </div>

                    <div className="space-y-0.5 flex-1 min-w-0">
                      <h3 className="text-xs font-bold truncate">{ach.title}</h3>
                      <p className="text-[11px] text-slate-400 truncate">{ach.eventName || ach.event} • {ach.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Modalities & Physical Bio Card */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-4 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className={`flex items-center justify-between pb-3 border-b ${
              theme === 'dark' ? 'border-white/10' : 'border-slate-200'
            }`}>
              <h2 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                <Swords size={18} className="text-blue-500" />
                <span>Modalidades &amp; Graduações Oficiais FPLP</span>
              </h2>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Filiação Oficial</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(athlete.modalities || []).map((mod) => (
                <div 
                  key={mod.id}
                  className={`p-4 rounded-2xl border space-y-2.5 transition-all ${
                    theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg bg-fplp-red text-white text-[10px] font-black uppercase">
                      {mod.name}
                    </span>
                    <span className="text-xs font-bold text-amber-500 font-mono">
                      {mod.rankPosition}º do Estado
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold">{mod.beltOrGrade}</h3>
                    <p className="text-xs text-slate-400">{mod.category}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-white/10 text-[11px] space-y-1 text-slate-500 dark:text-gray-400">
                    <p><strong>Classe:</strong> {mod.functionalClass}</p>
                    <p><strong>CT:</strong> {mod.academy}</p>
                    <p><strong>Mestre:</strong> {mod.coach}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* ABA 2: PERFIL PROFISSIONAL & ACADÊMICO (Formação, Cursos, Emprego, CREF) */}
      {/* ========================================================================= */}
      {activeProfileTab === 'professional' && (
        <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
          
          {/* Executive Professional Presentation Card */}
          <div className={`p-5 sm:p-7 rounded-3xl border transition-all ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-slate-100 dark:border-white/10">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <BadgeCheck size={14} />
                    {professional?.crefNumber ?? 'CREF 008942-G/PA'} • REGULAR
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Clock size={13} />
                    {professional?.yearsOfExperience ?? '7 Anos de Atuação'}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-oswald font-black uppercase tracking-wide">
                  {professional?.profession ?? athlete.profession}
                </h2>
                
                <p className={`text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'} max-w-3xl leading-relaxed`}>
                  {professional?.summary ?? athlete.socialProjects}
                </p>
              </div>

              {/* Quick Professional Links */}
              <div className="flex flex-wrap lg:flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleCopyText(professional?.crefNumber || 'CREF 008942-G/PA', 'Registro CREF')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <Copy size={14} className="text-blue-500" />
                  <span>Copiar Registro CREF</span>
                </button>

                <button
                  onClick={() => handleCopyText('lucas.treinador@paracampeao.org.br', 'E-mail Profissional')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    theme === 'dark' ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <Mail size={14} className="text-emerald-500" />
                  <span>E-mail Corporativo</span>
                </button>

                <button
                  onClick={() => handlePrintCurriculum('profissional')}
                  className="flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-fplp-blue hover:bg-fplp-blue-600 text-white shadow-xs transition-all"
                >
                  <FileText size={14} />
                  <span>Exportar Currículo PDF</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics: Workplace & Location Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
              <div className={`p-3.5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <Building2 size={15} className="text-blue-500" />
                  <span className="text-[10px] font-bold uppercase">Empresas / Locais</span>
                </div>
                <strong className="text-xs font-bold block">{professional?.workplace ?? 'Instituto Pará Campeão & BioSport'}</strong>
              </div>

              <div className={`p-3.5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <MapPin size={15} className="text-fplp-red" />
                  <span className="text-[10px] font-bold uppercase">Local de Trabalho</span>
                </div>
                <strong className="text-xs font-bold block">{professional?.workLocation ?? 'Belém / PA (Marco & UEPA)'}</strong>
              </div>

              <div className={`p-3.5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <FileCheck size={15} className="text-emerald-500" />
                  <span className="text-[10px] font-bold uppercase">Regime de Atuação</span>
                </div>
                <strong className="text-xs font-bold block">{professional?.workRegime ?? 'CLT & Personal Trainer Autônomo'}</strong>
              </div>

              <div className={`p-3.5 rounded-2xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <GraduationCap size={15} className="text-amber-500" />
                  <span className="text-[10px] font-bold uppercase">Titulação Principal</span>
                </div>
                <strong className="text-xs font-bold block">Pós-Graduado / Mestrando</strong>
              </div>
            </div>
          </div>

          {/* Formação Acadêmica & Experiência Profissional Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            
            {/* 1. Formação Acadêmica (6 cols) */}
            <div className={`lg:col-span-6 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <GraduationCap size={19} className="text-blue-500" />
                  <div>
                    <h2 className="text-base font-oswald font-black uppercase tracking-wide">
                      Formação Acadêmica &amp; Titulações
                    </h2>
                    <p className="text-[11px] text-slate-400">Graduações, pós e mestrados</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenAdd('education')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  <Plus size={13} />
                  <span>Adicionar</span>
                </button>
              </div>

              {(!professional?.education || professional.education.length === 0) ? (
                <div className="p-8 text-center border border-dashed rounded-2xl text-slate-400 text-xs">
                  Nenhuma formação cadastrada. Clique em "+ Adicionar" acima para incluir sua primeira titulação.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {professional.education.map((edu) => (
                    <div 
                      key={edu.id}
                      className={`p-4 sm:p-5 rounded-2xl border space-y-3 transition-all relative group ${
                        edu.status === 'in_progress'
                          ? 'border-blue-500/40 bg-blue-500/5'
                          : theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      {/* Top Bar: Status + Period + Action Buttons */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md ${
                            edu.status === 'in_progress' 
                              ? 'bg-fplp-blue text-white shadow-xs' 
                              : 'bg-emerald-600 text-white'
                          }`}>
                            {edu.status === 'in_progress' ? 'Em Andamento' : 'Concluído'}
                          </span>
                          <span className="text-xs font-mono font-bold text-slate-400">{edu.period}</span>
                        </div>

                        {/* Action Buttons: Edit & Delete */}
                        <div className="flex items-center space-x-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit('education', edu)}
                            className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                            title="Editar esta formação"
                            aria-label="Editar esta formação"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDelete('education', edu.id, edu.degree)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Excluir formação"
                            aria-label="Excluir formação"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Main Title: Generous horizontal layout without awkward narrow wrapping */}
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug tracking-normal">
                          {edu.degree}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1 flex items-center gap-1.5">
                          <Building2 size={14} className="shrink-0" />
                          <span>{edu.institution}</span>
                          {edu.field && <span className="text-slate-400 font-normal">({edu.field})</span>}
                        </p>
                      </div>

                      {/* Honors / Awards */}
                      {edu.honors && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-bold border border-amber-500/20">
                          <Star size={13} className="shrink-0 text-amber-500" />
                          <span>{edu.honors}</span>
                        </div>
                      )}

                      {/* Description / Monograph info */}
                      {edu.description && (
                        <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed pt-2 border-t border-slate-200/80 dark:border-white/10 bg-black/5 dark:bg-white/5 p-2.5 rounded-xl">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Experiência Profissional & Empregos (6 cols) */}
            <div className={`lg:col-span-6 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <Briefcase size={19} className="text-fplp-red" />
                  <div>
                    <h2 className="text-base font-oswald font-black uppercase tracking-wide">
                      Trajetória Profissional &amp; Cargos
                    </h2>
                    <p className="text-[11px] text-slate-400">Empregos e atuações técnicas</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenAdd('experience')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  <Plus size={13} />
                  <span>Adicionar</span>
                </button>
              </div>

              {(!professional?.experience || professional.experience.length === 0) ? (
                <div className="p-8 text-center border border-dashed rounded-2xl text-slate-400 text-xs">
                  Nenhuma experiência cadastrada. Clique em "+ Adicionar" acima para registrar seu histórico.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {professional.experience.map((exp) => (
                    <div 
                      key={exp.id}
                      className={`p-4 sm:p-5 rounded-2xl border space-y-3 transition-all relative group ${
                        exp.current
                          ? 'border-fplp-red/30 bg-red-500/5'
                          : theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      {/* Top Bar: Status + Period + Action Buttons */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          {exp.current ? (
                            <span className="px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-black uppercase">
                              Cargo Atual
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-slate-600 text-white text-[10px] font-bold uppercase">
                              Anterior
                            </span>
                          )}
                          <span className="text-xs font-mono font-bold text-slate-400">{exp.period}</span>
                          {exp.employmentType && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-gray-300">
                              {exp.employmentType}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons: Edit & Delete */}
                        <div className="flex items-center space-x-1">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit('experience', exp)}
                            className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                            title="Editar cargo"
                            aria-label="Editar cargo"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDelete('experience', exp.id, exp.role)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Excluir cargo"
                            aria-label="Excluir cargo"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {/* Role & Company Header */}
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-xs sm:text-sm font-bold text-fplp-red dark:text-red-400 mt-0.5 flex items-center gap-1.5">
                          <Building2 size={14} className="shrink-0" />
                          <span>{exp.company}</span>
                          <span className="text-slate-400 font-normal">• {exp.location}</span>
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Responsibilities list */}
                      {exp.responsibilities && exp.responsibilities.length > 0 && (
                        <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 space-y-1.5">
                          {exp.responsibilities.map((resp, idx) => (
                            <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600 dark:text-gray-300">
                              <span className="text-blue-500 font-bold">•</span>
                              <span className="leading-snug">{resp}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* 3. Cursos, Certificações & Qualificações Complementares */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-5 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="space-y-0.5">
                <div className="flex items-center space-x-2">
                  <BookOpen size={19} className="text-emerald-500" />
                  <h2 className="text-base font-oswald font-black uppercase tracking-wide">
                    Cursos, Certificações &amp; Qualificações Complementares
                  </h2>
                </div>
                <p className="text-xs text-slate-400">Classificação funcional, primeiros socorros e regras esportivas</p>
              </div>

              {/* Top Controls: Add Button & Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenAdd('certification')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  <Plus size={13} />
                  <span>Adicionar Curso</span>
                </button>

                <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none">
                  {[
                    { id: 'all', label: 'Todos' },
                    { id: 'sports', label: 'Esportes & Lutas' },
                    { id: 'health', label: 'Saúde & Socorros' },
                    { id: 'accessibility', label: 'Acessibilidade' },
                    { id: 'management', label: 'Gestão & Regras' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setCertFilter(tab.id as any)}
                      className={`px-2.5 py-1 rounded-xl text-[10px] font-bold whitespace-nowrap transition-colors ${
                        certFilter === tab.id
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : theme === 'dark' ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredCertifications.length === 0 ? (
              <div className="p-8 text-center border border-dashed rounded-2xl text-slate-400 text-xs">
                Nenhum curso encontrado nesta categoria. Clique em "+ Adicionar Curso" para incluir.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                {filteredCertifications.map((cert) => (
                  <div 
                    key={cert.id}
                    className={`p-4 rounded-2xl border space-y-2.5 flex flex-col justify-between transition-all hover:border-emerald-500/40 relative group ${
                      theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase">
                          {cert.category}
                        </span>

                        <div className="flex items-center space-x-1">
                          <span className="text-[11px] font-mono font-bold text-slate-400 mr-1">{cert.year}</span>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit('certification', cert)}
                            className="p-1 rounded-md text-blue-500 hover:bg-blue-500/10 transition-colors"
                            title="Editar curso"
                            aria-label="Editar curso"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDelete('certification', cert.id, cert.title)}
                            className="p-1 rounded-md text-red-500 hover:bg-red-500/10 transition-colors"
                            title="Excluir curso"
                            aria-label="Excluir curso"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-xs sm:text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                        {cert.institution}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-gray-400">
                      <span><strong>Carga:</strong> {cert.workload}</span>
                      {cert.credentialCode && (
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{cert.credentialCode}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. Áreas de Atuação & 5. Projetos Sociais Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            
            {/* 4. Especialidades & Áreas de Atuação (6 cols) */}
            <div className={`lg:col-span-6 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <Sparkles size={19} className="text-amber-500" />
                  <div>
                    <h2 className="text-base font-oswald font-black uppercase tracking-wide">
                      Especialidades &amp; Áreas de Atuação
                    </h2>
                    <p className="text-[11px] text-slate-400">Competências e nichos práticos</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenAdd('specialty')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  <Plus size={13} />
                  <span>Adicionar</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(professional?.specialties || []).map((spec, i) => (
                  <div 
                    key={i}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center space-x-2 group transition-all ${
                      theme === 'dark' ? 'bg-white/5 border-white/10 text-gray-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  >
                    <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                    <span>{spec}</span>
                    <div className="flex items-center space-x-0.5 ml-1">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit('specialty', spec)}
                        className="p-1 rounded text-blue-500 hover:bg-blue-500/10 transition-colors"
                        title="Editar especialidade"
                        aria-label="Editar especialidade"
                      >
                        <Edit3 size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenDelete('specialty', spec, spec)}
                        className="p-1 rounded text-red-500 hover:bg-red-500/10 transition-colors"
                        title="Excluir especialidade"
                        aria-label="Excluir especialidade"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Skills and Languages */}
              <div className="pt-4 border-t border-slate-100 dark:border-white/10 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Idiomas &amp; Comunicação Inclusiva</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(professional?.languages || []).map((lang, idx) => (
                    <div key={idx} className={`p-2.5 rounded-xl border text-center ${
                      theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'
                    }`}>
                      <strong className="text-xs block">{lang.language}</strong>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Projetos Sociais & Voluntariado (6 cols) */}
            <div className={`lg:col-span-6 p-5 sm:p-7 rounded-3xl border space-y-4 ${
              theme === 'contrast'
                ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
                : theme === 'dark'
                  ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm'
            }`}>
              <div className={`flex items-center justify-between pb-3 border-b ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-200'
              }`}>
                <div className="flex items-center space-x-2">
                  <HeartHandshake size={19} className="text-rose-500" />
                  <div>
                    <h2 className="text-base font-oswald font-black uppercase tracking-wide">
                      Projetos Sociais &amp; Impacto Comunitário
                    </h2>
                    <p className="text-[11px] text-slate-400">Inclusão comunitária no Pará</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenAdd('social')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
                >
                  <Plus size={13} />
                  <span>Adicionar</span>
                </button>
              </div>

              {(!professional?.socialInitiatives || professional.socialInitiatives.length === 0) ? (
                <div className="p-8 text-center border border-dashed rounded-2xl text-slate-400 text-xs">
                  Nenhum projeto social cadastrado. Clique em "+ Adicionar" acima para incluir.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {professional.socialInitiatives.map((init, idx) => (
                    <div 
                      key={idx}
                      className={`p-4 sm:p-5 rounded-2xl border space-y-3 transition-all relative group ${
                        theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                            {init.title}
                          </h3>
                          <p className="text-xs font-bold text-fplp-red dark:text-red-400 mt-0.5">
                            {init.role} • {init.organization}
                          </p>
                        </div>

                        {/* Action Buttons: Edit & Delete */}
                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit('social', init)}
                            className="p-1.5 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                            title="Editar projeto"
                            aria-label="Editar projeto"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenDelete('social', idx, init.title)}
                            className="p-1.5 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Excluir projeto"
                            aria-label="Excluir projeto"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                        {init.description}
                      </p>

                      <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 flex items-center space-x-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                        <Star size={13} />
                        <span>{init.beneficiaries}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* Item Modal for Add / Edit in all 5 categories */}
      <EditProfessionalItemModal
        isOpen={isItemModalOpen}
        onClose={() => setIsItemModalOpen(false)}
        type={itemModalType}
        initialData={selectedItemData}
        onSave={handleSaveProfessionalItem}
        theme={theme}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={handleConfirmDelete}
        title={`Excluir ${deleteTarget?.title ? `"${deleteTarget.title}"` : 'Item'}`}
        description={`Tem certeza que deseja excluir este registro de ${
          deleteTarget?.type === 'education' ? 'formação acadêmica' :
          deleteTarget?.type === 'experience' ? 'trajetória profissional' :
          deleteTarget?.type === 'certification' ? 'curso / certificação' :
          deleteTarget?.type === 'specialty' ? 'especialidade' : 'projeto social'
        }? Esta ação atualizará o perfil imediatamente.`}
        confirmButtonText="Sim, Excluir Registro"
        theme={theme}
      />

    </div>
  );
};
