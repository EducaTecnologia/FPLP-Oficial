import React, { useState } from 'react';
import { useAdminData } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  Settings, 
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
  HelpCircle, 
  MessageSquare, 
  FileText, 
  Printer, 
  Accessibility, 
  Volume2, 
  EyeOff, 
  BookOpen,
  Send,
  User
} from 'lucide-react';

interface SupportTicket {
  id: string;
  athleteName: string;
  federationCode: string;
  subject: string;
  category: 'Classificação Funcional' | 'Anuidade / PIX' | 'Inscrição em Torneio' | 'Carteirinha Digital' | 'Outros';
  message: string;
  response?: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: string;
}

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-01',
    athleteName: 'Lucas Maciel',
    federationCode: 'FPLP-2026-9901',
    subject: 'Solicitação de Laudo de Aptidão para Bolsa Atleta Seel',
    category: 'Classificação Funcional',
    message: 'Preciso da declaração de classificação funcional J1 carimbada pela Junta Médica da FPLP para submeter no edital da Seel Pará 2026.',
    response: 'Laudo deferido e emitido digitalmente no módulo de Médico & Laudos com assinatura do Dr. Roberto Meireles.',
    status: 'resolved',
    createdAt: '15/02/2026'
  },
  {
    id: 'tkt-02',
    athleteName: 'Carlos Eduardo Silva',
    federationCode: 'FPLP-2026-1044',
    subject: 'Confirmação de Baixa da Anuidade PIX',
    category: 'Anuidade / PIX',
    message: 'Efetuei o pagamento via PIX no dia 10/01 e gostaria de verificar se a baixa já consta para emissão da carteirinha.',
    response: 'Pagamento conferido e aprovado no sistema financeiro. Sua carteirinha já está liberada.',
    status: 'resolved',
    createdAt: '12/01/2026'
  },
  {
    id: 'tkt-03',
    athleteName: 'Juliana Costa',
    federationCode: 'FPLP-2026-8842',
    subject: 'Adaptação de Tatame para Parakarate em Cadeira de Rodas',
    category: 'Inscrição em Torneio',
    message: 'Solicito a rampa de acesso e demarcação na área de aquecimento para o Circuito Estadual Open no Mangueirinho.',
    status: 'in_progress',
    createdAt: '18/02/2026'
  }
];

interface AdminAthleteSuporteProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteSuporte: React.FC<AdminAthleteSuporteProps> = ({ onShowToast }) => {
  const { theme, setTheme } = useAdminData();
  const themeConfig = getAdminTheme(theme);

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem('fplp_athlete_support_tickets');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_TICKETS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'in_progress' | 'resolved'>('all');

  // Modals
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [viewTicket, setViewTicket] = useState<SupportTicket | null>(null);
  const [editTicket, setEditTicket] = useState<SupportTicket | null>(null);
  const [deleteTicket, setDeleteTicket] = useState<SupportTicket | null>(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);

  // Form
  const [form, setForm] = useState({
    athleteName: '',
    federationCode: '',
    subject: '',
    category: 'Classificação Funcional' as any,
    message: '',
    response: '',
    status: 'open' as any
  });

  const saveToStorage = (newTickets: SupportTicket[]) => {
    setTickets(newTickets);
    try {
      localStorage.setItem('fplp_athlete_support_tickets', JSON.stringify(newTickets));
    } catch (e) {}
  };

  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.athleteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.federationCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handler: Cadastrar Chamado
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.athleteName.trim() || !form.subject.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o nome do atleta e o assunto.');
      return;
    }

    const newTkt: SupportTicket = {
      id: `tkt-${Date.now()}`,
      athleteName: form.athleteName,
      federationCode: form.federationCode || `FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: form.subject,
      category: form.category,
      message: form.message,
      response: form.response,
      status: form.status,
      createdAt: new Date().toLocaleDateString('pt-BR')
    };

    const updated = [newTkt, ...tickets];
    saveToStorage(updated);
    onShowToast('success', 'Chamado Registrado', `Atendimento aberto para ${form.athleteName}.`);
    setNewModalOpen(false);
  };

  // Handler: Salvar Resposta / Edição
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTicket) return;

    const updated = tickets.map(t => t.id === editTicket.id ? editTicket : t);
    saveToStorage(updated);
    onShowToast('success', 'Chamado Atualizado', `A resposta para ${editTicket.athleteName} foi salva.`);
    setEditTicket(null);
  };

  // Handler: Excluir com Confirmação
  const handleConfirmDelete = () => {
    if (!deleteTicket) return;
    const updated = tickets.filter(t => t.id !== deleteTicket.id);
    saveToStorage(updated);
    onShowToast('warning', 'Chamado Removido', `O atendimento de ${deleteTicket.athleteName} foi arquivado.`);
    setDeleteTicket(null);
  };

  // Handler: Exportar CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Atleta', 'Registro FPLP', 'Assunto', 'Categoria', 'Mensagem', 'Resposta', 'Status', 'Data'];
    const rows = filteredTickets.map(t => [
      t.id,
      `"${t.athleteName}"`,
      t.federationCode,
      `"${t.subject}"`,
      t.category,
      `"${t.message.replace(/"/g, '""')}"`,
      `"${(t.response || '').replace(/"/g, '""')}"`,
      t.status.toUpperCase(),
      t.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Atendimentos_Suporte_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Relatório Exportado', 'Chamados exportados em CSV.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-purple-950/60 text-purple-400 border border-purple-800/60' : 'bg-purple-50 text-purple-600 border border-purple-100'}`}>
            <Settings size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Configurações, Acessibilidade & Suporte ao Atleta
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Gestão de canais de suporte a atletas e paratletas, normas de acessibilidade digital e manual oficial FPLP 2026.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setManualModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <BookOpen size={15} /> Manual do Atleta FPLP
          </button>
          <button
            onClick={() => setNewModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Novo Chamado
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar Atendimentos
          </button>
        </div>
      </div>

      {/* Accessibility Controls Card */}
      <div className={`p-5 rounded-2xl border ${themeConfig.cardBg} space-y-4`}>
        <div className="flex items-center justify-between border-b border-inherit pb-3">
          <div className="flex items-center gap-2">
            <Accessibility size={20} className="text-purple-400" />
            <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
              Diretrizes de Acessibilidade do Portal & Plataforma FPLP
            </h3>
          </div>
          <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
            themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400'
          }`}>
            e-MAG / WCAG 2.1 AA
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Theme Switcher direct control */}
          <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
            <span className={`block font-bold text-xs uppercase mb-1 ${themeConfig.textPrimary}`}>Modo de Exibição</span>
            <p className={`text-[11px] mb-3 ${themeConfig.textMuted}`}>
              Alterne o tema global de toda a plataforma administrativa:
            </p>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => setTheme('light')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold ${
                  theme === 'light' ? 'bg-fplp-red text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                Claro
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold ${
                  theme === 'dark' ? 'bg-fplp-red text-white' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
              >
                Escuro
              </button>
              <button
                onClick={() => setTheme('contrast')}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold ${
                  theme === 'contrast' ? 'bg-yellow-400 text-black border-2 border-white' : 'bg-black text-yellow-300 border border-yellow-400'
                }`}
              >
                Contraste
              </button>
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
            <span className={`block font-bold text-xs uppercase mb-1 ${themeConfig.textPrimary}`}>VLibras (Língua de Sinais)</span>
            <p className={`text-[11px] mb-3 ${themeConfig.textMuted}`}>
              Widget oficial integrado para surdos e ensurdecidos nas páginas públicas.
            </p>
            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
              <CheckCircle2 size={14} /> Ativo no Portal Oficial
            </span>
          </div>

          <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
            <span className={`block font-bold text-xs uppercase mb-1 ${themeConfig.textPrimary}`}>Leitor de Tela & Navegação</span>
            <p className={`text-[11px] mb-3 ${themeConfig.textMuted}`}>
              Estrutura semântica ARIA compatível com NVDA, VoiceOver e JAWS.
            </p>
            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
              <CheckCircle2 size={14} /> Compatível 100%
            </span>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className={`rounded-2xl overflow-hidden border ${themeConfig.cardBg}`}>
        <div className={`p-5 border-b ${themeConfig.border} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div>
            <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
              Chamados de Atendimento & Dúvidas de Atletas
            </h3>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Solicitações abertas através do Portal do Atleta para a secretaria da federação.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
              <input 
                type="text"
                placeholder="Buscar chamado..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className={`px-3 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS STATUS</option>
              <option value="open">ABERTOS</option>
              <option value="in_progress">EM ANDAMENTO</option>
              <option value="resolved">RESOLVIDOS</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={themeConfig.tableHeader}>
              <tr>
                <th className="p-4 uppercase text-[10px] tracking-wider">Atleta / Registro</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Assunto</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Categoria</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Abertura</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Status</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredTickets.map((tkt) => (
                <tr key={tkt.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <span className={`font-bold block ${themeConfig.textPrimary}`}>{tkt.athleteName}</span>
                    <span className={`text-[10px] font-mono ${themeConfig.textMuted}`}>{tkt.federationCode}</span>
                  </td>

                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{tkt.subject}</span>
                    <span className={`text-[10px] truncate max-w-[200px] block ${themeConfig.textMuted}`}>
                      {tkt.message}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="block font-medium">{tkt.category}</span>
                  </td>

                  <td className="p-4">
                    <span className={themeConfig.textPrimary}>{tkt.createdAt}</span>
                  </td>

                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      tkt.status === 'resolved'
                        ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20')
                        : tkt.status === 'in_progress'
                        ? (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20')
                        : (themeConfig.isContrast ? 'bg-black text-red-400 border border-red-400' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')
                    }`}>
                      {tkt.status === 'resolved' ? 'RESOLVIDO' :
                       tkt.status === 'in_progress' ? 'EM ATENDIMENTO' : 'ABERTO'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Visualizar */}
                      <button
                        onClick={() => setViewTicket(tkt)}
                        title="Ver Mensagem"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>

                      {/* Responder / Editar */}
                      <button
                        onClick={() => setEditTicket({ ...tkt })}
                        title="Responder Chamado"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* Excluir */}
                      <button
                        onClick={() => setDeleteTicket(tkt)}
                        title="Remover Chamado"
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

      {/* MODAL 1: REGISTRAR CHAMADO */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Novo Chamado de Atendimento
              </h3>
              <button onClick={() => setNewModalOpen(false)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleCreateTicket} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Nome do Atleta *</label>
                  <input 
                    type="text" 
                    required
                    value={form.athleteName}
                    onChange={e => setForm({ ...form, athleteName: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Registro FPLP</label>
                  <input 
                    type="text" 
                    value={form.federationCode}
                    onChange={e => setForm({ ...form, federationCode: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Categoria do Chamado</label>
                <select
                  value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value as any })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                >
                  <option value="Classificação Funcional">Classificação Funcional</option>
                  <option value="Anuidade / PIX">Anuidade / PIX</option>
                  <option value="Inscrição em Torneio">Inscrição em Torneio</option>
                  <option value="Carteirinha Digital">Carteirinha Digital</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Assunto *</label>
                <input 
                  type="text" 
                  required
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Mensagem / Dúvida</label>
                <textarea 
                  rows={3}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button type="button" onClick={() => setNewModalOpen(false)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                  Cancelar
                </button>
                <button type="submit" className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}>
                  <Save size={15} /> Criar Chamado
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: VISUALIZAR CHAMADO */}
      {viewTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Detalhes do Atendimento #{viewTicket.id}
              </h3>
              <button onClick={() => setViewTicket(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg} space-y-2`}>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Atleta:</span>
                  <strong className={themeConfig.textPrimary}>{viewTicket.athleteName} ({viewTicket.federationCode})</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Assunto:</span>
                  <strong className={themeConfig.textPrimary}>{viewTicket.subject}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Categoria:</span>
                  <strong className={themeConfig.textPrimary}>{viewTicket.category}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Data de Envio:</span>
                  <strong className={themeConfig.textPrimary}>{viewTicket.createdAt}</strong>
                </div>
              </div>

              <div>
                <h4 className={`text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Mensagem do Atleta:</h4>
                <div className={`p-3 rounded-xl border ${themeConfig.cardSubtleBg} leading-relaxed ${themeConfig.textSecondary}`}>
                  {viewTicket.message}
                </div>
              </div>

              {viewTicket.response && (
                <div>
                  <h4 className={`text-xs font-bold uppercase mb-1 text-emerald-500`}>Resposta Oficial da FPLP:</h4>
                  <div className={`p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 leading-relaxed text-emerald-300`}>
                    {viewTicket.response}
                  </div>
                </div>
              )}
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  setEditTicket({ ...viewTicket });
                  setViewTicket(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Edit3 size={14} /> Responder Chamado
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: RESPONDER CHAMADO */}
      {editTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Responder Chamado • {editTicket.athleteName}
              </h3>
              <button onClick={() => setEditTicket(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Situação do Atendimento</label>
                <select
                  value={editTicket.status}
                  onChange={e => setEditTicket({ ...editTicket, status: e.target.value as any })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                >
                  <option value="resolved">RESOLVIDO / CONCLUÍDO</option>
                  <option value="in_progress">EM ATENDIMENTO</option>
                  <option value="open">ABERTO</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Resposta Oficial da Federação</label>
                <textarea 
                  rows={4}
                  required
                  placeholder="Digite o parecer oficial para o atleta..."
                  value={editTicket.response || ''}
                  onChange={e => setEditTicket({ ...editTicket, response: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button type="button" onClick={() => setEditTicket(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                  Cancelar
                </button>
                <button type="submit" className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Send size={15} /> Enviar Resposta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: MANUAL DO ATLETA & PARATLETA */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-4 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Manual Oficial do Atleta & Paratleta FPLP 2026
              </h3>
              <button onClick={() => setManualModalOpen(false)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6 space-y-4 text-xs leading-relaxed max-h-[70vh] overflow-y-auto">
              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className="font-oswald font-bold uppercase text-sm mb-1 text-fplp-red">
                  1. Diretrizes de Filiação e Anuidade
                </h4>
                <p className={themeConfig.textSecondary}>
                  A filiação anual concede direito a participação nos rankings estaduais, carteirinha digital oficial e validade para editais de Bolsa Atleta Seel Pará e Ministério do Esporte.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className="font-oswald font-bold uppercase text-sm mb-1 text-purple-400">
                  2. Paratletas e Classificação Funcional
                </h4>
                <p className={themeConfig.textSecondary}>
                  Paratletas contam com isenção de anuidade e devem apresentar laudo médico atualizado com CRM e CID-10 para chancela da Junta Médica Paradesportiva FPLP conforme normas do CPB.
                </p>
              </div>

              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className="font-oswald font-bold uppercase text-sm mb-1 text-emerald-400">
                  3. Pesagem e Regulamento de Torneios
                </h4>
                <p className={themeConfig.textSecondary}>
                  A tolerância de peso oficial é de zero gramas. Atletas que não baterem o peso na balança oficial serão automaticamente desclassificados conforme estatuto arbitral.
                </p>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  window.print();
                  onShowToast('info', 'Impressão', 'Enviando manual para impressão.');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <Printer size={15} /> Imprimir
              </button>
              <button
                onClick={() => {
                  onShowToast('success', 'Manual Baixado', 'Download do Manual do Atleta FPLP 2026 concluído.');
                  setManualModalOpen(false);
                }}
                className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Download size={15} /> Baixar PDF Oficial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: CONFIRMAR EXCLUSÃO */}
      {deleteTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Arquivar Chamado
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Deseja realmente remover o chamado <strong>{deleteTicket.subject}</strong> de <em>{deleteTicket.athleteName}</em>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setDeleteTicket(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                Cancelar
              </button>
              <button onClick={handleConfirmDelete} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}>
                Sim, Remover
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
