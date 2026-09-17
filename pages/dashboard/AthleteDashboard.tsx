import React, { useState, useEffect, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { athletesApi } from '../../lib/athletesApi';
import { AccessibilityBar } from '../../components/dashboard/AccessibilityBar';
import { DashboardHeader } from '../../components/dashboard/DashboardHeader';
import { DashboardSidebar } from '../../components/dashboard/DashboardSidebar';
import { DashboardBottomNav } from '../../components/dashboard/DashboardBottomNav';
import { AthleteDigitalCardModal } from '../../components/dashboard/AthleteDigitalCardModal';
import { VLibrasModal } from '../../components/dashboard/VLibrasModal';
import { DocumentViewerModal } from '../../components/dashboard/DocumentViewerModal';
import { EditProfileModal } from '../../components/dashboard/EditProfileModal';
import { EditEmergencyModal } from '../../components/dashboard/EditEmergencyModal';
import { EditDocumentModal } from '../../components/dashboard/EditDocumentModal';
import { DeleteConfirmModal } from '../../components/dashboard/DeleteConfirmModal';
import { ShareModal } from '../../components/dashboard/ShareModal';
import { EventDetailsModal } from '../../components/dashboard/EventDetailsModal';
import { Toast, ToastMessage } from '../../components/dashboard/Toast';
import { useAdminData } from '../../context/AdminDataContext';
import { useAuth } from '../../context/AuthContext';

import { DashboardOverview } from './DashboardOverview';
import { AthleteProfile } from './AthleteProfile';
import { MedicalClassification } from './MedicalClassification';
import { EventsCompetitions } from './EventsCompetitions';
import { FinancialScholarships } from './FinancialScholarships';
import { SettingsSupport } from './SettingsSupport';
import { MedicalDocument, EmergencyInfo, AthleteEvent } from '../../types';

export const AthleteDashboard: React.FC = () => {
  const { athletes, updateAthlete, refreshAthletes, theme: globalTheme, setTheme: setGlobalTheme } = useAdminData();
  const { user, signOut, hasAthleteProfile } = useAuth();

  const linkedAthlete = useMemo(() => {
    if (!user) return null;
    const byUser = athletes.find((a) => a.userId === user.id);
    if (byUser) return byUser;
    const email = (user.email || '').toLowerCase();
    if (!email) return null;
    return athletes.find((a) => (a.email || '').toLowerCase() === email) || null;
  }, [athletes, user]);

  const [athlete, setAthlete] = useState<AthleteData | null>(linkedAthlete);
  const [profileReady, setProfileReady] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('visao-geral');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  
  // Theme state synced with global context
  const [theme, setTheme] = useState<'light' | 'dark' | 'contrast'>(globalTheme || 'light');
  const [fontSizeLevel, setFontSizeLevel] = useState(0); // -1, 0, 1, 2
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Modals state
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isVLibrasModalOpen, setIsVLibrasModalOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isEditEmergencyOpen, setIsEditEmergencyOpen] = useState(false);
  const [isEditDocOpen, setIsEditDocOpen] = useState(false);
  const [selectedDocForEdit, setSelectedDocForEdit] = useState<MedicalDocument | null>(null);
  const [isViewDocOpen, setIsViewDocOpen] = useState(false);
  const [selectedDocForView, setSelectedDocForView] = useState<MedicalDocument | null>(null);
  const [isDeleteDocOpen, setIsDeleteDocOpen] = useState(false);
  const [docToDelete, setDocToDelete] = useState<{ id: string; title: string } | null>(null);
  const [isEventDetailsOpen, setIsEventDetailsOpen] = useState(false);
  const [selectedEventForDetails, setSelectedEventForDetails] = useState<AthleteEvent | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareData, setShareData] = useState<{ title: string; url: string; description?: string }>({
    title: 'FPLP Paradesporto',
    url: 'https://fplp.com.br'
  });

  useEffect(() => {
    if (globalTheme) {
      setTheme(globalTheme);
    }
  }, [globalTheme]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await athletesApi.ensureAthleteLinked();
        if (!cancelled) await refreshAthletes();
      } catch (e) {
        console.error('[FPLP] vínculo atleta', e);
      } finally {
        if (!cancelled) setProfileReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshAthletes, user?.id]);

  useEffect(() => {
    if (linkedAthlete) {
      setAthlete(linkedAthlete);
    } else if (profileReady) {
      setAthlete(null);
    }
  }, [linkedAthlete, profileReady]);

  const missingAthlete = profileReady && (!hasAthleteProfile || !athlete?.id);

  useEffect(() => {
    if (missingAthlete) {
      void signOut();
    }
  }, [missingAthlete, signOut]);

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'contrast') => {
    setTheme(newTheme);
    if (setGlobalTheme) {
      setGlobalTheme(newTheme);
    }
  };

  const showToast = (title: string, message: string, type: ToastMessage['type'] = 'success') => {
    setToast({
      id: `toast-${Date.now()}`,
      type,
      title,
      message
    });
  };

  const persistErrorMessage = (err: unknown) =>
    (err as any)?.message || 'Não foi possível salvar. Tente novamente.';

  if (missingAthlete) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          reason: 'no_athlete',
          message:
            'É necessário concluir o cadastro de atleta antes de acessar a área do filiado.',
        }}
      />
    );
  }

  if (!athlete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3 text-gray-500">
          <Loader2 className="animate-spin" size={28} />
          <span className="text-xs font-bold uppercase tracking-widest">Carregando perfil...</span>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (updatedProfile: Partial<AthleteData>) => {
    if (!athlete.id) throw new Error('Perfil do atleta não encontrado.');
    const merged: AthleteData = {
      ...athlete,
      ...updatedProfile,
      professionalProfile: updatedProfile.professionalProfile
        ? { ...athlete.professionalProfile, ...updatedProfile.professionalProfile }
        : athlete.professionalProfile,
    };
    setAthlete(merged);
    await updateAthlete(athlete.id, updatedProfile);
    showToast('Perfil Atualizado', 'Seus dados cadastrais foram salvos com sucesso.', 'success');
  };

  const handleUpdateAthlete = async (updated: Partial<AthleteData>) => {
    if (!athlete.id) {
      showToast('Erro', 'Perfil do atleta não encontrado.', 'warning');
      return;
    }
    const merged: AthleteData = {
      ...athlete,
      ...updated,
      professionalProfile: updated.professionalProfile !== undefined
        ? updated.professionalProfile
        : athlete.professionalProfile,
    };
    setAthlete(merged);
    try {
      await updateAthlete(athlete.id, updated);
      showToast('Perfil Atualizado', 'Alterações salvas com sucesso.', 'success');
    } catch (err) {
      showToast('Erro ao salvar', persistErrorMessage(err), 'warning');
    }
  };

  const handleSaveEmergency = async (updatedInfo: EmergencyInfo) => {
    if (!athlete.id) {
      showToast('Erro', 'Perfil do atleta não encontrado.', 'warning');
      return;
    }
    setAthlete((prev) => (prev ? { ...prev, emergencyInfo: updatedInfo } : prev));
    try {
      await updateAthlete(athlete.id, { emergencyInfo: updatedInfo });
      showToast('Ficha de Emergência Atualizada', 'Informações médicas e contatos atualizados.', 'success');
    } catch (err) {
      showToast('Erro ao salvar', persistErrorMessage(err), 'warning');
    }
  };

  const handleAddDocument = async (newDoc: Omit<MedicalDocument, 'id'> & { file?: File }) => {
    if (!athlete.id) {
      showToast('Erro', 'Perfil do atleta não encontrado.', 'warning');
      throw new Error('Perfil do atleta não encontrado.');
    }
    const saved = await athletesApi.addAthleteDocument(athlete.id, newDoc);
    setAthlete((prev) =>
      prev ? { ...prev, documents: [saved, ...(prev.documents || [])] } : prev
    );
    await refreshAthletes();
  };

  const handleSaveDocEdit = async (updatedDoc: MedicalDocument) => {
    if (!athlete.id) {
      showToast('Erro', 'Perfil do atleta não encontrado.', 'warning');
      return;
    }
    try {
      await athletesApi.updateAthleteDocument(athlete.id, updatedDoc);
      setAthlete((prev) =>
        prev
          ? {
              ...prev,
              documents: (prev.documents || []).map((d) =>
                d.id === updatedDoc.id ? updatedDoc : d
              ),
            }
          : prev
      );
      await refreshAthletes();
      showToast('Documento Atualizado', `O laudo "${updatedDoc.title}" foi editado com sucesso.`, 'success');
    } catch (err) {
      showToast('Erro ao salvar', persistErrorMessage(err), 'warning');
    }
  };

  const handleConfirmDeleteDoc = async () => {
    if (!docToDelete || !athlete.id) return;
    try {
      await athletesApi.deleteAthleteDocument(athlete.id, docToDelete.id);
      setAthlete((prev) =>
        prev
          ? {
              ...prev,
              documents: (prev.documents || []).filter((d) => d.id !== docToDelete.id),
            }
          : prev
      );
      await refreshAthletes();
      showToast('Documento Removido', `O documento "${docToDelete.title}" foi excluído do Vault.`, 'info');
      setDocToDelete(null);
      setIsDeleteDocOpen(false);
    } catch (err) {
      showToast('Erro ao excluir', persistErrorMessage(err), 'warning');
    }
  };

  const handleRegisterEvent = (eventId: string) => {
    setAthlete((prev) =>
      prev
        ? {
            ...prev,
            events: (prev.events || []).map((ev) => {
              if (ev.id === eventId) {
                return {
                  ...ev,
                  status: 'registered' as const,
                  result: 'Inscrição Confirmada • Chave de Luta',
                };
              }
              return ev;
            }),
          }
        : prev
    );
    // Inscrições de calendário ainda não têm endpoint dedicado no update do atleta;
    // mantém feedback local e orienta o atleta.
    showToast(
      'Interesse registrado',
      'Sua inscrição foi marcada neste painel. A homologação oficial segue pela secretaria/evento.',
      'info'
    );
  };

  const handleOpenShare = (title: string, url: string, description?: string) => {
    setShareData({ title, url, description });
    setIsShareModalOpen(true);
  };

  const handleOpenEditDoc = (doc: MedicalDocument) => {
    setSelectedDocForEdit(doc);
    setIsEditDocOpen(true);
  };

  const handleOpenViewDoc = (doc: MedicalDocument) => {
    setSelectedDocForView(doc);
    setIsViewDocOpen(true);
  };

  const handleOpenDeleteDoc = (docId: string, docTitle: string) => {
    setDocToDelete({ id: docId, title: docTitle });
    setIsDeleteDocOpen(true);
  };

  const handleOpenEventDetails = (event: AthleteEvent) => {
    setSelectedEventForDetails(event);
    setIsEventDetailsOpen(true);
  };

  // Section descriptions for text-to-speech
  const sectionDescriptions: Record<string, { title: string; desc: string }> = {
    'visao-geral': {
      title: 'Visão Geral do Paratleta',
      desc: 'Resumo geral do atleta Lucas Silva, status de filiação ativa 2026, carteira digital, ranking estadual e próximos eventos.'
    },
    'perfil': {
      title: 'Perfil Esportivo e Rankings',
      desc: 'Visualização de pontuações oficiais no ranking da Federação Paraense de Lutas, graduações, galeria de medalhas e dados pessoais.'
    },
    'medico': {
      title: 'Classificação Funcional e Laudos Médicos',
      desc: 'Status de classificação paradesportiva PJ2 e K30, laudos de aptidão médica homologados e ficha de acessibilidade e emergência.'
    },
    'eventos': {
      title: 'Competições e Campeonatos',
      desc: 'Calendário de torneios da temporada 2026 da FPLP com inscrições em 1 clique e histórico de participações.'
    },
    'financeiro': {
      title: 'Financeiro e Gestão de Bolsas',
      desc: 'Anuidade 2026 quitada, geração de PIX para taxas e acompanhamento do programa Bolsa Atleta SEEL.'
    },
    'mensagens': {
      title: 'Suporte e Mensagens',
      desc: 'Canal de comunicação direta com a junta médica, secretaria geral e arbitragem da federação.'
    }
  };

  const currentSection = sectionDescriptions[activeTab] || sectionDescriptions['visao-geral'];

  // Font size multiplier
  const fontSizeClass = 
    fontSizeLevel === 1 ? 'text-[1.04rem]' : 
    fontSizeLevel === 2 ? 'text-[1.12rem]' : 
    fontSizeLevel === -1 ? 'text-[0.93rem]' : '';

  return (
    <div className={`min-h-screen flex flex-col font-sans overflow-x-hidden w-full max-w-full transition-colors duration-200 ${
      theme === 'contrast' 
        ? 'bg-black text-yellow-300' 
        : theme === 'dark'
          ? 'bg-[#050811] text-gray-100'
          : 'bg-slate-50 text-slate-900'
    } ${fontSizeClass}`}>
      
      {/* Desktop Sidebar (and slide-over on mobile) */}
      <DashboardSidebar
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onOpenCardModal={() => setIsCardModalOpen(true)}
        onOpenVLibras={() => setIsVLibrasModalOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(prev => !prev)}
        unreadCount={(athlete.notifications || []).filter(n => !n.read).length}
        theme={theme}
      />

      {/* Main Content Area dynamically offset by the sidebar and expanding smoothly */}
      <div className={`flex-1 flex flex-col min-w-0 w-full transition-all duration-300 ${
        isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
      }`}>
        {/* Top Accessibility Bar */}
        <AccessibilityBar
          theme={theme}
          setTheme={handleThemeChange}
          fontSizeLevel={fontSizeLevel}
          setFontSizeLevel={setFontSizeLevel}
          onOpenVLibras={() => setIsVLibrasModalOpen(true)}
          activeSectionTitle={currentSection.title}
          activeSectionDescription={currentSection.desc}
        />

        {/* Main Top Header */}
        <DashboardHeader
          athlete={athlete}
          onOpenCardModal={() => setIsCardModalOpen(true)}
          onOpenVLibras={() => setIsVLibrasModalOpen(true)}
          onToggleSidebarMobile={() => setIsMobileSidebarOpen(prev => !prev)}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleCollapseSidebar={() => setIsSidebarCollapsed(prev => !prev)}
          unreadNotificationsCount={(athlete.notifications || []).filter(n => !n.read).length}
          onNavigateTab={(tab) => setActiveTab(tab)}
          theme={theme}
          setTheme={handleThemeChange}
        />

        {/* Dynamic Main Workspace: Expands efficiently and naturally across the whole available screen */}
        <main 
          className="flex-1 transition-all duration-300 p-3.5 sm:p-5 md:p-6 lg:p-8 w-full max-w-full 2xl:max-w-[1680px] mx-auto pb-24 sm:pb-28 lg:pb-12 overflow-x-hidden"
          role="main"
          id="main-content"
        >
          {activeTab === 'visao-geral' && (
            <DashboardOverview
              athlete={athlete}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onOpenCardModal={() => setIsCardModalOpen(true)}
              onOpenEditProfile={() => setIsEditProfileOpen(true)}
              onOpenShareModal={handleOpenShare}
              onShowToast={showToast}
              theme={theme}
            />
          )}

          {activeTab === 'perfil' && (
            <AthleteProfile
              athlete={athlete}
              onOpenCardModal={() => setIsCardModalOpen(true)}
              onOpenEditProfile={() => setIsEditProfileOpen(true)}
              onOpenShareModal={handleOpenShare}
              onShowToast={showToast}
              onUpdateAthlete={handleUpdateAthlete}
              theme={theme}
            />
          )}

          {activeTab === 'medico' && (
            <MedicalClassification
              athlete={athlete}
              onAddDocument={handleAddDocument}
              onUpdateDocument={handleSaveDocEdit}
              onDeleteDocument={(id) => handleOpenDeleteDoc(id, 'Documento')}
              onOpenEditDoc={handleOpenEditDoc}
              onOpenViewDoc={handleOpenViewDoc}
              onOpenEditEmergency={() => setIsEditEmergencyOpen(true)}
              onOpenDeleteDoc={handleOpenDeleteDoc}
              onOpenShareModal={handleOpenShare}
              onShowToast={showToast}
              theme={theme}
            />
          )}

          {activeTab === 'eventos' && (
            <EventsCompetitions
              athlete={athlete}
              onRegisterEvent={handleRegisterEvent}
              onOpenEventDetails={handleOpenEventDetails}
              onOpenShareModal={handleOpenShare}
              onShowToast={showToast}
              theme={theme}
            />
          )}

          {activeTab === 'financeiro' && (
            <FinancialScholarships
              athlete={athlete}
              onOpenShareModal={handleOpenShare}
              onShowToast={showToast}
              theme={theme}
            />
          )}

          {(activeTab === 'configuracoes' || activeTab === 'mensagens') && (
            <SettingsSupport
              athlete={athlete}
              theme={theme}
              setTheme={setTheme}
              fontSizeLevel={fontSizeLevel}
              setFontSizeLevel={setFontSizeLevel}
              onOpenVLibras={() => setIsVLibrasModalOpen(true)}
              onShowToast={showToast}
            />
          )}
        </main>
      </div>

      {/* Mobile & Tablet App Bottom Navigation Bar (5 Items: Início, Médico, Lutas, Financeiro, Configurações) */}
      <DashboardBottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => setActiveTab(tab)}
        unreadCount={(athlete.notifications || []).filter(n => !n.read).length}
        theme={theme}
      />

      {/* Digital Card Modal */}
      <AthleteDigitalCardModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        athlete={athlete}
        theme={theme}
        onShare={() => handleOpenShare(`Carteira Digital FPLP - ${athlete.name}`, `https://fplp.com.br/validar-carteira?code=${athlete.federationCode}`)}
      />

      {/* VLibras Modal */}
      <VLibrasModal
        isOpen={isVLibrasModalOpen}
        onClose={() => setIsVLibrasModalOpen(false)}
        theme={theme}
      />

      {/* Document Viewer / Print Modal */}
      <DocumentViewerModal
        isOpen={isViewDocOpen}
        onClose={() => {
          setIsViewDocOpen(false);
          setSelectedDocForView(null);
        }}
        document={selectedDocForView}
        athleteName={athlete.name}
        federationCode={athlete.federationCode}
        theme={theme}
      />

      {/* Edit Profile Modal */}
      <EditProfileModal
        key={`edit-profile-${athlete.id || 'pending'}`}
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        athlete={athlete}
        onSave={handleSaveProfile}
        theme={theme}
      />

      {/* Edit Emergency & Medical Info Modal */}
      <EditEmergencyModal
        key={`edit-emergency-${athlete.id || 'pending'}`}
        isOpen={isEditEmergencyOpen}
        onClose={() => setIsEditEmergencyOpen(false)}
        emergencyInfo={athlete.emergencyInfo}
        onSave={handleSaveEmergency}
        theme={theme}
      />

      {/* Edit Document Metadata Modal */}
      <EditDocumentModal
        isOpen={isEditDocOpen}
        onClose={() => {
          setIsEditDocOpen(false);
          setSelectedDocForEdit(null);
        }}
        document={selectedDocForEdit}
        onSave={handleSaveDocEdit}
        theme={theme}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteDocOpen}
        onClose={() => {
          setIsDeleteDocOpen(false);
          setDocToDelete(null);
        }}
        onConfirm={handleConfirmDeleteDoc}
        title="Excluir Documento do Vault?"
        description={`Tem certeza que deseja remover o laudo "${docToDelete?.title || ''}"? Esta ação removerá o arquivo da homologação de competições.`}
        confirmButtonText="Excluir Documento"
        theme={theme}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={shareData.title}
        url={shareData.url}
        description={shareData.description}
        theme={theme}
      />

      {/* Event Details & Bracket Modal */}
      <EventDetailsModal
        isOpen={isEventDetailsOpen}
        onClose={() => {
          setIsEventDetailsOpen(false);
          setSelectedEventForDetails(null);
        }}
        event={selectedEventForDetails}
        onRegister={handleRegisterEvent}
        theme={theme}
      />

      {/* Action Toast Feedback */}
      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />

    </div>
  );
};
