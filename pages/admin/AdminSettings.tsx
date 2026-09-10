import React, { useState } from 'react';
import { useAdminData, AdminUser } from '../../context/AdminDataContext';
import { 
  Settings, Building2, DollarSign, Shield, Users, Database, 
  Save, Download, RotateCcw, Plus, Trash2, Edit2, CheckCircle2, 
  AlertTriangle, Key, Mail, Phone, MapPin, Globe, Clock, 
  FileSpreadsheet, ShieldAlert, Check
} from 'lucide-react';

interface AdminSettingsProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ onShowToast }) => {
  const { 
    platformSettings, 
    updatePlatformSettings, 
    adminUsers, 
    addAdminUser, 
    updateAdminUser, 
    deleteAdminUser, 
    auditLogs, 
    resetAllData,
    athletes,
    competitions 
  } = useAdminData();

  const [activeTab, setActiveTab] = useState<'geral' | 'financeiro' | 'medico' | 'usuarios' | 'backup'>('geral');

  // Form states for general settings
  const [formData, setFormData] = useState({ ...platformSettings });

  // User modal state
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState<AdminUser['role']>('technical_secretary');
  const [userRoleLabel, setUserRoleLabel] = useState('Secretário Técnico');

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    updatePlatformSettings(formData);
    onShowToast('success', 'Configurações Salvas', 'Os dados da Plataforma FPLP foram atualizados com sucesso.');
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o nome e o e-mail do usuário.');
      return;
    }

    let label = 'Secretário Técnico';
    if (userRole === 'super_admin') label = 'Administrador Geral';
    if (userRole === 'medical_examiner') label = 'Médico Perito / Classificador';
    if (userRole === 'ombudsman') label = 'Ouvidor & Compliance';

    addAdminUser({
      name: userName,
      email: userEmail,
      role: userRole,
      roleLabel: label,
      status: 'active',
      lastAccess: 'Nunca acessou'
    });

    onShowToast('success', 'Usuário Criado', `O usuário ${userName} foi adicionado à equipe administrativa.`);
    setUserModalOpen(false);
    setUserName('');
    setUserEmail('');
  };

  const handleExportJSON = () => {
    const dataToExport = {
      exportDate: new Date().toISOString(),
      platformSettings,
      athletesCount: athletes.length,
      athletes,
      competitions,
      auditLogs
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-fplp-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('success', 'Backup Exportado', 'O arquivo de backup JSON da plataforma foi baixado.');
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Nome', 'CPF', 'Registro', 'Cidade', 'Modalidade', 'Classe_Funcional', 'Status'];
    const rows = athletes.map(a => [
      a.id,
      `"${a.name}"`,
      a.cpf || '',
      a.federationCode || a.registrationNumber || '',
      `"${a.city || ''}"`,
      `"${a.modality || ''}"`,
      `"${a.functionalClassification || 'Convencional'}"`,
      a.affiliationStatus || a.status || 'Ativo'
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `atletas-fplp-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast('success', 'CSV Gerado', 'Relatório consolidado de atletas exportado em CSV.');
  };

  const handleConfirmReset = () => {
    if (confirm('ATENÇÃO: Deseja restaurar todos os dados da FPLP para o padrão inicial de demonstração? Isso irá resetar alterações locais.')) {
      resetAllData();
      setFormData(platformSettings);
      onShowToast('info', 'Dados Restaurados', 'O banco de dados local foi resetado com os dados oficiais de demonstração.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
              Sistema & Parâmetros
            </span>
            <span className="text-xs text-slate-400">• Plataforma Administrativa FPLP</span>
          </div>
          <h1 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight flex items-center gap-2.5">
            <Settings className="text-fplp-red" size={26} />
            Módulo de Configurações da Plataforma
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Gerencie os dados institucionais da Federação, regras financeiras de anuidades e PIX, parâmetros de validação médica de paratletas, usuários administrativos e rotinas de backup.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-2"
          >
            <Download size={15} />
            <span>Exportar Backup</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-slate-950 border border-slate-800 p-1.5 rounded-2xl flex flex-wrap gap-1 shadow-lg">
        <button
          onClick={() => setActiveTab('geral')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'geral'
              ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Building2 size={16} />
          <span>1. Institucional & Sede</span>
        </button>

        <button
          onClick={() => setActiveTab('financeiro')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'financeiro'
              ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <DollarSign size={16} />
          <span>2. Temporada & Anuidades (PIX)</span>
        </button>

        <button
          onClick={() => setActiveTab('medico')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'medico'
              ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Shield size={16} />
          <span>3. Diretrizes Médicas</span>
        </button>

        <button
          onClick={() => setActiveTab('usuarios')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'usuarios'
              ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Users size={16} />
          <span>4. Usuários & Acessos</span>
        </button>

        <button
          onClick={() => setActiveTab('backup')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'backup'
              ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Database size={16} />
          <span>5. Backup & Auditoria</span>
        </button>
      </div>

      {/* TAB 1: INSTITUCIONAL & SEDE */}
      {activeTab === 'geral' && (
        <form onSubmit={handleSaveGeneral} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                Dados Institucionais da FPLP
              </h2>
              <p className="text-xs text-slate-400">
                Informações legais exibidas no rodapé, certidões e comprovantes oficiais.
              </p>
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-1.5"
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Nome Fantasia da Federação
              </label>
              <input
                type="text"
                value={formData.federationName}
                onChange={(e) => setFormData({ ...formData, federationName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Razão Social Completa
              </label>
              <input
                type="text"
                value={formData.legalName}
                onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                CNPJ
              </label>
              <input
                type="text"
                value={formData.cnpj}
                onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Presidente da Federação
              </label>
              <input
                type="text"
                value={formData.presidentName}
                onChange={(e) => setFormData({ ...formData, presidentName: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                E-mail Institucional (Geral)
              </label>
              <input
                type="email"
                value={formData.officialEmail}
                onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                E-mail para Filiação & Atletas
              </label>
              <input
                type="email"
                value={formData.affiliationEmail}
                onChange={(e) => setFormData({ ...formData, affiliationEmail: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Telefone Fixo da Sede
              </label>
              <input
                type="text"
                value={formData.officialPhone}
                onChange={(e) => setFormData({ ...formData, officialPhone: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                WhatsApp da Secretaria
              </label>
              <input
                type="text"
                value={formData.officialWhatsapp}
                onChange={(e) => setFormData({ ...formData, officialWhatsapp: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Endereço da Sede em Belém / PA
              </label>
              <input
                type="text"
                value={formData.headquartersAddress}
                onChange={(e) => setFormData({ ...formData, headquartersAddress: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red"
                required
              />
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: TEMPORADA & ANUIDADES (PIX) */}
      {activeTab === 'financeiro' && (
        <form onSubmit={handleSaveGeneral} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                Temporada Esportiva & Cobrança PIX
              </h2>
              <p className="text-xs text-slate-400">
                Configure os valores oficiais de filiação, anuidade convencional e benefício de 50% para paratletas.
              </p>
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-1.5"
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Ano da Temporada Vigente
              </label>
              <input
                type="number"
                value={formData.currentSeasonYear}
                onChange={(e) => setFormData({ ...formData, currentSeasonYear: Number(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Anuidade Convencional (R$)
              </label>
              <input
                type="number"
                value={formData.standardAnnualFee}
                onChange={(e) => setFormData({ ...formData, standardAnnualFee: Number(e.target.value) })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-fplp-red font-mono"
                required
              />
              <p className="text-[10px] text-slate-500 mt-1">Valor padrão para atletas de modalidades convencionais.</p>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-blue-400 mb-1.5">
                Anuidade Paratleta (50% Isenção Legal)
              </label>
              <input
                type="number"
                value={formData.paraAthleteAnnualFee}
                onChange={(e) => setFormData({ ...formData, paraAthleteAnnualFee: Number(e.target.value) })}
                className="w-full bg-slate-900 border border-blue-600/50 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-mono"
                required
              />
              <p className="text-[10px] text-blue-400/80 mt-1">Desconto garantido para incentivo ao paradesporto.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
              <DollarSign size={16} className="text-emerald-400" />
              Parâmetros da Chave PIX Oficial
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Chave PIX
                </label>
                <input
                  type="text"
                  value={formData.pixKey}
                  onChange={(e) => setFormData({ ...formData, pixKey: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Tipo da Chave
                </label>
                <input
                  type="text"
                  value={formData.pixKeyType}
                  onChange={(e) => setFormData({ ...formData, pixKeyType: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Favorecido / Razão Social
                </label>
                <input
                  type="text"
                  value={formData.pixReceiver}
                  onChange={(e) => setFormData({ ...formData, pixReceiver: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Instituição Bancária
                </label>
                <input
                  type="text"
                  value={formData.pixBank}
                  onChange={(e) => setFormData({ ...formData, pixBank: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  required
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: DIRETRIZES MÉDICAS */}
      {activeTab === 'medico' && (
        <form onSubmit={handleSaveGeneral} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                Diretrizes Médicas & Validação de Laudos
              </h2>
              <p className="text-xs text-slate-400">
                Regras para homologação de laudos médicos, oftalmológicos e de classificação funcional.
              </p>
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-1.5"
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Validade dos Laudos Médicos (Meses)
                </label>
                <input
                  type="number"
                  value={formData.medicalReportValidityMonths}
                  onChange={(e) => setFormData({ ...formData, medicalReportValidityMonths: Number(e.target.value) })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                  required
                />
                <p className="text-[10px] text-slate-500 mt-1">Padrão nacional recomendado pelo CPB: 12 meses.</p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  E-mails de Alerta da Junta Médica
                </label>
                <input
                  type="text"
                  value={formData.notificationAlertEmails}
                  onChange={(e) => setFormData({ ...formData, notificationAlertEmails: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
                <p className="text-[10px] text-slate-500 mt-1">Recebem avisos de novos laudos submetidos para aprovação.</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div>
                  <span className="text-xs font-bold text-white block">Exigência Obrigatória de CRM Ativo</span>
                  <span className="text-[11px] text-slate-400">Impede homologação de laudos sem número de CRM e assinatura válida.</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.requireCrmValidation}
                  onChange={(e) => setFormData({ ...formData, requireCrmValidation: e.target.checked })}
                  className="w-4 h-4 rounded text-fplp-red bg-slate-800 border-slate-700"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-900 rounded-xl border border-slate-800">
                <div>
                  <span className="text-xs font-bold text-white block">Aprovação Automática de Filiação</span>
                  <span className="text-[11px] text-slate-400">Se desmarcado, cada filiação requer validação manual pela secretaria.</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.autoApproveAffiliations}
                  onChange={(e) => setFormData({ ...formData, autoApproveAffiliations: e.target.checked })}
                  className="w-4 h-4 rounded text-fplp-red bg-slate-800 border-slate-700"
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 4: USUÁRIOS & ACESSOS */}
      {activeTab === 'usuarios' && (
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
            <div>
              <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                Usuários & Equipe Administrativa
              </h2>
              <p className="text-xs text-slate-400">
                Controle de permissões para gestão do Portal, laudos médicos e secretarias técnicas.
              </p>
            </div>
            <button
              onClick={() => setUserModalOpen(true)}
              className="px-4 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-1.5"
            >
              <Plus size={15} />
              <span>Adicionar Administrador</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Nome do Usuário</th>
                  <th className="px-4 py-3">E-mail Corporativo</th>
                  <th className="px-4 py-3">Função / Perfil</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Último Acesso</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {adminUsers.map(u => (
                  <tr key={u.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-white">{u.name}</td>
                    <td className="px-4 py-3.5 font-mono text-slate-400">{u.email}</td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                        {u.roleLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-emerald-400 text-[11px] font-bold">● Ativo</span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-400 text-[11px]">{u.lastAccess}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={() => {
                          if (confirm(`Deseja remover o acesso de ${u.name}?`)) {
                            deleteAdminUser(u.id);
                            onShowToast('info', 'Usuário Removido', `O usuário ${u.name} foi removido.`);
                          }
                        }}
                        className="p-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 rounded-lg"
                        title="Remover Acesso"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: BACKUP & AUDITORIA */}
      {activeTab === 'backup' && (
        <div className="space-y-6">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
              Exportação de Dados & Respaldo Operacional
            </h2>
            <p className="text-xs text-slate-400">
              Gere cópias de segurança em formatos interoperáveis (JSON e CSV) para relatórios oficiais da SEEL e prestação de contas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <button
                onClick={handleExportJSON}
                className="p-4 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-left transition-colors flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                  <Database size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Backup Geral (JSON)</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Todos os módulos e cadastros</p>
                </div>
              </button>

              <button
                onClick={handleExportCSV}
                className="p-4 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-left transition-colors flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  <FileSpreadsheet size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Exportar Atletas (CSV)</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Planilha compatível com Excel</p>
                </div>
              </button>

              <button
                onClick={handleConfirmReset}
                className="p-4 bg-slate-900 hover:bg-rose-950/40 border border-slate-800 hover:border-rose-900/50 rounded-xl text-left transition-colors flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center font-bold">
                  <RotateCcw size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-rose-400">Restaurar Padrão</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Reset de dados de demonstração</p>
                </div>
              </button>
            </div>
          </div>

          {/* Audit Logs Table */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <div>
                <h3 className="font-oswald font-bold text-base uppercase text-white tracking-wide flex items-center gap-2">
                  <ShieldAlert size={18} className="text-amber-400" />
                  Log de Auditoria e Rastreabilidade
                </h3>
                <p className="text-xs text-slate-400">
                  Registro cronológico de todas as modificações realizadas na plataforma administrativa.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900/80 text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Data & Hora</th>
                    <th className="px-4 py-3">Usuário</th>
                    <th className="px-4 py-3">Ação</th>
                    <th className="px-4 py-3">Categoria</th>
                    <th className="px-4 py-3">Detalhes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {auditLogs.map(log => (
                    <tr key={log.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-400">{log.timestamp}</td>
                      <td className="px-4 py-3 font-bold text-white">{log.user}</td>
                      <td className="px-4 py-3 text-slate-200">{log.action}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          log.category === 'portal' ? 'bg-blue-500/15 text-blue-400' :
                          log.category === 'athlete' ? 'bg-emerald-500/15 text-emerald-400' :
                          'bg-amber-500/15 text-amber-400'
                        }`}>
                          {log.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-[11px] max-w-md truncate">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal Add Admin User */}
      {userModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="font-oswald font-bold text-lg uppercase text-white">Adicionar Administrador</h3>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ex: Prof. Carlos Eduardo"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">E-mail Institucional</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="usuario@fplp.com.br"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Perfil de Acesso</label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="technical_secretary">Secretário Técnico (Competições & Filiação)</option>
                  <option value="medical_examiner">Médica Perita / Classificadora (Laudos & Paradesporto)</option>
                  <option value="ombudsman">Ouvidor & Compliance</option>
                  <option value="super_admin">Administrador Geral (Acesso Total)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setUserModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-lg"
                >
                  Cadastrar Usuário
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
