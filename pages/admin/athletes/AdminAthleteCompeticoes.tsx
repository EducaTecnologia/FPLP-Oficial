import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  CalendarDays, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  Edit3, 
  Trash2, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Scale, 
  QrCode, 
  Printer, 
  Trophy, 
  Tag,
  MapPin,
  Clock
} from 'lucide-react';

interface AthleteEntry {
  id: string;
  competitionId: string;
  competitionName: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  modality: string;
  category: string;
  belt: string;
  weightClass: string;
  club: string;
  isParathlete: boolean;
  functionalClass?: string;
  registeredAt: string;
  weighInStatus: 'confirmed' | 'pending' | 'disqualified' | 'weighed';
  officialWeight?: string;
}

const INITIAL_ENTRIES: AthleteEntry[] = [
  {
    id: 'ent-01',
    competitionId: 'comp-1',
    competitionName: 'Campeonato Paraense de Jiu-Jitsu 2026',
    athleteId: 'ath-1',
    athleteName: 'Carlos Eduardo Silva',
    federationCode: 'FPLP-2026-1044',
    modality: 'Jiu-Jitsu',
    category: 'Adulto',
    belt: 'Faixa Preta',
    weightClass: 'Meio-Pesado (-88.3kg)',
    club: 'Gracie Barra Belém',
    isParathlete: false,
    registeredAt: '05/02/2026',
    weighInStatus: 'weighed',
    officialWeight: '87.1 kg'
  },
  {
    id: 'ent-02',
    competitionId: 'comp-1',
    competitionName: 'Campeonato Paraense de Jiu-Jitsu 2026',
    athleteId: 'ath-2',
    athleteName: 'Beatriz Vasconcelos',
    federationCode: 'FPLP-2026-6620',
    modality: 'Parajiu-jitsu',
    category: 'Paradesportivo Adulto',
    belt: 'Faixa Roxa',
    weightClass: 'Leve (-64kg)',
    club: 'Clube do Remo',
    isParathlete: true,
    functionalClass: 'II1 (Síndrome de Down)',
    registeredAt: '08/02/2026',
    weighInStatus: 'confirmed',
    officialWeight: '62.8 kg'
  },
  {
    id: 'ent-03',
    competitionId: 'comp-2',
    competitionName: 'Circuito Estadual Open de Karatê 2026',
    athleteId: 'ath-3',
    athleteName: 'Lucas Maciel',
    federationCode: 'FPLP-2026-9901',
    modality: 'Parajudô',
    category: 'Senior Paradesportivo',
    belt: 'Faixa Preta',
    weightClass: 'Médio (-81kg)',
    club: 'Associação Paraense de Judô',
    isParathlete: true,
    functionalClass: 'J1 (Cegueira Total)',
    registeredAt: '12/02/2026',
    weighInStatus: 'confirmed'
  },
  {
    id: 'ent-04',
    competitionId: 'comp-2',
    competitionName: 'Circuito Estadual Open de Karatê 2026',
    athleteId: 'ath-4',
    athleteName: 'Juliana Costa',
    federationCode: 'FPLP-2026-8842',
    modality: 'Parakarate',
    category: 'Kata Individual',
    belt: 'Faixa Marrom',
    weightClass: 'Absoluto Cadeira',
    club: 'Dojô Bushido Ananindeua',
    isParathlete: true,
    functionalClass: 'K21',
    registeredAt: '14/02/2026',
    weighInStatus: 'weighed',
    officialWeight: '55.0 kg'
  }
];

interface AdminAthleteCompeticoesProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteCompeticoes: React.FC<AdminAthleteCompeticoesProps> = ({ onShowToast }) => {
  const { athletes, competitions, theme } = useAdminData();
  const themeConfig = getAdminTheme(theme);

  const [entries, setEntries] = useState<AthleteEntry[]>(() => {
    const saved = localStorage.getItem('fplp_athlete_competition_entries');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_ENTRIES;
  });

  const [selectedCompFilter, setSelectedCompFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [weighInFilter, setWeighInFilter] = useState<'all' | 'confirmed' | 'weighed' | 'pending' | 'disqualified'>('all');

  // Modals
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [viewEntry, setViewEntry] = useState<AthleteEntry | null>(null);
  const [editEntry, setEditEntry] = useState<AthleteEntry | null>(null);
  const [deleteEntry, setDeleteEntry] = useState<AthleteEntry | null>(null);
  const [badgeEntry, setBadgeEntry] = useState<AthleteEntry | null>(null);

  // Form State
  const [form, setForm] = useState({
    athleteId: athletes[0]?.id || '',
    competitionName: competitions[0]?.title || 'Campeonato Paraense de Jiu-Jitsu 2026',
    category: 'Adulto',
    weightClass: 'Médio (-82kg)',
    belt: 'Faixa Preta',
    weighInStatus: 'confirmed' as 'confirmed' | 'weighed' | 'pending' | 'disqualified',
    officialWeight: ''
  });

  const saveToStorage = (newEntries: AthleteEntry[]) => {
    setEntries(newEntries);
    try {
      localStorage.setItem('fplp_athlete_competition_entries', JSON.stringify(newEntries));
    } catch (e) {}
  };

  const filteredEntries = entries.filter(e => {
    const matchesComp = selectedCompFilter === 'all' || e.competitionName.toLowerCase().includes(selectedCompFilter.toLowerCase());
    const matchesSearch = e.athleteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.federationCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWeigh = weighInFilter === 'all' || e.weighInStatus === weighInFilter;
    return matchesComp && matchesSearch && matchesWeigh;
  });

  // Handler: Cadastrar Inscrição
  const handleCreateEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const athlete = athletes.find(a => a.id === form.athleteId) || athletes[0];
    if (!athlete) {
      onShowToast('error', 'Erro', 'Nenhum atleta selecionado.');
      return;
    }

    const newEntry: AthleteEntry = {
      id: `ent-${Date.now()}`,
      competitionId: `comp-${Date.now()}`,
      competitionName: form.competitionName,
      athleteId: athlete.id,
      athleteName: athlete.name,
      federationCode: athlete.federationCode || athlete.registrationNumber || 'FPLP-2026',
      modality: athlete.modality,
      category: form.category,
      belt: form.belt || athlete.belt || 'Faixa Branca',
      weightClass: form.weightClass,
      club: athlete.club || 'Clube Filiado',
      isParathlete: athlete.isParathlete || false,
      functionalClass: athlete.functionalClass,
      registeredAt: new Date().toLocaleDateString('pt-BR'),
      weighInStatus: form.weighInStatus,
      officialWeight: form.officialWeight
    };

    const updated = [newEntry, ...entries];
    saveToStorage(updated);
    onShowToast('success', 'Inscrição Confirmada', `${athlete.name} inscrito em "${form.competitionName}".`);
    setNewModalOpen(false);
  };

  // Handler: Salvar Edição
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editEntry) return;

    const updated = entries.map(item => item.id === editEntry.id ? editEntry : item);
    saveToStorage(updated);
    onShowToast('success', 'Inscrição Atualizada', `Os dados de pesagem de ${editEntry.athleteName} foram salvos.`);
    setEditEntry(null);
  };

  // Handler: Excluir com Confirmação
  const handleConfirmDelete = () => {
    if (!deleteEntry) return;
    const updated = entries.filter(item => item.id !== deleteEntry.id);
    saveToStorage(updated);
    onShowToast('warning', 'Inscrição Cancelada', `A inscrição de ${deleteEntry.athleteName} foi removida.`);
    setDeleteEntry(null);
  };

  // Handler: Exportar CSV
  const handleExportCSV = () => {
    const headers = ['ID Inscrição', 'Competição', 'Atleta', 'Registro FPLP', 'Modalidade', 'Categoria', 'Faixa', 'Peso Oficial', 'Clube', 'Condição', 'Status Pesagem'];
    const rows = filteredEntries.map(e => [
      e.id,
      `"${e.competitionName}"`,
      `"${e.athleteName}"`,
      e.federationCode,
      e.modality,
      e.category,
      e.belt,
      e.officialWeight || 'Pendente',
      `"${e.club}"`,
      e.isParathlete ? `PARATLETA (${e.functionalClass || 'CPB'})` : 'REGULAR',
      e.weighInStatus.toUpperCase()
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Sumula_Competicoes_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Súmula Exportada', `${filteredEntries.length} inscrições exportadas em CSV.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-red-950/60 text-red-400 border border-red-800/60' : 'bg-red-50 text-fplp-red border border-red-100'}`}>
            <CalendarDays size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Competições & Inscrições dos Atletas
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Gerenciamento de chaves, pesagem oficial, credenciamento e crachás de atletas para eventos do calendário FPLP.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setNewModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Inscrever Atleta
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar Súmula
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={`p-4 rounded-2xl border ${themeConfig.cardBg} space-y-3`}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
            <input 
              type="text"
              placeholder="Buscar atleta, clube ou registro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
            />
          </div>

          {/* Tournament Filter */}
          <div>
            <select
              value={selectedCompFilter}
              onChange={(e) => setSelectedCompFilter(e.target.value)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS TORNEIOS</option>
              {competitions.map(c => (
                <option key={c.id} value={c.title}>{c.title}</option>
              ))}
            </select>
          </div>

          {/* Weigh-in Status */}
          <div>
            <select
              value={weighInFilter}
              onChange={(e) => setWeighInFilter(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS STATUS DE PESAGEM</option>
              <option value="weighed">PESAGEM CONFIRMADA (APTO)</option>
              <option value="confirmed">INSCRIÇÃO CONFIRMADA</option>
              <option value="pending">AGUARDANDO PESAGEM</option>
              <option value="disqualified">DESCLASSIFICADO / WO</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={`rounded-2xl overflow-hidden border ${themeConfig.cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={themeConfig.tableHeader}>
              <tr>
                <th className="p-4 uppercase text-[10px] tracking-wider">Atleta / Registro</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Competição</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Categoria & Faixa</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Peso / Divisão</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Clube</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Status Pesagem</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredEntries.map((item) => (
                <tr key={item.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <span className={`font-bold block ${themeConfig.textPrimary}`}>{item.athleteName}</span>
                    <span className={`text-[10px] font-mono ${themeConfig.textMuted}`}>{item.federationCode}</span>
                    {item.isParathlete && (
                      <span className="text-[9px] font-bold text-purple-400 block mt-0.5">
                        PARATLETA ({item.functionalClass || 'CPB'})
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{item.competitionName}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>Inscrito em: {item.registeredAt}</span>
                  </td>

                  <td className="p-4">
                    <span className="block font-medium">{item.category}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>{item.belt}</span>
                  </td>

                  <td className="p-4">
                    <span className="font-bold text-fplp-red block">{item.weightClass}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>
                      Aferido: {item.officialWeight || 'Aguardando'}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="block truncate max-w-[130px]">{item.club}</span>
                  </td>

                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      item.weighInStatus === 'weighed'
                        ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20')
                        : item.weighInStatus === 'confirmed'
                        ? (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20')
                        : (themeConfig.isContrast ? 'bg-black text-red-400 border border-red-400' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')
                    }`}>
                      {item.weighInStatus === 'weighed' ? 'PESAGEM OK' :
                       item.weighInStatus === 'confirmed' ? 'CONFIRMADO' :
                       item.weighInStatus === 'pending' ? 'PENDENTE' : 'DESQUALIFICADO'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Visualizar */}
                      <button
                        onClick={() => setViewEntry(item)}
                        title="Ver Comprovante"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>

                      {/* Crachá */}
                      <button
                        onClick={() => setBadgeEntry(item)}
                        title="Crachá de Acesso"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Scale size={14} />
                      </button>

                      {/* Editar */}
                      <button
                        onClick={() => setEditEntry({ ...item })}
                        title="Editar Pesagem"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* Excluir */}
                      <button
                        onClick={() => setDeleteEntry(item)}
                        title="Cancelar Inscrição"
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

      {/* MODAL 1: INSCREVER ATLETA */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Plus size={20} className="text-fplp-red" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Inscrever Atleta em Competição
                </h3>
              </div>
              <button onClick={() => setNewModalOpen(false)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleCreateEntry} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Selecione o Atleta</label>
                <select
                  value={form.athleteId}
                  onChange={e => setForm({ ...form, athleteId: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                >
                  {athletes.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.modality} - {a.belt || 'Faixa'}) {a.isParathlete ? '• PARATLETA' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Competição / Torneio</label>
                <select
                  value={form.competitionName}
                  onChange={e => setForm({ ...form, competitionName: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.selectBg}`}
                >
                  {competitions.map(c => (
                    <option key={c.id} value={c.title}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Categoria</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Adulto, Master"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Divisão de Peso</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Leve (-70kg)"
                    value={form.weightClass}
                    onChange={e => setForm({ ...form, weightClass: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Status de Pesagem</label>
                  <select
                    value={form.weighInStatus}
                    onChange={e => setForm({ ...form, weighInStatus: e.target.value as any })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="confirmed">CONFIRMADO</option>
                    <option value="weighed">PESADO & APROVADO</option>
                    <option value="pending">PENDENTE DE PESAGEM</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Peso Aferido na Balança</label>
                  <input 
                    type="text" 
                    placeholder="Ex: 69.4 kg"
                    value={form.officialWeight}
                    onChange={e => setForm({ ...form, officialWeight: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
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
                  <Save size={15} /> Confirmar Inscrição
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: COMPROVANTE DE INSCRIÇÃO */}
      {viewEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Comprovante Oficial de Inscrição
              </h3>
              <button onClick={() => setViewEntry(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg} space-y-2`}>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Competição:</span>
                  <strong className={themeConfig.textPrimary}>{viewEntry.competitionName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Atleta:</span>
                  <strong className={themeConfig.textPrimary}>{viewEntry.athleteName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Registro FPLP:</span>
                  <strong className="font-mono text-fplp-red">{viewEntry.federationCode}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Modalidade / Categoria:</span>
                  <strong className={themeConfig.textPrimary}>{viewEntry.modality} • {viewEntry.category}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Divisão de Peso:</span>
                  <strong className="text-emerald-500">{viewEntry.weightClass}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Clube Filiado:</span>
                  <strong className={themeConfig.textPrimary}>{viewEntry.club}</strong>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  setBadgeEntry(viewEntry);
                  setViewEntry(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Scale size={14} /> Ver Crachá de Acesso
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CRACHÁ DE ACESSO COM DOWNLOAD / IMPRESSÃO */}
      {badgeEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-4 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Crachá Oficial de Atleta & Pesagem
              </h3>
              <button onClick={() => setBadgeEntry(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6">
              {/* Badge Visual */}
              <div className="border-2 border-slate-700 rounded-2xl overflow-hidden bg-slate-900 text-white shadow-2xl p-5 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-fplp-red flex items-center justify-center font-oswald font-bold text-lg mb-2">
                  FPLP
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block">
                  CRACHÁ DE ATLETA 2026
                </span>
                <h4 className="text-base font-oswald font-bold uppercase mt-1 text-white">
                  {badgeEntry.athleteName}
                </h4>
                <p className="text-[10px] text-slate-400">{badgeEntry.club}</p>

                <div className="bg-white/10 p-3 rounded-xl my-3 text-left space-y-1 text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Torneio:</span>
                    <span className="font-bold truncate max-w-[150px]">{badgeEntry.competitionName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Categoria:</span>
                    <span className="font-bold text-amber-300">{badgeEntry.weightClass}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Condição:</span>
                    <span className="font-bold">{badgeEntry.isParathlete ? 'PARATLETA' : 'REGULAR'}</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-2 border-t border-white/10">
                  <QrCode size={28} className="text-amber-400" />
                  <span className="text-[9px] font-mono text-slate-300 font-bold">
                    CRED-PA-{badgeEntry.id.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  window.print();
                  onShowToast('info', 'Impressão', 'Enviando crachá para impressão.');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <Printer size={15} /> Imprimir
              </button>
              <button
                onClick={() => {
                  onShowToast('success', 'Crachá Baixado', 'Download do Crachá Oficial FPLP 2026.');
                  setBadgeEntry(null);
                }}
                className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Download size={15} /> Baixar Crachá
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: EDITAR INSCRIÇÃO & PESAGEM */}
      {editEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Edit3 size={20} className="text-fplp-red" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Aferição de Pesagem & Categoria
                </h3>
              </div>
              <button onClick={() => setEditEntry(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Divisão de Peso</label>
                <input 
                  type="text" 
                  value={editEntry.weightClass}
                  onChange={e => setEditEntry({ ...editEntry, weightClass: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Peso Exato na Balança</label>
                <input 
                  type="text" 
                  placeholder="Ex: 86.8 kg"
                  value={editEntry.officialWeight || ''}
                  onChange={e => setEditEntry({ ...editEntry, officialWeight: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold text-fplp-red ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Status do Atleta na Pesagem</label>
                <select 
                  value={editEntry.weighInStatus}
                  onChange={e => setEditEntry({ ...editEntry, weighInStatus: e.target.value as any })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                >
                  <option value="weighed">APROVADO NA PESAGEM (PESO OK)</option>
                  <option value="confirmed">CONFIRMADO (AGUARDANDO CHAVE)</option>
                  <option value="pending">PENDENTE</option>
                  <option value="disqualified">DESCLASSIFICADO (NÃO BATEU O PESO)</option>
                </select>
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setEditEntry(null)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Save size={15} /> Salvar Pesagem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: CONFIRMAR CANCELAMENTO */}
      {deleteEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Cancelar Inscrição
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Deseja cancelar a inscrição de <strong>{deleteEntry.athleteName}</strong> no torneio <em>{deleteEntry.competitionName}</em>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setDeleteEntry(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                Cancelar
              </button>
              <button onClick={handleConfirmDelete} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}>
                Sim, Cancelar Inscrição
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
