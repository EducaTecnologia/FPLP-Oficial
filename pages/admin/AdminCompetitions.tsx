import React, { useState } from 'react';
import { useAdminData, RankingEntry, ResultsDoc } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { Competition } from '../../types';
import { 
  Trophy, 
  Calendar as CalendarIcon, 
  Plus, 
  Trash2, 
  Edit3, 
  MapPin, 
  X, 
  Search, 
  Award,
  FileText,
  Eye,
  CheckCircle
} from 'lucide-react';

interface AdminCompetitionsProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminCompetitions: React.FC<AdminCompetitionsProps> = ({ onShowToast }) => {
  const { 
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
    modalities,
    theme
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  const [activeTab, setActiveTab] = useState<'calendario' | 'rankings' | 'atas'>('calendario');
  const [search, setSearch] = useState('');

  // Competition Modal State
  const [compModalOpen, setCompModalOpen] = useState(false);
  const [editingComp, setEditingComp] = useState<Competition | null>(null);
  const [compForm, setCompForm] = useState({
    title: '',
    date: '',
    location: '',
    modality: 'Karatê',
    status: 'upcoming' as 'upcoming' | 'ongoing' | 'finished',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800'
  });

  // Ranking Modal State
  const [rankingModalOpen, setRankingModalOpen] = useState(false);
  const [editingRanking, setEditingRanking] = useState<RankingEntry | null>(null);
  const [rankingForm, setRankingForm] = useState({
    name: '',
    club: '',
    modality: 'Karatê',
    category: 'Sênior',
    sex: 'Masculino' as 'Feminino' | 'Masculino',
    points: 1000
  });

  // Results Doc Modal State
  const [resultsModalOpen, setResultsModalOpen] = useState(false);
  const [resultsForm, setResultsForm] = useState({
    title: '',
    date: new Date().toLocaleDateString('pt-BR'),
    modality: 'Karatê',
    pdfUrl: '#'
  });

  // Competitions Handling
  const handleOpenCompModal = (comp?: Competition) => {
    if (comp) {
      setEditingComp(comp);
      setCompForm({
        title: comp.title,
        date: comp.date,
        location: comp.location,
        modality: comp.modality,
        status: comp.status,
        image: comp.image || 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800'
      });
    } else {
      setEditingComp(null);
      setCompForm({
        title: '',
        date: '',
        location: 'Belém, PA',
        modality: modalities[0]?.name || 'Karatê',
        status: 'upcoming',
        image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800'
      });
    }
    setCompModalOpen(true);
  };

  const handleSaveComp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compForm.title || !compForm.date || !compForm.location) {
      onShowToast('error', 'Campos Incompletos', 'Preencha título, data e local do torneio.');
      return;
    }

    if (editingComp) {
      updateCompetition(editingComp.id, compForm);
      onShowToast('success', 'Torneio Atualizado', `Competição "${compForm.title}" salva.`);
    } else {
      addCompetition(compForm);
      onShowToast('success', 'Competição Agendada', `"${compForm.title}" foi inserida no calendário oficial.`);
    }
    setCompModalOpen(false);
  };

  const handleDeleteComp = (id: string, title: string) => {
    if (confirm(`Remover "${title}" do calendário oficial?`)) {
      deleteCompetition(id);
      onShowToast('warning', 'Competição Removida', `${title} foi excluída.`);
    }
  };

  // Rankings Handling
  const handleOpenRankingModal = (rank?: RankingEntry) => {
    if (rank) {
      setEditingRanking(rank);
      setRankingForm({
        name: rank.name,
        club: rank.club,
        modality: rank.modality,
        category: rank.category,
        sex: rank.sex,
        points: rank.points
      });
    } else {
      setEditingRanking(null);
      setRankingForm({
        name: '',
        club: 'Belém do Pará',
        modality: modalities[0]?.name || 'Karatê',
        category: 'Sênior',
        sex: 'Masculino',
        points: 1000
      });
    }
    setRankingModalOpen(true);
  };

  const handleSaveRanking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rankingForm.name || !rankingForm.club) {
      onShowToast('error', 'Campos Incompletos', 'Preencha atleta e clube.');
      return;
    }

    if (editingRanking) {
      updateRankingEntry(editingRanking.id, rankingForm);
      onShowToast('success', 'Ranking Atualizado', `Pontuação de ${rankingForm.name} recalculada.`);
    } else {
      addRankingEntry(rankingForm);
      onShowToast('success', 'Atleta Pontuado', `${rankingForm.name} inserido no ranking oficial.`);
    }
    setRankingModalOpen(false);
  };

  // Results Docs Handling
  const handleSaveResultsDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resultsForm.title) {
      onShowToast('error', 'Título Obrigatório', 'Preencha o título da ata de resultados.');
      return;
    }

    addResultsDoc(resultsForm);
    onShowToast('success', 'Ata Homologada', `Ata "${resultsForm.title}" publicada com sucesso.`);
    setResultsModalOpen(false);
    setResultsForm({
      title: '',
      date: new Date().toLocaleDateString('pt-BR'),
      modality: 'Karatê',
      pdfUrl: '#'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Header and Sub-tabs */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <h2 className={`text-2xl font-oswald font-bold uppercase ${themeConfig.textPrimary} flex items-center gap-2`}>
            <Trophy className={themeConfig.isContrast ? 'text-yellow-400' : 'text-amber-500'} size={24} />
            Gestão de Competições, Calendário & Rankings
          </h2>
          <p className={`text-xs ${themeConfig.textMuted}`}>
            Administre os torneios oficiais, quadro de medalhas, pontuações do ranking paraense e atas de homologação.
          </p>
        </div>

        {/* Sub-tabs switch */}
        <div className={`flex items-center p-1 rounded-xl ${themeConfig.isContrast ? 'bg-black border border-yellow-400' : themeConfig.isDark ? 'bg-slate-900 border border-slate-800' : 'bg-slate-100'}`}>
          <button
            onClick={() => setActiveTab('calendario')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'calendario'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
            }`}
          >
            Calendário ({competitions.length})
          </button>
          <button
            onClick={() => setActiveTab('rankings')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'rankings'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
            }`}
          >
            Rankings ({rankings.length})
          </button>
          <button
            onClick={() => setActiveTab('atas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'atas'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')
            }`}
          >
            Atas ({resultsDocs.length})
          </button>
        </div>
      </div>

      {/* TAB 1: CALENDÁRIO DE COMPETIÇÕES */}
      {activeTab === 'calendario' && (
        <div className="space-y-6">
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl ${themeConfig.cardBg}`}>
            <div className="relative w-full sm:w-80">
              <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
              <input
                type="text"
                placeholder="Buscar torneio ou cidade..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none ${themeConfig.inputBg}`}
              />
            </div>

            <button
              onClick={() => handleOpenCompModal()}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs whitespace-nowrap ${themeConfig.btnPrimary}`}
            >
              <Plus size={16} /> Agendar Nova Competição
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {competitions
              .filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase()))
              .map((comp) => (
                <div 
                  key={comp.id}
                  className={`p-5 rounded-2xl transition-all flex flex-col justify-between space-y-4 ${themeConfig.cardBg}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          comp.status === 'finished' 
                            ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-slate-800 text-slate-400')
                            : comp.status === 'ongoing' 
                            ? (themeConfig.isContrast ? 'bg-black text-yellow-400 border border-yellow-400 animate-pulse' : 'bg-amber-500/20 text-amber-400 animate-pulse')
                            : (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-red-500/20 text-red-400')
                        }`}>
                          {comp.status === 'finished' ? 'Encerrado' : comp.status === 'ongoing' ? 'Ao Vivo' : 'Agendado'}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {comp.modality}
                        </span>
                      </div>
                      <h3 className={`font-oswald font-bold text-lg leading-tight ${themeConfig.textPrimary}`}>{comp.title}</h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenCompModal(comp)}
                        className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnSecondary}`}
                        title="Editar"
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteComp(comp.id, comp.title)}
                        className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnDanger}`}
                        title="Excluir"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div className={`flex flex-wrap items-center gap-4 text-xs pt-3 border-t ${themeConfig.borderSubtle} ${themeConfig.textMuted}`}>
                    <span className="flex items-center gap-1"><CalendarIcon size={14} className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} /> {comp.date}</span>
                    <span className="flex items-center gap-1"><MapPin size={14} className={themeConfig.textMuted} /> {comp.location}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB 2: RANKINGS ESTADUAIS */}
      {activeTab === 'rankings' && (
        <div className={`rounded-2xl p-6 space-y-6 ${themeConfig.cardBg}`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className={`font-oswald font-bold uppercase text-lg ${themeConfig.textPrimary}`}>Ranking Estadual Oficial FPLP</h3>
              <p className={`text-xs ${themeConfig.textMuted}`}>Pontuação homologada de atletas por categoria e modalidade</p>
            </div>
            <button
              onClick={() => handleOpenRankingModal()}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs ${themeConfig.btnPrimary}`}
            >
              <Plus size={16} /> Adicionar / Pontuar Atleta
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className={themeConfig.tableHeader}>
                <tr>
                  <th className="py-3 px-4">Posição</th>
                  <th className="py-3 px-4">Atleta</th>
                  <th className="py-3 px-4">Clube / Município</th>
                  <th className="py-3 px-4">Modalidade</th>
                  <th className="py-3 px-4">Categoria</th>
                  <th className="py-3 px-4">Gênero</th>
                  <th className="py-3 px-4">Pontos</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {rankings.map((r, index) => (
                  <tr key={r.id} className={`${themeConfig.tableRow} ${themeConfig.tableRowHover}`}>
                    <td className="py-3 px-4 font-oswald font-bold text-sm">
                      <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-bold ${
                        index === 0 ? 'bg-amber-400 text-black font-black' :
                        index === 1 ? 'bg-slate-300 text-slate-900' :
                        index === 2 ? 'bg-amber-700 text-white' :
                        themeConfig.isContrast ? 'text-yellow-300' : 'text-slate-400'
                      }`}>
                        #{index + 1}
                      </span>
                    </td>
                    <td className={`py-3 px-4 font-bold uppercase ${themeConfig.textPrimary}`}>{r.name}</td>
                    <td className={`py-3 px-4 ${themeConfig.textSecondary}`}>{r.club}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {r.modality}
                      </span>
                    </td>
                    <td className={`py-3 px-4 font-semibold ${themeConfig.textSecondary}`}>{r.category}</td>
                    <td className={`py-3 px-4 ${themeConfig.textMuted}`}>{r.sex}</td>
                    <td className={`py-3 px-4 font-oswald font-bold text-base ${themeConfig.isContrast ? 'text-yellow-300' : 'text-fplp-red'}`}>{r.points} pts</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenRankingModal(r)}
                          className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnSecondary}`}
                          title="Editar Pontos"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Remover ${r.name} do ranking?`)) {
                              deleteRankingEntry(r.id);
                              onShowToast('warning', 'Registro Excluído', 'Atleta removido do ranking.');
                            }
                          }}
                          className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnDanger}`}
                          title="Excluir"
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
      )}

      {/* TAB 3: ATAS DE RESULTADOS */}
      {activeTab === 'atas' && (
        <div className={`rounded-2xl p-6 space-y-6 ${themeConfig.cardBg}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-oswald font-bold uppercase text-lg ${themeConfig.textPrimary}`}>Atas Oficiais de Resultados</h3>
              <p className={`text-xs ${themeConfig.textMuted}`}>Documentos e boletins oficiais de encerramento de etapas estaduais</p>
            </div>
            <button
              onClick={() => setResultsModalOpen(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs ${themeConfig.btnPrimary}`}
            >
              <Plus size={16} /> Publicar Nova Ata (PDF)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resultsDocs.map((doc) => (
              <div 
                key={doc.id}
                className={`p-4 rounded-xl flex items-center justify-between transition-colors ${themeConfig.cardSubtleBg}`}
              >
                <div className="flex items-start gap-3">
                  <FileText size={20} className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} />
                  <div>
                    <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>{doc.title}</h4>
                    <p className={`text-xs ${themeConfig.textMuted} mt-0.5`}>Modalidade: {doc.modality} • Data: {doc.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnSecondary}`}
                    title="Visualizar Ata"
                  >
                    <Eye size={14} />
                  </a>
                  <button
                    onClick={() => {
                      if (confirm(`Remover a ata "${doc.title}"?`)) {
                        deleteResultsDoc(doc.id);
                        onShowToast('warning', 'Ata Excluída', 'Documento removido.');
                      }
                    }}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnDanger}`}
                    title="Excluir"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL: COMPETITION */}
      {compModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.modalBg}`}>
            <div className={`p-5 flex items-center justify-between border-b ${themeConfig.border} ${themeConfig.isContrast ? 'bg-black text-yellow-300' : 'bg-fplp-red text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingComp ? 'Editar Competição' : 'Agendar Nova Competição'}
              </h3>
              <button onClick={() => setCompModalOpen(false)} className="opacity-80 hover:opacity-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveComp} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Título do Evento</label>
                <input
                  type="text"
                  value={compForm.title}
                  onChange={(e) => setCompForm({ ...compForm, title: e.target.value })}
                  placeholder="Ex: Campeonato Paraense de Karatê - Etapa Belém"
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Data / Período</label>
                  <input
                    type="text"
                    value={compForm.date}
                    onChange={(e) => setCompForm({ ...compForm, date: e.target.value })}
                    placeholder="Ex: 23 - 25 Out 2026"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                    required
                  />
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Local / Ginásio</label>
                  <input
                    type="text"
                    value={compForm.location}
                    onChange={(e) => setCompForm({ ...compForm, location: e.target.value })}
                    placeholder="Ex: Arena Guilherme Paraense"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Modalidade</label>
                  <select
                    value={compForm.modality}
                    onChange={(e) => setCompForm({ ...compForm, modality: e.target.value })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    {modalities.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                    <option value="Multimodalidades">Multimodalidades</option>
                    <option value="Paradesporto">Paradesporto Geral</option>
                  </select>
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Status da Competição</label>
                  <select
                    value={compForm.status}
                    onChange={(e) => setCompForm({ ...compForm, status: e.target.value as any })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    <option value="upcoming">Agendada / Inscrições Abertas</option>
                    <option value="ongoing">Em Andamento (Ao Vivo)</option>
                    <option value="finished">Encerrada</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>URL da Imagem / Banner de Divulgação</label>
                <input
                  type="url"
                  value={compForm.image}
                  onChange={(e) => setCompForm({ ...compForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setCompModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
                >
                  Salvar Competição
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RANKING */}
      {rankingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.modalBg}`}>
            <div className={`p-5 flex items-center justify-between border-b ${themeConfig.border} ${themeConfig.isContrast ? 'bg-black text-yellow-300' : 'bg-fplp-red text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingRanking ? 'Atualizar Pontos no Ranking' : 'Inserir Atleta no Ranking'}
              </h3>
              <button onClick={() => setRankingModalOpen(false)} className="opacity-80 hover:opacity-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveRanking} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Nome do Atleta</label>
                <input
                  type="text"
                  value={rankingForm.name}
                  onChange={(e) => setRankingForm({ ...rankingForm, name: e.target.value })}
                  placeholder="Ex: LUCAS SILVA"
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Clube / Academia / Município</label>
                  <input
                    type="text"
                    value={rankingForm.club}
                    onChange={(e) => setRankingForm({ ...rankingForm, club: e.target.value })}
                    placeholder="Ex: BELÉM DO PARÁ"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                    required
                  />
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Modalidade</label>
                  <select
                    value={rankingForm.modality}
                    onChange={(e) => setRankingForm({ ...rankingForm, modality: e.target.value })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    {modalities.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Categoria</label>
                  <select
                    value={rankingForm.category}
                    onChange={(e) => setRankingForm({ ...rankingForm, category: e.target.value })}
                    className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    <option value="Sênior">Sênior</option>
                    <option value="Sub-21">Sub-21</option>
                    <option value="Cadete">Cadete</option>
                    <option value="Master">Master</option>
                  </select>
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Gênero</label>
                  <select
                    value={rankingForm.sex}
                    onChange={(e) => setRankingForm({ ...rankingForm, sex: e.target.value as any })}
                    className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                  </select>
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Pontuação</label>
                  <input
                    type="number"
                    value={rankingForm.points}
                    onChange={(e) => setRankingForm({ ...rankingForm, points: Number(e.target.value) })}
                    className={`w-full rounded-xl px-3 py-2 text-sm focus:outline-none ${themeConfig.inputBg}`}
                    required
                  />
                </div>
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setRankingModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
                >
                  Salvar Pontos
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RESULTS DOC */}
      {resultsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.modalBg}`}>
            <div className={`p-5 flex items-center justify-between border-b ${themeConfig.border} ${themeConfig.isContrast ? 'bg-black text-yellow-300' : 'bg-fplp-red text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">Publicar Ata de Resultados (PDF)</h3>
              <button onClick={() => setResultsModalOpen(false)} className="opacity-80 hover:opacity-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveResultsDoc} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Título da Ata</label>
                <input
                  type="text"
                  value={resultsForm.title}
                  onChange={(e) => setResultsForm({ ...resultsForm, title: e.target.value })}
                  placeholder="Ex: Resultado Oficial: Estadual de Karatê Etapa 1 2026"
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Modalidade</label>
                  <select
                    value={resultsForm.modality}
                    onChange={(e) => setResultsForm({ ...resultsForm, modality: e.target.value })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.selectBg}`}
                  >
                    {modalities.map(m => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Data de Homologação</label>
                  <input
                    type="text"
                    value={resultsForm.date}
                    onChange={(e) => setResultsForm({ ...resultsForm, date: e.target.value })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-none ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Link para Download do Arquivo PDF</label>
                <input
                  type="text"
                  value={resultsForm.pdfUrl}
                  onChange={(e) => setResultsForm({ ...resultsForm, pdfUrl: e.target.value })}
                  placeholder="https://..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setResultsModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
                >
                  Publicar Ata
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
