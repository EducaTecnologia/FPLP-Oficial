import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { AdminDashboardOverview } from './AdminDashboardOverview';
import { AdminHomeManagement } from './AdminHomeManagement';
import { AdminAthleteVisaoGeral } from './athletes/AdminAthleteVisaoGeral';
import { AdminAthletePerfilRankings } from './athletes/AdminAthletePerfilRankings';
import { AdminAthleteMedicoLaudos } from './athletes/AdminAthleteMedicoLaudos';
import { AdminAthleteCompeticoes } from './athletes/AdminAthleteCompeticoes';
import { AdminAthleteFinanceiro } from './athletes/AdminAthleteFinanceiro';
import { AdminAthleteSuporte } from './athletes/AdminAthleteSuporte';
import { AdminFederation } from './AdminFederation';
import { AdminModalities } from './AdminModalities';
import { AdminCompetitions } from './AdminCompetitions';
import { AdminNews } from './AdminNews';
import { AdminGallery } from './AdminGallery';
import { AdminContact } from './AdminContact';
import { AdminSocialMedia } from './AdminSocialMedia';
import { AdminSettings } from './AdminSettings';
import { AdminAffiliation } from './AdminAffiliation';
import { AdminPageContent } from './AdminPageContent';
import { Toast, ToastMessage } from '../../components/dashboard/Toast';

const VALID_TABS = new Set([
  'overview',
  'home-management',
  'portal-redes-sociais',
  'federacao',
  'modalidades',
  'competicoes',
  'noticias',
  'galeria',
  'contato',
  'filiacoes',
  'conteudo-paginas',
  'atleta-visao-geral',
  'atleta-perfil-rankings',
  'atleta-medico-laudos',
  'atleta-competicoes',
  'atleta-financeiro',
  'atleta-suporte',
  'atletas',
  'gestao-paratletas',
  'configuracoes',
]);

export const AdminPlatform: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTabState] = useState<string>(
    VALID_TABS.has(tabFromUrl) ? tabFromUrl : 'overview'
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const next = searchParams.get('tab') || 'overview';
    if (VALID_TABS.has(next) && next !== activeTab) {
      setActiveTabState(next);
    }
  }, [searchParams, activeTab]);

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    setSearchParams(tab === 'overview' ? {} : { tab }, { replace: true });
  };

  const showToast = (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => {
    setToast({
      id: Date.now().toString(),
      type,
      title,
      message
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <AdminDashboardOverview onNavigateTab={(tab) => setActiveTab(tab)} />;
      case 'home-management':
        return <AdminHomeManagement onShowToast={showToast} onNavigateTab={(tab) => setActiveTab(tab)} />;
      case 'portal-redes-sociais':
        return <AdminSocialMedia onShowToast={showToast} />;
      case 'federacao':
        return <AdminFederation onShowToast={showToast} />;
      case 'modalidades':
        return <AdminModalities onShowToast={showToast} />;
      case 'competicoes':
        return <AdminCompetitions onShowToast={showToast} />;
      case 'noticias':
        return <AdminNews onShowToast={showToast} />;
      case 'galeria':
        return <AdminGallery onShowToast={showToast} />;
      case 'contato':
        return <AdminContact onShowToast={showToast} />;
      case 'filiacoes':
        return <AdminAffiliation onShowToast={showToast} />;
      case 'conteudo-paginas':
        return <AdminPageContent onShowToast={showToast} />;
      
      case 'atleta-visao-geral':
        return <AdminAthleteVisaoGeral onNavigateTab={(tab) => setActiveTab(tab)} onShowToast={showToast} />;
      case 'atleta-perfil-rankings':
        return <AdminAthletePerfilRankings onShowToast={showToast} />;
      case 'atleta-medico-laudos':
        return <AdminAthleteMedicoLaudos onShowToast={showToast} />;
      case 'atleta-competicoes':
        return <AdminAthleteCompeticoes onShowToast={showToast} />;
      case 'atleta-financeiro':
        return <AdminAthleteFinanceiro onShowToast={showToast} />;
      case 'atleta-suporte':
        return <AdminAthleteSuporte onShowToast={showToast} />;
      
      case 'atletas':
        return <AdminAthletePerfilRankings onShowToast={showToast} />;
      case 'gestao-paratletas':
        return <AdminAthleteMedicoLaudos onShowToast={showToast} />;

      case 'configuracoes':
        return <AdminSettings onShowToast={showToast} />;
      default:
        return <AdminDashboardOverview onNavigateTab={(tab) => setActiveTab(tab)} />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}

      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />
    </AdminLayout>
  );
};
