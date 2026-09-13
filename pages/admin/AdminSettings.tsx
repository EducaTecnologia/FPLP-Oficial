import React, { useState } from 'react';
import { useAdminData, AdminUser } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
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
    competitions,
    theme
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  const [activeTab, setActiveTab] = useState<'geral' | 'financeiro' | 'medico' | 'usuarios' | 'backup'>('geral');

  // Form states for general settings
  const [formData, setFormData] = useState({ ...platformSettings });

  // User modal state
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState<AdminUser['role']>('technical_secretary');
  const [userRoleLabel, setUserRoleLabel] = useState('Secretário Técnico');

  const handleSaveGeneral = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updatePlatformSettings(formData);
      onShowToast('success', 'Configurações Salvas', 'Os dados da Plataforma FPLP foram atualizados com sucesso.');
    } catch (err: any) {
      onShowToast('error', 'Falha ao salvar', err?.message || 'Não foi possível salvar as configurações.');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o nome e o e-mail do usuário.');
      return;
    }

    let label = 'Secretário Técnico';
    if (userRole === 'super_admin') label = 'Administrador Geral';
    if (userRole === 'medical_examiner') label = 'Médico Perito / Classificador';
    if (userRole === 'ombudsman') label = 'Ouvidor & Compliance';

    try {
      const result = await addAdminUser({
        name: userName,
        email: userEmail,
        role: userRole,
        roleLabel: label,
        status: 'active',
        lastAccess: 'Nunca acessou'
      });
      onShowToast(
        'success',
        result.invited ? 'Convite Enviado' : 'Acesso Concedido',
        result.message || `Papel administrativo atribuído a ${userEmail}.`
      );
      setUserModalOpen(false);
      setUserName('');
      setUserEmail('');
    } catch (err: any) {
      onShowToast('error', 'Falha no convite', err?.message || 'Não foi possível convidar o administrador.');
    }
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
      <div className={`p-6 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-colors ${
        themeConfig.isContrast
          ? 'bg-black border-2 border-yellow-400 text-yellow-300'
          : themeConfig.isDark
          ? 'bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border-slate-800 text-white'
          : 'bg-white border-slate-200 text-slate-900 shadow-xs'
      }`}>
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
              themeConfig.isContrast
                ? 'bg-yellow-400 text-black border border-yellow-400 font-black'
                : themeConfig.isDark
                ? 'bg-slate-800 text-slate-300 border border-slate-700'
                : 'bg-slate-100 text-slate-700 border border-slate-200'
            }`}>
              Sistema & Parâmetros
            </span>
            <span className={`text-xs ${themeConfig.textMuted}`}>• Plataforma Administrativa FPLP</span>
          </div>
          <h1 className={`text-2xl font-oswald font-bold uppercase tracking-tight flex items-center gap-2.5 ${themeConfig.textPrimary}`}>
            <Settings className="text-fplp-red" size={26} />
            Módulo de Configurações da Plataforma
          </h1>
          <p className={`text-sm mt-1 max-w-2xl ${themeConfig.textMuted}`}>
            Gerencie os dados institucionais da Federação, regras financeiras de anuidades e PIX, parâmetros de validação médica de paratletas, usuários administrativos e rotinas de backup.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleExportJSON}
            className={`px-4 py-2.5 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
              themeConfig.isContrast
                ? 'bg-yellow-400 text-black border-2 border-white hover:bg-yellow-300'
                : themeConfig.isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200'
            }`}
          >
            <Download size={15} />
            <span>Exportar Backup</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className={`p-1.5 rounded-2xl flex flex-wrap gap-1 shadow-sm border transition-colors ${
        themeConfig.isContrast
          ? 'bg-black border-2 border-yellow-400'
          : themeConfig.isDark
          ? 'bg-slate-950 border-slate-800'
          : 'bg-white border-slate-200 shadow-xs'
      }`}>
        <button
          onClick={() => setActiveTab('geral')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'geral'
              ? themeConfig.isContrast
                ? 'bg-yellow-400 text-black font-extrabold border-2 border-white'
                : 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : themeConfig.isContrast
              ? 'text-yellow-300 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-900'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Building2 size={16} />
          <span>1. Institucional & Sede</span>
        </button>

        <button
          onClick={() => setActiveTab('financeiro')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'financeiro'
              ? themeConfig.isContrast
                ? 'bg-yellow-400 text-black font-extrabold border-2 border-white'
                : 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : themeConfig.isContrast
              ? 'text-yellow-300 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-900'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <DollarSign size={16} />
          <span>2. Temporada & Anuidades (PIX)</span>
        </button>

        <button
          onClick={() => setActiveTab('medico')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'medico'
              ? themeConfig.isContrast
                ? 'bg-yellow-400 text-black font-extrabold border-2 border-white'
                : 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : themeConfig.isContrast
              ? 'text-yellow-300 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-900'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Shield size={16} />
          <span>3. Diretrizes Médicas</span>
        </button>

        <button
          onClick={() => setActiveTab('usuarios')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'usuarios'
              ? themeConfig.isContrast
                ? 'bg-yellow-400 text-black font-extrabold border-2 border-white'
                : 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : themeConfig.isContrast
              ? 'text-yellow-300 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-900'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users size={16} />
          <span>4. Usuários & Acessos</span>
        </button>

        <button
          onClick={() => setActiveTab('backup')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'backup'
              ? themeConfig.isContrast
                ? 'bg-yellow-400 text-black font-extrabold border-2 border-white'
                : 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
              : themeConfig.isContrast
              ? 'text-yellow-300 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'text-slate-400 hover:text-white hover:bg-slate-900'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Database size={16} />
          <span>5. Backup & Auditoria</span>
        </button>
      </div>

      {/* TAB 1: INSTITUCIONAL & SEDE */}
      {activeTab === 'geral' && (
        <form onSubmit={handleSaveGeneral} className={`rounded-2xl p-6 shadow-sm space-y-6 border transition-colors ${themeConfig.cardBg}`}>
          <div className={`border-b ${themeConfig.border} pb-4 flex items-center justify-between`}>
            <div>
              <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                Dados Institucionais da FPLP
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Informações legais exibidas no rodapé, certidões e comprovantes oficiais.
              </p>
            </div>
            <button
              type="submit"
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Nome Fantasia da Federação
              </label>
              <input
                type="text"
                value={formData.federationName}
                onChange={(e) => setFormData({ ...formData, federationName: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Razão Social Completa
              </label>
              <input
                type="text"
                value={formData.legalName}
                onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                CNPJ
              </label>
              <input
                type="text"
                value={formData.cnpj}
                onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Presidente da Federação
              </label>
              <input
                type="text"
                value={formData.presidentName}
                onChange={(e) => setFormData({ ...formData, presidentName: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                E-mail Institucional (Geral)
              </label>
              <input
                type="email"
                value={formData.officialEmail}
                onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                E-mail para Filiação & Atletas
              </label>
              <input
                type="email"
                value={formData.affiliationEmail}
                onChange={(e) => setFormData({ ...formData, affiliationEmail: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Telefone Fixo da Sede
              </label>
              <input
                type="text"
                value={formData.officialPhone}
                onChange={(e) => setFormData({ ...formData, officialPhone: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                WhatsApp da Secretaria
              </label>
              <input
                type="text"
                value={formData.officialWhatsapp}
                onChange={(e) => setFormData({ ...formData, officialWhatsapp: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Endereço da Sede em Belém / PA
              </label>
              <input
                type="text"
                value={formData.headquartersAddress}
                onChange={(e) => setFormData({ ...formData, headquartersAddress: e.target.value })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: TEMPORADA & ANUIDADES (PIX) */}
      {activeTab === 'financeiro' && (
        <form onSubmit={handleSaveGeneral} className={`rounded-2xl p-6 shadow-sm space-y-6 border transition-colors ${themeConfig.cardBg}`}>
          <div className={`border-b ${themeConfig.border} pb-4 flex items-center justify-between`}>
            <div>
              <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                Temporada Esportiva & Cobrança PIX
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Configure os valores oficiais de filiação, anuidade convencional e benefício de 50% para paratletas.
              </p>
            </div>
            <button
              type="submit"
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Ano da Temporada Vigente
              </label>
              <input
                type="number"
                value={formData.currentSeasonYear}
                onChange={(e) => setFormData({ ...formData, currentSeasonYear: Number(e.target.value) })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                required
              />
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Anuidade Convencional (R$)
              </label>
              <input
                type="number"
                value={formData.standardAnnualFee}
                onChange={(e) => setFormData({ ...formData, standardAnnualFee: Number(e.target.value) })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                required
              />
              <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>Valor padrão para atletas de modalidades convencionais.</p>
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.isContrast ? 'text-yellow-300' : 'text-blue-500 font-bold'}`}>
                Anuidade Paratleta (50% Isenção Legal)
              </label>
              <input
                type="number"
                value={formData.paraAthleteAnnualFee}
                onChange={(e) => setFormData({ ...formData, paraAthleteAnnualFee: Number(e.target.value) })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                required
              />
              <p className={`text-[10px] mt-1 ${themeConfig.isContrast ? 'text-yellow-400' : 'text-blue-500/80'}`}>Desconto garantido para incentivo ao paradesporto.</p>
            </div>

            <div>
              <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                Anuidade Entidade / Clube (R$)
              </label>
              <input
                type="number"
                value={formData.entityAnnualFee ?? 450}
                onChange={(e) => setFormData({ ...formData, entityAnnualFee: Number(e.target.value) })}
                className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                required
              />
              <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>Valor anual para clubes, academias e associações.</p>
            </div>
          </div>

          <div className={`pt-4 border-t ${themeConfig.border}`}>
            <h3 className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2 ${themeConfig.textPrimary}`}>
              <DollarSign size={16} className="text-emerald-500" />
              Parâmetros da Chave PIX Oficial
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Chave PIX
                </label>
                <input
                  type="text"
                  value={formData.pixKey}
                  onChange={(e) => setFormData({ ...formData, pixKey: e.target.value })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Tipo da Chave
                </label>
                <input
                  type="text"
                  value={formData.pixKeyType}
                  onChange={(e) => setFormData({ ...formData, pixKeyType: e.target.value })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Favorecido / Razão Social
                </label>
                <input
                  type="text"
                  value={formData.pixReceiver}
                  onChange={(e) => setFormData({ ...formData, pixReceiver: e.target.value })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Instituição Bancária
                </label>
                <input
                  type="text"
                  value={formData.pixBank}
                  onChange={(e) => setFormData({ ...formData, pixBank: e.target.value })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                  required
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 3: DIRETRIZES MÉDICAS */}
      {activeTab === 'medico' && (
        <form onSubmit={handleSaveGeneral} className={`rounded-2xl p-6 shadow-sm space-y-6 border transition-colors ${themeConfig.cardBg}`}>
          <div className={`border-b ${themeConfig.border} pb-4 flex items-center justify-between`}>
            <div>
              <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                Diretrizes Médicas & Validação de Laudos
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Regras para homologação de laudos médicos, oftalmológicos e de classificação funcional.
              </p>
            </div>
            <button
              type="submit"
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
            >
              <Save size={15} />
              <span>Salvar Alterações</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Validade dos Laudos Médicos (Meses)
                </label>
                <input
                  type="number"
                  value={formData.medicalReportValidityMonths}
                  onChange={(e) => setFormData({ ...formData, medicalReportValidityMonths: Number(e.target.value) })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs font-mono transition-colors ${themeConfig.inputBg}`}
                  required
                />
                <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>Padrão nacional recomendado pelo CPB: 12 meses.</p>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  E-mails de Alerta da Junta Médica
                </label>
                <input
                  type="text"
                  value={formData.notificationAlertEmails}
                  onChange={(e) => setFormData({ ...formData, notificationAlertEmails: e.target.value })}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-xs transition-colors ${themeConfig.inputBg}`}
                />
                <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>Recebem avisos de novos laudos submetidos para aprovação.</p>
              </div>
            </div>

            <div className={`pt-2 border-t ${themeConfig.border} space-y-3`}>
              <div className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${themeConfig.cardSubtleBg} ${themeConfig.border}`}>
                <div>
                  <span className={`text-xs font-bold block ${themeConfig.textPrimary}`}>Exigência Obrigatória de CRM Ativo</span>
                  <span className={`text-[11px] ${themeConfig.textMuted}`}>Impede homologação de laudos sem número de CRM e assinatura válida.</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.requireCrmValidation}
                  onChange={(e) => setFormData({ ...formData, requireCrmValidation: e.target.checked })}
                  className="w-4 h-4 rounded text-fplp-red border-slate-400"
                />
              </div>

              <div className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${themeConfig.cardSubtleBg} ${themeConfig.border}`}>
                <div>
                  <span className={`text-xs font-bold block ${themeConfig.textPrimary}`}>Aprovação Automática de Filiação</span>
                  <span className={`text-[11px] ${themeConfig.textMuted}`}>Se desmarcado, cada filiação requer validação manual pela secretaria.</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.autoApproveAffiliations}
                  onChange={(e) => setFormData({ ...formData, autoApproveAffiliations: e.target.checked })}
                  className="w-4 h-4 rounded text-fplp-red border-slate-400"
                />
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 4: USUÁRIOS & ACESSOS */}
      {activeTab === 'usuarios' && (
        <div className={`rounded-2xl p-6 shadow-sm space-y-6 border transition-colors ${themeConfig.cardBg}`}>
          <div className={`border-b ${themeConfig.border} pb-4 flex items-center justify-between`}>
            <div>
              <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                Usuários & Equipe Administrativa
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Convide por e-mail (Supabase Auth). Se a conta já existir, apenas o papel administrativo é concedido.
              </p>
            </div>
            <button
              onClick={() => setUserModalOpen(true)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
            >
              <Plus size={15} />
              <span>Convidar Administrador</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className={`${themeConfig.tableHeader} text-[10px] uppercase font-bold tracking-wider border-b ${themeConfig.border}`}>
                <tr>
                  <th className="px-4 py-3">Nome do Usuário</th>
                  <th className="px-4 py-3">E-mail Corporativo</th>
                  <th className="px-4 py-3">Função / Perfil</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Último Acesso</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${themeConfig.border} font-medium`}>
                {adminUsers.map(u => (
                  <tr key={u.id} className={`${themeConfig.tableRow} ${themeConfig.tableRowHover} transition-colors`}>
                    <td className={`px-4 py-3.5 font-bold ${themeConfig.textPrimary}`}>{u.name}</td>
                    <td className={`px-4 py-3.5 font-mono ${themeConfig.textMuted}`}>{u.email}</td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${themeConfig.badgeNeutral}`}>
                        {u.roleLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[11px] font-bold ${u.status === 'active' ? 'text-emerald-500' : 'text-amber-500'}`}>
                        ● {u.status === 'active' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className={`px-4 py-3.5 text-[11px] ${themeConfig.textMuted}`}>{u.lastAccess}</td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        onClick={async () => {
                          if (confirm(`Deseja remover o acesso de ${u.name}?`)) {
                            try {
                              await deleteAdminUser(u.id);
                              onShowToast('info', 'Usuário Removido', `O acesso de ${u.name} foi revogado.`);
                            } catch (err: any) {
                              onShowToast('error', 'Erro', err?.message || 'Não foi possível remover o acesso.');
                            }
                          }
                        }}
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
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
          <div className={`rounded-2xl p-6 shadow-sm space-y-4 border transition-colors ${themeConfig.cardBg}`}>
            <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
              Exportação de Dados & Respaldo Operacional
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Gere cópias de segurança em formatos interoperáveis (JSON e CSV) para relatórios oficiais da SEEL e prestação de contas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <button
                onClick={handleExportJSON}
                className={`p-4 rounded-xl text-left transition-colors flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardSubtleBg} hover:opacity-90`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black border border-white' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  <Database size={20} />
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${themeConfig.textPrimary}`}>Backup Geral (JSON)</h4>
                  <p className={`text-[10px] mt-0.5 ${themeConfig.textMuted}`}>Todos os módulos e cadastros</p>
                </div>
              </button>

              <button
                onClick={handleExportCSV}
                className={`p-4 rounded-xl text-left transition-colors flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardSubtleBg} hover:opacity-90`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black border border-white' : 'bg-emerald-500/10 text-emerald-500'
                }`}>
                  <FileSpreadsheet size={20} />
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${themeConfig.textPrimary}`}>Exportar Atletas (CSV)</h4>
                  <p className={`text-[10px] mt-0.5 ${themeConfig.textMuted}`}>Planilha compatível com Excel</p>
                </div>
              </button>

              <button
                onClick={handleConfirmReset}
                className={`p-4 rounded-xl text-left transition-colors flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardSubtleBg} hover:opacity-90`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                  themeConfig.isContrast ? 'bg-red-500 text-white border border-white' : 'bg-rose-500/10 text-rose-500'
                }`}>
                  <RotateCcw size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-rose-500">Restaurar Padrão</h4>
                  <p className={`text-[10px] mt-0.5 ${themeConfig.textMuted}`}>Reset de dados de demonstração</p>
                </div>
              </button>
            </div>
          </div>

          {/* Audit Logs Table */}
          <div className={`rounded-2xl overflow-hidden shadow-sm border ${themeConfig.border} ${themeConfig.cardBg}`}>
            <div className={`p-4 sm:p-5 border-b ${themeConfig.border} flex items-center justify-between ${
              themeConfig.isContrast ? 'bg-black' : themeConfig.isDark ? 'bg-slate-900/50' : 'bg-slate-50'
            }`}>
              <div>
                <h3 className={`font-oswald font-bold text-base uppercase tracking-wide flex items-center gap-2 ${themeConfig.textPrimary}`}>
                  <ShieldAlert size={18} className="text-amber-500" />
                  Log de Auditoria e Rastreabilidade
                </h3>
                <p className={`text-xs ${themeConfig.textMuted}`}>
                  Registro cronológico de todas as modificações realizadas na plataforma administrativa.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`${themeConfig.tableHeader} text-[10px] uppercase font-bold tracking-wider border-b ${themeConfig.border}`}>
                  <tr>
                    <th className="px-4 py-3">Data & Hora</th>
                    <th className="px-4 py-3">Usuário</th>
                    <th className="px-4 py-3">Ação</th>
                    <th className="px-4 py-3">Categoria</th>
                    <th className="px-4 py-3">Detalhes</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${themeConfig.border} font-medium`}>
                  {auditLogs.map(log => (
                    <tr key={log.id} className={`${themeConfig.tableRow} ${themeConfig.tableRowHover} transition-colors`}>
                      <td className={`px-4 py-3 font-mono text-[11px] ${themeConfig.textMuted}`}>{log.timestamp}</td>
                      <td className={`px-4 py-3 font-bold ${themeConfig.textPrimary}`}>{log.user}</td>
                      <td className={`px-4 py-3 ${themeConfig.textPrimary}`}>{log.action}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          log.category === 'portal' ? 'bg-blue-500/15 text-blue-500' :
                          log.category === 'athlete' ? 'bg-emerald-500/15 text-emerald-500' :
                          'bg-amber-500/15 text-amber-500'
                        }`}>
                          {log.category}
                        </span>
                      </td>
                      <td className={`px-4 py-3 text-[11px] max-w-md truncate ${themeConfig.textMuted}`}>{log.details}</td>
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
          <div className={`rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl border ${themeConfig.modalBg}`}>
            <h3 className={`font-oswald font-bold text-lg uppercase ${themeConfig.textPrimary}`}>Convidar Administrador</h3>
            <p className={`text-[11px] ${themeConfig.textMuted}`}>
              Um e-mail de convite será enviado para definir a senha. Contas existentes recebem o papel imediatamente.
            </p>
            <form onSubmit={handleCreateUser} className="space-y-3">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Nome Completo</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ex: Prof. Carlos Eduardo"
                  required
                  className={`w-full rounded-xl px-3 py-2 text-xs transition-colors ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>E-mail Institucional</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="usuario@fplp.com.br"
                  required
                  className={`w-full rounded-xl px-3 py-2 text-xs transition-colors ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Perfil de Acesso</label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as any)}
                  className={`w-full rounded-xl px-3 py-2 text-xs transition-colors ${themeConfig.selectBg}`}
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
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 text-xs font-bold rounded-xl shadow-lg transition-all ${themeConfig.btnPrimary}`}
                >
                  Enviar Convite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
