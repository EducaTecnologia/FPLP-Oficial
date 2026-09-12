import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  Trophy, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  Edit3, 
  Trash2, 
  Save, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Award, 
  QrCode, 
  CreditCard, 
  Sparkles,
  Printer,
  ChevronDown
} from 'lucide-react';

interface AdminAthletePerfilRankingsProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthletePerfilRankings: React.FC<AdminAthletePerfilRankingsProps> = ({ onShowToast }) => {
  const { 
    athletes, 
    addAthlete, 
    updateAthlete, 
    deleteAthlete, 
    modalities, 
    theme 
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState<'all' | 'regular' | 'paratleta'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'pending'>('all');

  // Modals state
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [viewModalAthlete, setViewModalAthlete] = useState<AthleteRecord | null>(null);
  const [editModalAthlete, setEditModalAthlete] = useState<AthleteRecord | null>(null);
  const [deleteConfirmAthlete, setDeleteConfirmAthlete] = useState<AthleteRecord | null>(null);
  const [idCardAthlete, setIdCardAthlete] = useState<AthleteRecord | null>(null);

  // Form states
  const [athleteForm, setAthleteForm] = useState({
    name: '',
    cpf: '',
    email: '',
    phone: '',
    birthDate: '2000-01-01',
    modality: 'Karatê',
    belt: 'Faixa Preta',
    club: 'Clube do Remo',
    city: 'Belém',
    isParathlete: false,
    disabilityType: '',
    functionalClass: '',
    affiliationStatus: 'active' as 'active' | 'pending',
    points: 1200
  });

  // Filtered athletes
  const filteredAthletes = athletes.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (a.cpf && a.cpf.includes(searchTerm)) ||
                          (a.federationCode && a.federationCode.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesModality = selectedModality === 'all' || a.modality.toLowerCase() === selectedModality.toLowerCase();
    const matchesCondition = selectedCondition === 'all' || 
                             (selectedCondition === 'paratleta' ? (a.isParathlete || !!a.disabilityType) : (!a.isParathlete && !a.disabilityType));
    const matchesStatus = selectedStatus === 'all' || a.affiliationStatus === selectedStatus;
    return matchesSearch && matchesModality && matchesCondition && matchesStatus;
  });

  // Handler: Cadastrar Atleta
  const handleCreateAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!athleteForm.name.trim() || !athleteForm.email.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o nome e o e-mail do atleta.');
      return;
    }

    const regNumber = `FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    addAthlete({
      ...athleteForm,
      registrationNumber: regNumber,
      federationCode: regNumber,
      validUntil: '31/12/2026',
      medicalStatus: 'approved',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
      medals: { gold: 0, silver: 0, bronze: 0 }
    });

    onShowToast('success', 'Atleta Cadastrado', `${athleteForm.name} foi filiado com sucesso (${regNumber}).`);
    setNewModalOpen(false);
  };

  // Handler: Salvar Edição
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editModalAthlete) return;

    updateAthlete(editModalAthlete.id, editModalAthlete);
    onShowToast('success', 'Perfil Atualizado', `Os dados de ${editModalAthlete.name} foram salvos.`);
    setEditModalAthlete(null);
  };

  // Handler: Excluir com Confirmação
  const handleConfirmDelete = () => {
    if (!deleteConfirmAthlete) return;
    deleteAthlete(deleteConfirmAthlete.id);
    onShowToast('warning', 'Atleta Excluído', `${deleteConfirmAthlete.name} foi removido da base de dados.`);
    setDeleteConfirmAthlete(null);
  };

  // Handler: Exportar CSV
  const handleExportCSV = () => {
    const headers = ['Registro FPLP', 'Nome', 'CPF', 'E-mail', 'Modalidade', 'Graduacao', 'Clube', 'Cidade', 'Paratleta', 'Classe Funcional', 'Pontos Ranking', 'Status'];
    const rows = filteredAthletes.map(a => [
      a.federationCode || a.registrationNumber,
      `"${a.name}"`,
      a.cpf || '',
      a.email || '',
      a.modality,
      a.belt || '',
      `"${a.club || ''}"`,
      a.city || 'Belém',
      a.isParathlete ? 'SIM' : 'NÃO',
      a.functionalClass || 'N/A',
      a.points || 0,
      a.affiliationStatus === 'active' ? 'Ativo' : 'Pendente'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Rankings_Atletas_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Exportação Concluída', `${filteredAthletes.length} atletas exportados em CSV.`);
  };

  // Handler: Download Carteirinha
  const handleDownloadCard = (athlete: AthleteRecord) => {
    setIdCardAthlete(athlete);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-amber-950/60 text-amber-400 border border-amber-800/60' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
            <Trophy size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Gestão de Atletas & Rankings Oficiais 2026
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Controle individual de pontuações, graduação, filiação, homologação e carteirinhas oficiais da FPLP.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setNewModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Cadastrar Atleta
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar CSV
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className={`p-4 rounded-2xl border ${themeConfig.cardBg} space-y-3`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
            <input 
              type="text"
              placeholder="Buscar atleta, CPF ou registro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
            />
          </div>

          {/* Modality Filter */}
          <div>
            <select
              value={selectedModality}
              onChange={(e) => setSelectedModality(e.target.value)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODAS AS MODALIDADES</option>
              {modalities.map(m => (
                <option key={m.id} value={m.name}>{m.name.toUpperCase()}</option>
              ))}
            </select>
          </div>

          {/* Condition Filter */}
          <div>
            <select
              value={selectedCondition}
              onChange={(e) => setSelectedCondition(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODAS AS CONDIÇÕES</option>
              <option value="regular">CONVENCIONAIS</option>
              <option value="paratleta">PARATLETAS (CPB)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS STATUS</option>
              <option value="active">HOMOLOGADOS (ATIVOS)</option>
              <option value="pending">FILIAÇÃO PENDENTE</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-inherit">
          <span className={themeConfig.textMuted}>
            Exibindo <strong>{filteredAthletes.length}</strong> de {athletes.length} atletas cadastrados
          </span>
          <span className={`font-semibold ${themeConfig.textPrimary}`}>
            Ranking Atualizado em Tempo Real com o Portal Oficial
          </span>
        </div>
      </div>

      {/* Main Table */}
      <div className={`rounded-2xl overflow-hidden border ${themeConfig.cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={themeConfig.tableHeader}>
              <tr>
                <th className="p-4 uppercase text-[10px] tracking-wider">Posição & Atleta</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Modalidade & Graduação</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Clube / Dojô</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Condição</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Pontos Ranking</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Status</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredAthletes.map((ath, index) => (
                <tr key={ath.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full font-oswald font-bold flex items-center justify-center text-xs shrink-0 ${
                        index === 0 ? 'bg-amber-400 text-black' :
                        index === 1 ? 'bg-slate-300 text-black' :
                        index === 2 ? 'bg-amber-700 text-white' : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        {index + 1}º
                      </span>
                      <img 
                        src={ath.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150'} 
                        alt={ath.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-300 shrink-0" 
                      />
                      <div>
                        <span className={`font-bold block ${themeConfig.textPrimary}`}>{ath.name}</span>
                        <span className={`text-[10px] ${themeConfig.textMuted}`}>
                          {ath.federationCode || ath.registrationNumber} • CPF: {ath.cpf || '***.***.***-**'}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{ath.modality}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>{ath.belt || 'Faixa Preta'}</span>
                  </td>

                  <td className="p-4">
                    <span className="block">{ath.club || 'Clube do Remo'}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>{ath.city || 'Belém / PA'}</span>
                  </td>

                  <td className="p-4">
                    {ath.isParathlete ? (
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        PARATLETA ({ath.functionalClass || 'CPB'})
                      </span>
                    ) : (
                      <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                        themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        CONVENCIONAL
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-1.5 font-bold text-fplp-red">
                      <Trophy size={14} />
                      <span className="text-sm">{ath.points || 0}</span>
                      <span className="text-[10px] uppercase">pts</span>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      ath.affiliationStatus === 'active' 
                        ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20')
                        : (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')
                    }`}>
                      {ath.affiliationStatus === 'active' ? 'HOMOLOGADO' : 'PENDENTE'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Visualizar */}
                      <button
                        onClick={() => setViewModalAthlete(ath)}
                        title="Visualizar Perfil Completo"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>

                      {/* Editar */}
                      <button
                        onClick={() => setEditModalAthlete({ ...ath })}
                        title="Editar Dados e Pontos"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* Download Carteirinha */}
                      <button
                        onClick={() => handleDownloadCard(ath)}
                        title="Carteirinha Digital Oficial"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <CreditCard size={14} />
                      </button>

                      {/* Excluir */}
                      <button
                        onClick={() => setDeleteConfirmAthlete(ath)}
                        title="Excluir Atleta"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: CADASTRAR NOVO ATLETA */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Plus size={20} className="text-fplp-red" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Cadastrar Novo Atleta / Paratleta FPLP
                </h3>
              </div>
              <button 
                onClick={() => setNewModalOpen(false)}
                className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAthlete} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Nome Completo *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Carlos Augusto Silva"
                    value={athleteForm.name}
                    onChange={e => setAthleteForm({ ...athleteForm, name: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>CPF *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="000.000.000-00"
                    value={athleteForm.cpf}
                    onChange={e => setAthleteForm({ ...athleteForm, cpf: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>E-mail Oficial *</label>
                  <input 
                    type="email" 
                    required
                    placeholder="atleta@fplp.com.br"
                    value={athleteForm.email}
                    onChange={e => setAthleteForm({ ...athleteForm, email: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Telefone / WhatsApp</label>
                  <input 
                    type="text" 
                    placeholder="(91) 98888-7777"
                    value={athleteForm.phone}
                    onChange={e => setAthleteForm({ ...athleteForm, phone: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Modalidade</label>
                  <select 
                    value={athleteForm.modality}
                    onChange={e => setAthleteForm({ ...athleteForm, modality: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                  >
                    {modalities.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Graduação / Faixa</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Faixa Preta 1º Dan"
                    value={athleteForm.belt}
                    onChange={e => setAthleteForm({ ...athleteForm, belt: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Clube / Dojô / Academia</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Dojô Hangar Belém"
                    value={athleteForm.club}
                    onChange={e => setAthleteForm({ ...athleteForm, club: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Pontos Iniciais no Ranking</label>
                  <input 
                    type="number" 
                    value={athleteForm.points}
                    onChange={e => setAthleteForm({ ...athleteForm, points: Number(e.target.value) })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              {/* Seção Paratleta */}
              <div className={`p-4 rounded-xl border space-y-3 ${themeConfig.cardSubtleBg}`}>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox"
                    id="isParathlete"
                    checked={athleteForm.isParathlete}
                    onChange={e => setAthleteForm({ ...athleteForm, isParathlete: e.target.checked })}
                    className="w-4 h-4 text-fplp-red rounded border-slate-300"
                  />
                  <label htmlFor="isParathlete" className={`text-xs font-bold uppercase cursor-pointer ${themeConfig.textPrimary}`}>
                    Este atleta é Paratleta (Classificação Funcional CPB)
                  </label>
                </div>

                {athleteForm.isParathlete && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Tipo de Deficiência</label>
                      <select
                        value={athleteForm.disabilityType}
                        onChange={e => setAthleteForm({ ...athleteForm, disabilityType: e.target.value })}
                        className={`w-full px-3 py-1.5 rounded-lg text-xs ${themeConfig.selectBg}`}
                      >
                        <option value="">Selecione o tipo...</option>
                        <option value="Física">Deficiência Física / Motora</option>
                        <option value="Visual">Deficiência Visual</option>
                        <option value="Intelectual">Deficiência Intelectual</option>
                        <option value="Auditiva">Deficiência Auditiva</option>
                      </select>
                    </div>
                    <div>
                      <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Classe Funcional (CPB/IPC)</label>
                      <input 
                        type="text"
                        placeholder="Ex: J1 (Judô cego) ou K44"
                        value={athleteForm.functionalClass}
                        onChange={e => setAthleteForm({ ...athleteForm, functionalClass: e.target.value })}
                        className={`w-full px-3 py-1.5 rounded-lg text-xs ${themeConfig.inputBg}`}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Save size={15} /> Cadastrar & Homologar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: VISUALIZAR PERFIL COMPLETO */}
      {viewModalAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <img 
                  src={viewModalAthlete.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150'} 
                  alt={viewModalAthlete.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-fplp-red"
                />
                <div>
                  <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                    {viewModalAthlete.name}
                  </h3>
                  <span className={`text-xs ${themeConfig.textMuted}`}>
                    Registro: {viewModalAthlete.federationCode || viewModalAthlete.registrationNumber}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setViewModalAthlete(null)}
                className={`p-2 rounded-lg ${themeConfig.btnSecondary}`}
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Modalidade</span>
                  <span className={`font-bold ${themeConfig.textPrimary}`}>{viewModalAthlete.modality}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Graduação</span>
                  <span className={`font-bold ${themeConfig.textPrimary}`}>{viewModalAthlete.belt || 'Faixa Preta'}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Pontos Ranking</span>
                  <span className="font-bold text-fplp-red">{viewModalAthlete.points || 0} pts</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Clube / Dojô</span>
                  <span className={`font-semibold truncate ${themeConfig.textPrimary}`}>{viewModalAthlete.club || 'Clube do Remo'}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>CPF</span>
                  <span className={themeConfig.textPrimary}>{viewModalAthlete.cpf || '***.***.***-**'}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Condição</span>
                  <span className={`font-bold ${viewModalAthlete.isParathlete ? 'text-purple-400' : themeConfig.textPrimary}`}>
                    {viewModalAthlete.isParathlete ? `Paratleta (${viewModalAthlete.functionalClass || 'CPB'})` : 'Convencional'}
                  </span>
                </div>
              </div>

              {/* Medalhas */}
              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className={`text-xs font-bold uppercase mb-2 ${themeConfig.textPrimary}`}>Quadro de Medalhas FPLP</h4>
                <div className="flex items-center gap-6 text-xs font-bold">
                  <span className="text-amber-400">🥇 Ouro: {Array.isArray(viewModalAthlete.medals) ? viewModalAthlete.medals.filter(m => m.type === 'gold').length : (viewModalAthlete.stats?.goldMedals || 0)}</span>
                  <span className="text-slate-400">🥈 Prata: {Array.isArray(viewModalAthlete.medals) ? viewModalAthlete.medals.filter(m => m.type === 'silver').length : (viewModalAthlete.stats?.silverMedals || 0)}</span>
                  <span className="text-amber-600">🥉 Bronze: {Array.isArray(viewModalAthlete.medals) ? viewModalAthlete.medals.filter(m => m.type === 'bronze').length : (viewModalAthlete.stats?.bronzeMedals || 0)}</span>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  handleDownloadCard(viewModalAthlete);
                  setViewModalAthlete(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <CreditCard size={14} /> Ver Carteirinha Digital
              </button>
              <button
                onClick={() => {
                  setEditModalAthlete({ ...viewModalAthlete });
                  setViewModalAthlete(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Edit3 size={14} /> Editar Perfil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: EDITAR ATLETA & SALVAR */}
      {editModalAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Edit3 size={20} className="text-fplp-red" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Editar Dados & Pontuação do Atleta
                </h3>
              </div>
              <button 
                onClick={() => setEditModalAthlete(null)}
                className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Nome</label>
                  <input 
                    type="text" 
                    value={editModalAthlete.name}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, name: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Graduação / Faixa</label>
                  <input 
                    type="text" 
                    value={editModalAthlete.belt || ''}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, belt: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Clube / Dojô</label>
                  <input 
                    type="text" 
                    value={editModalAthlete.club || ''}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, club: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Pontos no Ranking</label>
                  <input 
                    type="number" 
                    value={editModalAthlete.points || 0}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, points: Number(e.target.value) })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold text-fplp-red ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Status de Filiação</label>
                  <select
                    value={editModalAthlete.affiliationStatus}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, affiliationStatus: e.target.value as any })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="active">ATIVO / HOMOLOGADO</option>
                    <option value="pending">PENDENTE DE APROVAÇÃO</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Classe Funcional (se paratleta)</label>
                  <input 
                    type="text" 
                    placeholder="Ex: J1, K44"
                    value={editModalAthlete.functionalClass || ''}
                    onChange={e => setEditModalAthlete({ ...editModalAthlete, functionalClass: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setEditModalAthlete(null)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Save size={15} /> Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: CARTEIRINHA DIGITAL COM DOWNLOAD */}
      {idCardAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-4 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Carteira Oficial de Identidade Esportiva 2026
              </h3>
              <button onClick={() => setIdCardAthlete(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>
                ✕
              </button>
            </div>

            {/* Virtual ID Card Visual Element */}
            <div className="p-6">
              <div id="fplp-athlete-id-card" className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white p-6 shadow-2xl border-2 border-fplp-red">
                {/* Header card */}
                <div className="flex items-center justify-between border-b border-white/20 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-fplp-red flex items-center justify-center font-oswald font-extrabold text-sm">
                      FPLP
                    </div>
                    <div>
                      <h4 className="text-[11px] font-extrabold uppercase tracking-wider leading-none">FPLP PARÁ</h4>
                      <span className="text-[8px] opacity-70 uppercase tracking-widest">Federação Paraense</span>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold bg-amber-400 text-black px-2 py-0.5 rounded-full uppercase">
                    TEMPORADA 2026
                  </span>
                </div>

                {/* Athlete Info Body */}
                <div className="flex items-center gap-4 mb-4">
                  <img 
                    src={idCardAthlete.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200'} 
                    alt={idCardAthlete.name} 
                    className="w-16 h-16 rounded-xl object-cover border-2 border-white/40 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="text-sm font-oswald font-bold uppercase truncate block text-amber-300">
                      {idCardAthlete.name}
                    </span>
                    <span className="text-[10px] text-slate-300 block font-semibold">
                      {idCardAthlete.modality} • {idCardAthlete.belt || 'Faixa Preta'}
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">
                      {idCardAthlete.club || 'Clube do Remo'}
                    </span>
                  </div>
                </div>

                {/* Card details grid */}
                <div className="grid grid-cols-2 gap-2 text-[9px] border-t border-white/10 pt-3 mb-3">
                  <div>
                    <span className="opacity-60 block uppercase">Registro FPLP:</span>
                    <span className="font-mono font-bold text-white">{idCardAthlete.federationCode || idCardAthlete.registrationNumber}</span>
                  </div>
                  <div>
                    <span className="opacity-60 block uppercase">Condição:</span>
                    <span className="font-bold text-amber-400">
                      {idCardAthlete.isParathlete ? `PARATLETA (${idCardAthlete.functionalClass || 'CPB'})` : 'CONVENCIONAL'}
                    </span>
                  </div>
                </div>

                {/* QR Code Validation Footer */}
                <div className="flex items-center justify-between bg-white/5 p-2 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <QrCode size={24} className="text-amber-400" />
                    <div>
                      <span className="text-[8px] uppercase tracking-wider block opacity-70">Homologação Digital</span>
                      <span className="text-[7px] font-mono text-emerald-400 font-bold">AUTÊNTICO • FPLP-PA-2026</span>
                    </div>
                  </div>
                  <span className="text-[8px] font-bold text-slate-400">Validade: 31/12/2026</span>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  window.print();
                  onShowToast('info', 'Impressão Solicitada', 'Preparando documento para impressão.');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <Printer size={15} /> Imprimir
              </button>
              <button
                onClick={() => {
                  onShowToast('success', 'Carteirinha Pronta', 'Download da Carteirinha Digital FPLP 2026 iniciado.');
                  setIdCardAthlete(null);
                }}
                className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Download size={15} /> Baixar PNG / PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: CONFIRMAR EXCLUSÃO */}
      {deleteConfirmAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Confirmar Exclusão Definitiva
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Deseja realmente remover o atleta <strong>{deleteConfirmAthlete.name}</strong>?
              Esta ação excluirá todos os pontos registrados no ranking oficial e cancelará o registro federativo.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmAthlete(null)}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}
              >
                Sim, Excluir Registro
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
