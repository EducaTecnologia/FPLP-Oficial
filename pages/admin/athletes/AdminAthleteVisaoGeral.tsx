import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  LayoutDashboard, 
  Users, 
  Trophy, 
  Stethoscope, 
  CalendarDays, 
  CreditCard, 
  Settings, 
  Plus, 
  Download, 
  Search, 
  Filter, 
  Eye, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Clock,
  Printer
} from 'lucide-react';

interface AdminAthleteVisaoGeralProps {
  onNavigateTab: (tab: string) => void;
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteVisaoGeral: React.FC<AdminAthleteVisaoGeralProps> = ({ 
  onNavigateTab, 
  onShowToast 
}) => {
  const { 
    athletes, 
    addAthlete, 
    updateAthlete, 
    deleteAthlete,
    competitions,
    theme 
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAthlete, setSelectedAthlete] = useState<AthleteRecord | null>(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [athleteToDelete, setAthleteToDelete] = useState<AthleteRecord | null>(null);

  // Quick stats calculations
  const totalAthletes = athletes.length;
  const parathletes = athletes.filter(a => a.isParathlete || a.disabilityType);
  const totalParathletes = parathletes.length;
  const activeAffiliations = athletes.filter(a => a.affiliationStatus === 'active').length;
  const pendingAffiliations = athletes.filter(a => a.affiliationStatus === 'pending').length;
  const pendingMedicalCount = athletes.filter(a => 
    a.medicalDocuments && a.medicalDocuments.some((d: any) => d.status === 'under_review' || d.status === 'pending')
  ).length;

  // Filtered recent list
  const filteredAthletes = athletes.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (a.cpf && a.cpf.includes(searchTerm)) ||
    (a.federationCode && a.federationCode.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleExportCSV = () => {
    const headers = ['ID', 'Nome', 'CPF', 'Modalidade', 'Graduacao', 'Clube', 'Paratleta', 'Classe Funcional', 'Pontos', 'Status'];
    const rows = athletes.map(a => [
      a.federationCode || a.registrationNumber,
      `"${a.name}"`,
      a.cpf || '',
      a.modality,
      a.belt || '',
      `"${a.club || ''}"`,
      a.isParathlete ? 'SIM' : 'NÃO',
      a.functionalClass || 'N/A',
      a.points || 0,
      a.affiliationStatus === 'active' ? 'Ativo' : 'Pendente'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Atletas_VisaoGeral_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Relatório Exportado', 'Lista de atletas exportada em formato CSV.');
  };

  const handleConfirmDelete = () => {
    if (!athleteToDelete) return;
    deleteAthlete(athleteToDelete.id);
    onShowToast('success', 'Atleta Excluído', `${athleteToDelete.name} foi removido com sucesso.`);
    setDeleteConfirmOpen(false);
    setAthleteToDelete(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-red-950/60 text-red-400 border border-red-800/60' : 'bg-red-50 text-fplp-red border border-red-100'}`}>
            <LayoutDashboard size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Gestão do Atleta & Paratleta • Visão Geral
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Painel central de controle de filiados, paratletas, classificação funcional e anuidades FPLP 2026.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigateTab('atleta-perfil-rankings')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Novo Cadastro
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar Base
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div 
          onClick={() => onNavigateTab('atleta-perfil-rankings')}
          className={`p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] ${themeConfig.cardBg}`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs uppercase font-bold tracking-wider ${themeConfig.textMuted}`}>Total de Atletas</span>
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
              <Users size={18} />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{totalAthletes}</span>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              {activeAffiliations} ativos
            </span>
          </div>
          <p className={`text-[11px] mt-2 flex items-center gap-1 ${themeConfig.textMuted}`}>
            <span>Ver ranking unificado</span> <ArrowUpRight size={13} />
          </p>
        </div>

        {/* Card 2: Paratletas */}
        <div 
          onClick={() => onNavigateTab('atleta-medico-laudos')}
          className={`p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] ${themeConfig.cardBg}`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs uppercase font-bold tracking-wider ${themeConfig.textMuted}`}>Paratletas Homologados</span>
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
              <ShieldCheck size={18} />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{totalParathletes}</span>
            <span className="text-xs font-bold text-purple-500 bg-purple-500/10 px-2 py-0.5 rounded-full">
              Comitê Paralímpico
            </span>
          </div>
          <p className={`text-[11px] mt-2 flex items-center gap-1 ${themeConfig.textMuted}`}>
            <span>Classificação Funcional</span> <ArrowUpRight size={13} />
          </p>
        </div>

        {/* Card 3: Laudos Médicos */}
        <div 
          onClick={() => onNavigateTab('atleta-medico-laudos')}
          className={`p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] ${themeConfig.cardBg}`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs uppercase font-bold tracking-wider ${themeConfig.textMuted}`}>Laudos em Análise</span>
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-amber-400' : 'bg-amber-50 text-amber-600'}`}>
              <Stethoscope size={18} />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{pendingMedicalCount}</span>
            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">
              Revisão Médica
            </span>
          </div>
          <p className={`text-[11px] mt-2 flex items-center gap-1 ${themeConfig.textMuted}`}>
            <span>Aprovação da Junta</span> <ArrowUpRight size={13} />
          </p>
        </div>

        {/* Card 4: Financeiro / Anuidade */}
        <div 
          onClick={() => onNavigateTab('atleta-financeiro')}
          className={`p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.01] ${themeConfig.cardBg}`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs uppercase font-bold tracking-wider ${themeConfig.textMuted}`}>Anuidade & PIX</span>
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-emerald-400' : 'bg-emerald-50 text-emerald-600'}`}>
              <CreditCard size={18} />
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{activeAffiliations}</span>
            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Quitados
            </span>
          </div>
          <p className={`text-[11px] mt-2 flex items-center gap-1 ${themeConfig.textMuted}`}>
            <span>Ver recibos e declarações</span> <ArrowUpRight size={13} />
          </p>
        </div>
      </div>

      {/* Module Quick Navigators */}
      <div className="space-y-3">
        <h3 className={`text-sm uppercase font-bold tracking-wider ${themeConfig.textMuted}`}>
          Módulos Específicos de Gestão
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { id: 'atleta-perfil-rankings', title: '1. Perfil & Rankings', desc: 'Pontuação, medalhas e filiação', icon: Trophy, color: 'text-amber-500' },
            { id: 'atleta-medico-laudos', title: '2. Médico & Laudos', desc: 'Classificação funcional CPB', icon: Stethoscope, color: 'text-blue-500' },
            { id: 'atleta-competicoes', title: '3. Competições', desc: 'Inscrições em 1 clique', icon: CalendarDays, color: 'text-fplp-red' },
            { id: 'atleta-financeiro', title: '4. Financeiro & Bolsas', desc: 'Anuidade, PIX e quitação', icon: CreditCard, color: 'text-emerald-500' },
            { id: 'atleta-suporte', title: '5. Configurações & Suporte', desc: 'Acessibilidade e atendimento', icon: Settings, color: 'text-purple-500' },
          ].map(mod => {
            const ModIcon = mod.icon;
            return (
              <button
                key={mod.id}
                onClick={() => onNavigateTab(mod.id)}
                className={`p-4 rounded-xl text-left transition-all hover:translate-y-[-2px] flex flex-col justify-between ${themeConfig.cardBg}`}
              >
                <div>
                  <ModIcon size={20} className={`${mod.color} mb-2`} />
                  <h4 className={`text-xs font-bold uppercase ${themeConfig.textPrimary}`}>{mod.title}</h4>
                  <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>{mod.desc}</p>
                </div>
                <div className={`text-[10px] font-bold uppercase mt-3 flex items-center gap-1 text-fplp-red`}>
                  <span>Acessar tela</span> <ArrowUpRight size={12} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Athletes Table */}
      <div className={`rounded-2xl overflow-hidden ${themeConfig.cardBg}`}>
        <div className={`p-5 border-b ${themeConfig.border} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div>
            <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
              Lista Recente de Atletas & Paratletas
            </h3>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Atletas cadastrados na federação sincronizados com a área do atleta e rankings públicos.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
            <input 
              type="text"
              placeholder="Buscar por nome, CPF ou registro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={themeConfig.tableHeader}>
              <tr>
                <th className="p-4 uppercase text-[10px] tracking-wider">Atleta / Registro</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Modalidade & Faixa</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Clube / Cidade</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Condição</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Pontuação</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Filiação</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredAthletes.slice(0, 10).map((ath) => (
                <tr key={ath.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={ath.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150'} 
                        alt={ath.name}
                        className="w-9 h-9 rounded-full object-cover border border-slate-300 shrink-0" 
                      />
                      <div>
                        <span className={`font-bold block ${themeConfig.textPrimary}`}>{ath.name}</span>
                        <span className={`text-[10px] ${themeConfig.textMuted}`}>
                          {ath.federationCode || ath.registrationNumber}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{ath.modality}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>{ath.belt || 'Faixa Preta'}</span>
                  </td>
                  <td className="p-4">
                    <span className="block truncate max-w-[150px]">{ath.club || 'Clube do Remo'}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>{ath.city || 'Belém / PA'}</span>
                  </td>
                  <td className="p-4">
                    {ath.isParathlete ? (
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                      }`}>
                        PARATLETA ({ath.functionalClass || 'CPB'})
                      </span>
                    ) : (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-slate-500/10 text-slate-400'
                      }`}>
                        REGULAR
                      </span>
                    )}
                  </td>
                  <td className="p-4 font-bold text-fplp-red">
                    {ath.points || 0} pts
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
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedAthlete(ath);
                          setViewModalOpen(true);
                        }}
                        title="Visualizar Detalhes"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => onNavigateTab('atleta-perfil-rankings')}
                        title="Editar no Módulo de Perfil"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => {
                          setAthleteToDelete(ath);
                          setDeleteConfirmOpen(true);
                        }}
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

      {/* Modal Visualizar Atleta */}
      {viewModalOpen && selectedAthlete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <img 
                  src={selectedAthlete.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150'} 
                  alt={selectedAthlete.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-fplp-red"
                />
                <div>
                  <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                    {selectedAthlete.name}
                  </h3>
                  <span className={`text-xs ${themeConfig.textMuted}`}>
                    Registro: {selectedAthlete.federationCode || selectedAthlete.registrationNumber}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setViewModalOpen(false)}
                className={`p-2 rounded-lg ${themeConfig.btnSecondary}`}
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>CPF</span>
                  <span className={themeConfig.textPrimary}>{selectedAthlete.cpf || 'Não informado'}</span>
                </div>
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>E-mail</span>
                  <span className={themeConfig.textPrimary}>{selectedAthlete.email || 'atleta@fplp.com.br'}</span>
                </div>
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Modalidade</span>
                  <span className={themeConfig.textPrimary}>{selectedAthlete.modality} ({selectedAthlete.belt})</span>
                </div>
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Clube / Dojô</span>
                  <span className={themeConfig.textPrimary}>{selectedAthlete.club || 'Clube do Remo'}</span>
                </div>
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Condição</span>
                  <span className={themeConfig.textPrimary}>
                    {selectedAthlete.isParathlete ? `Paratleta • Classe ${selectedAthlete.functionalClass || 'CPB'}` : 'Atleta Convencional'}
                  </span>
                </div>
                <div>
                  <span className={`block font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Pontos no Ranking</span>
                  <span className="font-bold text-fplp-red">{selectedAthlete.points || 0} pts</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className={`text-xs font-bold uppercase mb-2 ${themeConfig.textPrimary}`}>Histórico de Medalhas FPLP</h4>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-1.5 text-amber-500 font-bold text-xs">
                    <span>🥇 Ouro: {Array.isArray(selectedAthlete.medals) ? selectedAthlete.medals.filter(m => m.type === 'gold').length : (selectedAthlete.stats?.goldMedals || 0)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs">
                    <span>🥈 Prata: {Array.isArray(selectedAthlete.medals) ? selectedAthlete.medals.filter(m => m.type === 'silver').length : (selectedAthlete.stats?.silverMedals || 0)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-700 font-bold text-xs">
                    <span>🥉 Bronze: {Array.isArray(selectedAthlete.medals) ? selectedAthlete.medals.filter(m => m.type === 'bronze').length : (selectedAthlete.stats?.bronzeMedals || 0)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  setViewModalOpen(false);
                  onNavigateTab('atleta-perfil-rankings');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnPrimary}`}
              >
                Gerenciar Perfil Completo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Confirmação de Exclusão */}
      {deleteConfirmOpen && athleteToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Confirmar Exclusão de Atleta
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Você tem certeza que deseja remover o cadastro de <strong>{athleteToDelete.name}</strong> ({athleteToDelete.federationCode || athleteToDelete.registrationNumber})?
              Esta ação removerá o atleta dos rankings públicos e cancelará a carteirinha digital.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteConfirmOpen(false)}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}
              >
                Sim, Excluir Atleta
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
