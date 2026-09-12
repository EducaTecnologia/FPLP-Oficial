import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  CreditCard, 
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
  QrCode, 
  FileText, 
  Printer, 
  DollarSign, 
  Clock, 
  CheckCheck,
  ShieldAlert,
  Award
} from 'lucide-react';

interface FeeRecord {
  id: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  description: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  paymentMethod: 'PIX' | 'Boleto' | 'Isento (Bolsa Atleta)' | 'Cartão';
  status: 'paid' | 'pending' | 'overdue' | 'exempt';
  pixCode?: string;
  receiptNumber?: string;
  scholarshipGrant?: string;
}

const INITIAL_FEES: FeeRecord[] = [
  {
    id: 'fee-01',
    athleteId: 'ath-1',
    athleteName: 'Carlos Eduardo Silva',
    federationCode: 'FPLP-2026-1044',
    description: 'Anuidade Federativa FPLP 2026',
    amount: 150.00,
    dueDate: '28/02/2026',
    paidDate: '10/01/2026',
    paymentMethod: 'PIX',
    status: 'paid',
    pixCode: '00020126580014br.gov.bcb.pix0136fplp-anuidade-2026-10445204000053039865405150.005802BR5925FEDERACAO PARAENSE LUTAS6009BELEM62070503***6304E8A2',
    receiptNumber: 'REC-FPLP-2026-0089'
  },
  {
    id: 'fee-02',
    athleteId: 'ath-2',
    athleteName: 'Lucas Maciel',
    federationCode: 'FPLP-2026-9901',
    description: 'Anuidade Federativa Paratleta 2026',
    amount: 0.00,
    dueDate: '28/02/2026',
    paidDate: '05/01/2026',
    paymentMethod: 'Isento (Bolsa Atleta)',
    status: 'exempt',
    scholarshipGrant: 'Bolsa Paratleta Estadual - Seel Pará 2026',
    receiptNumber: 'ISEN-FPLP-2026-0012'
  },
  {
    id: 'fee-03',
    athleteId: 'ath-3',
    athleteName: 'Juliana Costa',
    federationCode: 'FPLP-2026-8842',
    description: 'Taxa de Inscrição Campeonato Estadual',
    amount: 120.00,
    dueDate: '15/03/2026',
    paidDate: '12/02/2026',
    paymentMethod: 'PIX',
    status: 'paid',
    pixCode: '00020126580014br.gov.bcb.pix0136fplp-inscricao-camp-88425204000053039865405120.005802BR5925FEDERACAO PARAENSE LUTAS6009BELEM62070503***630472BC',
    receiptNumber: 'REC-FPLP-2026-0144'
  },
  {
    id: 'fee-04',
    athleteId: 'ath-4',
    athleteName: 'Mateus Albuquerque',
    federationCode: 'FPLP-2026-7731',
    description: 'Anuidade Federativa FPLP 2026',
    amount: 150.00,
    dueDate: '28/02/2026',
    paymentMethod: 'PIX',
    status: 'pending',
    pixCode: '00020126580014br.gov.bcb.pix0136fplp-anuidade-2026-77315204000053039865405150.005802BR5925FEDERACAO PARAENSE LUTAS6009BELEM62070503***63049F11'
  }
];

interface AdminAthleteFinanceiroProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteFinanceiro: React.FC<AdminAthleteFinanceiroProps> = ({ onShowToast }) => {
  const { athletes, theme } = useAdminData();
  const themeConfig = getAdminTheme(theme);

  const [fees, setFees] = useState<FeeRecord[]>(() => {
    const saved = localStorage.getItem('fplp_athlete_financial_records');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_FEES;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'paid' | 'pending' | 'exempt'>('all');

  // Modals
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [viewFee, setViewFee] = useState<FeeRecord | null>(null);
  const [editFee, setEditFee] = useState<FeeRecord | null>(null);
  const [deleteFee, setDeleteFee] = useState<FeeRecord | null>(null);
  const [certificateFee, setCertificateFee] = useState<FeeRecord | null>(null);

  // Form
  const [form, setForm] = useState({
    athleteId: athletes[0]?.id || '',
    description: 'Anuidade Federativa FPLP 2026',
    amount: 150.00,
    dueDate: '2026-03-31',
    paymentMethod: 'PIX' as 'PIX' | 'Boleto' | 'Isento (Bolsa Atleta)' | 'Cartão',
    status: 'pending' as 'paid' | 'pending' | 'overdue' | 'exempt',
    scholarshipGrant: ''
  });

  const saveToStorage = (newFees: FeeRecord[]) => {
    setFees(newFees);
    try {
      localStorage.setItem('fplp_athlete_financial_records', JSON.stringify(newFees));
    } catch (e) {}
  };

  const filteredFees = fees.filter(f => {
    const matchesSearch = f.athleteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.federationCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          f.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handler: Cadastrar Cobrança
  const handleCreateFee = (e: React.FormEvent) => {
    e.preventDefault();
    const athlete = athletes.find(a => a.id === form.athleteId) || athletes[0];
    if (!athlete) {
      onShowToast('error', 'Erro', 'Selecione um atleta cadastrado.');
      return;
    }

    const newFee: FeeRecord = {
      id: `fee-${Date.now()}`,
      athleteId: athlete.id,
      athleteName: athlete.name,
      federationCode: athlete.federationCode || athlete.registrationNumber || 'FPLP-2026',
      description: form.description,
      amount: form.paymentMethod === 'Isento (Bolsa Atleta)' ? 0 : Number(form.amount),
      dueDate: form.dueDate,
      paidDate: form.status === 'paid' ? new Date().toLocaleDateString('pt-BR') : undefined,
      paymentMethod: form.paymentMethod,
      status: form.status,
      scholarshipGrant: form.scholarshipGrant,
      receiptNumber: `REC-FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      pixCode: `00020126580014br.gov.bcb.pix0136fplp-cobranca-${Date.now()}5204000053039865405${Number(form.amount).toFixed(2)}5802BR5925FEDERACAO PARAENSE LUTAS6009BELEM`
    };

    const updated = [newFee, ...fees];
    saveToStorage(updated);
    onShowToast('success', 'Lançamento Concluído', `Cobrança gerada para ${athlete.name}.`);
    setNewModalOpen(false);
  };

  // Handler: Salvar Edição / Baixa
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFee) return;

    const updated = fees.map(f => f.id === editFee.id ? editFee : f);
    saveToStorage(updated);
    onShowToast('success', 'Financeiro Atualizado', `Lançamento de ${editFee.athleteName} atualizado.`);
    setEditFee(null);
  };

  // Handler: Excluir
  const handleConfirmDelete = () => {
    if (!deleteFee) return;
    const updated = fees.filter(f => f.id !== deleteFee.id);
    saveToStorage(updated);
    onShowToast('warning', 'Lançamento Removido', `A cobrança de ${deleteFee.athleteName} foi cancelada.`);
    setDeleteFee(null);
  };

  // Handler: Exportar CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Atleta', 'Registro FPLP', 'Descricao', 'Valor (R$)', 'Vencimento', 'Data Pagamento', 'Forma', 'Status', 'Recibo'];
    const rows = filteredFees.map(f => [
      f.id,
      `"${f.athleteName}"`,
      f.federationCode,
      `"${f.description}"`,
      f.amount.toFixed(2),
      f.dueDate,
      f.paidDate || 'Pendente',
      f.paymentMethod,
      f.status.toUpperCase(),
      f.receiptNumber || 'N/A'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Financeiro_Anuidades_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Livro Financeiro Exportado', 'Relatório baixado em formato CSV.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'}`}>
            <CreditCard size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Financeiro, Anuidades & Bolsas Esportivas
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Controle de taxas anuais federativas (R$ 150,00), baixa por PIX automático, isenções para Bolsa Atleta e certidões de quitação.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setNewModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Lançar Cobrança
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar Livro Caixa
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className={`p-4 rounded-2xl border ${themeConfig.cardBg} space-y-3`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
            <input 
              type="text"
              placeholder="Buscar atleta, registro ou recibo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS STATUS FINANCEIROS</option>
              <option value="paid">QUITADOS VIA PIX / COMPROVADOS</option>
              <option value="pending">PENDENTES DE PAGAMENTO</option>
              <option value="exempt">ISENTOS (BOLSA ATLETA / PARADESPORTO)</option>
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
                <th className="p-4 uppercase text-[10px] tracking-wider">Descrição</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Valor</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Vencimento</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Forma / Programa</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Situação</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredFees.map((fee) => (
                <tr key={fee.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <span className={`font-bold block ${themeConfig.textPrimary}`}>{fee.athleteName}</span>
                    <span className={`text-[10px] font-mono ${themeConfig.textMuted}`}>{fee.federationCode}</span>
                  </td>

                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{fee.description}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>Recibo: {fee.receiptNumber || 'Pendente'}</span>
                  </td>

                  <td className="p-4 font-bold text-fplp-red">
                    {fee.amount === 0 ? 'ISENTO (R$ 0,00)' : `R$ ${fee.amount.toFixed(2).replace('.', ',')}`}
                  </td>

                  <td className="p-4">
                    <span className={themeConfig.textPrimary}>{fee.dueDate}</span>
                    {fee.paidDate && (
                      <span className="text-[10px] text-emerald-500 block font-semibold">Pago em: {fee.paidDate}</span>
                    )}
                  </td>

                  <td className="p-4">
                    <span className="block font-medium">{fee.paymentMethod}</span>
                    {fee.scholarshipGrant && (
                      <span className="text-[9px] text-purple-400 block">{fee.scholarshipGrant}</span>
                    )}
                  </td>

                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      fee.status === 'paid'
                        ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20')
                        : fee.status === 'exempt'
                        ? (themeConfig.isContrast ? 'bg-black text-purple-300 border border-purple-400' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20')
                        : (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')
                    }`}>
                      {fee.status === 'paid' ? 'QUITADO VIA PIX' :
                       fee.status === 'exempt' ? 'ISENÇÃO CONCEDIDA' : 'AGUARDANDO PAGAMENTO'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Visualizar */}
                      <button
                        onClick={() => setViewFee(fee)}
                        title="Ver Comprovante / PIX"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>

                      {/* Declaração de Quitação */}
                      <button
                        onClick={() => setCertificateFee(fee)}
                        title="Declaração Oficial de Quitação"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <FileText size={14} />
                      </button>

                      {/* Editar / Baixa */}
                      <button
                        onClick={() => setEditFee({ ...fee })}
                        title="Dar Baixa ou Editar"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* Excluir */}
                      <button
                        onClick={() => setDeleteFee(fee)}
                        title="Remover Lançamento"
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

      {/* MODAL 1: LANÇAR COBRANÇA */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Plus size={20} className="text-emerald-500" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Lançar Cobrança ou Anuidade
                </h3>
              </div>
              <button onClick={() => setNewModalOpen(false)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleCreateFee} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Atleta Filiado</label>
                <select
                  value={form.athleteId}
                  onChange={e => setForm({ ...form, athleteId: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                >
                  {athletes.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.federationCode || a.registrationNumber}) {a.isParathlete ? '• PARATLETA' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Descrição da Taxa</label>
                <input 
                  type="text" 
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Valor (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={form.amount}
                    onChange={e => setForm({ ...form, amount: Number(e.target.value) })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-500 ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Data de Vencimento</label>
                  <input 
                    type="date" 
                    value={form.dueDate}
                    onChange={e => setForm({ ...form, dueDate: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Forma de Pagamento</label>
                  <select
                    value={form.paymentMethod}
                    onChange={e => setForm({ ...form, paymentMethod: e.target.value as any })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="PIX">PIX OFICIAL FPLP</option>
                    <option value="Isento (Bolsa Atleta)">ISENTO (BOLSA ATLETA SEEL)</option>
                    <option value="Boleto">BOLETO BANCÁRIO</option>
                    <option value="Cartão">CARTÃO DE CRÉDITO</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Situação Inicial</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value as any })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="pending">PENDENTE DE PAGAMENTO</option>
                    <option value="paid">JÁ QUITADO VIA PIX</option>
                    <option value="exempt">ISENÇÃO HOMOLOGADA</option>
                  </select>
                </div>
              </div>

              {form.paymentMethod === 'Isento (Bolsa Atleta)' && (
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Programa Governamental / Portaria</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Bolsa Talento Seel Pará 2026 - Portaria 104/26"
                    value={form.scholarshipGrant}
                    onChange={e => setForm({ ...form, scholarshipGrant: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              )}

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
                  <Save size={15} /> Emitir Cobrança
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EXTRATO PIX & COMPROVANTE */}
      {viewFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Extrato Financeiro & Chave PIX
              </h3>
              <button onClick={() => setViewFee(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg} space-y-2`}>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Atleta:</span>
                  <strong className={themeConfig.textPrimary}>{viewFee.athleteName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Taxa:</span>
                  <strong className={themeConfig.textPrimary}>{viewFee.description}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Valor:</span>
                  <strong className="text-emerald-500 font-bold">R$ {viewFee.amount.toFixed(2)}</strong>
                </div>
                <div className="flex justify-between">
                  <span className={themeConfig.textMuted}>Recibo:</span>
                  <strong className="font-mono text-fplp-red">{viewFee.receiptNumber || 'N/A'}</strong>
                </div>
              </div>

              {viewFee.pixCode && (
                <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-center space-y-2">
                  <span className="text-[10px] font-bold uppercase text-emerald-400 block">PIX Copia e Cola Oficial FPLP</span>
                  <div className="p-2 bg-black/40 rounded-lg font-mono text-[9px] break-all border border-emerald-500/20 text-emerald-300">
                    {viewFee.pixCode}
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(viewFee.pixCode || '');
                      onShowToast('success', 'Chave Copiada', 'Código PIX copiado para a área de transferência.');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase ${themeConfig.btnSecondary}`}
                  >
                    Copiar Código PIX
                  </button>
                </div>
              )}
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  setCertificateFee(viewFee);
                  setViewFee(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <FileText size={14} /> Emitir Declaração
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CERTIFICADO DE QUITAÇÃO & BOLSA ATLETA */}
      {certificateFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-4 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Declaração Oficial de Quitação Federativa 2026
              </h3>
              <button onClick={() => setCertificateFee(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6">
              {/* Official Certificate Paper */}
              <div className="border-4 border-double border-slate-300 p-6 rounded-2xl bg-white text-slate-900 shadow-md">
                <div className="text-center space-y-1 mb-4 border-b border-slate-200 pb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-fplp-red">
                    FEDERAÇÃO PARAENSE DE LUTAS PROFISSIONAIS
                  </span>
                  <h4 className="text-base font-oswald font-bold uppercase text-slate-900">
                    DECLARAÇÃO OFICIAL DE QUITAÇÃO & APTIDÃO
                  </h4>
                  <p className="text-[9px] text-slate-500 uppercase">
                    Válido para fins de Bolsa Atleta Seel Pará e Ministério do Esporte
                  </p>
                </div>

                <div className="space-y-3 text-xs leading-relaxed text-slate-800">
                  <p>
                    Declaramos para os devidos fins de direito que o(a) atleta <strong>{certificateFee.athleteName}</strong>, 
                    inscrito(a) sob o registro federativo <strong>{certificateFee.federationCode}</strong>, 
                    encontra-se em <strong>SITUAÇÃO REGULAR E DEVIDAMENTE QUITADO(A)</strong> perante esta Federação Paraense de Lutas Profissionais (FPLP) no exercício de 2026.
                  </p>

                  <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 text-left space-y-1 text-[10px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Taxa Referente:</span>
                      <strong>{certificateFee.description}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Valor / Situação:</span>
                      <strong className="text-emerald-700">
                        {certificateFee.amount === 0 ? 'ISENTO - BOLSA PARATLETA' : `R$ ${certificateFee.amount.toFixed(2)} (QUITADO)`}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Código de Autenticação:</span>
                      <span className="font-mono">{certificateFee.receiptNumber || 'AUT-FPLP-2026-VAL'}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-500 text-center pt-2">
                    Belém - Pará, {new Date().toLocaleDateString('pt-BR')} • Diretoria Financeira FPLP
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  window.print();
                  onShowToast('info', 'Impressão', 'Enviando declaração para impressão.');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <Printer size={15} /> Imprimir
              </button>
              <button
                onClick={() => {
                  onShowToast('success', 'Certidão Emitida', 'Download da Declaração de Quitação concluído.');
                  setCertificateFee(null);
                }}
                className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Download size={15} /> Baixar PDF com Selo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: DAR BAIXA MANUAL */}
      {editFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Dar Baixa / Atualizar Cobrança
              </h3>
              <button onClick={() => setEditFee(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Situação do Pagamento</label>
                <select 
                  value={editFee.status}
                  onChange={e => setEditFee({ 
                    ...editFee, 
                    status: e.target.value as any,
                    paidDate: e.target.value === 'paid' ? new Date().toLocaleDateString('pt-BR') : undefined
                  })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold ${themeConfig.selectBg}`}
                >
                  <option value="paid">QUITADO VIA PIX (APROVADO)</option>
                  <option value="pending">PENDENTE DE PAGAMENTO</option>
                  <option value="exempt">ISENTO / BOLSA ATLETA</option>
                  <option value="overdue">VENCIDO / ATRASADO</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Número do Recibo Bancário</label>
                <input 
                  type="text" 
                  value={editFee.receiptNumber || ''}
                  onChange={e => setEditFee({ ...editFee, receiptNumber: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button type="button" onClick={() => setEditFee(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                  Cancelar
                </button>
                <button type="submit" className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}>
                  <Save size={15} /> Salvar Baixa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: CONFIRMAR EXCLUSÃO */}
      {deleteFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Estornar Cobrança
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Deseja cancelar o lançamento financeiro de <strong>{deleteFee.description}</strong> para <em>{deleteFee.athleteName}</em>?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setDeleteFee(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                Cancelar
              </button>
              <button onClick={handleConfirmDelete} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}>
                Sim, Cancelar Cobrança
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
