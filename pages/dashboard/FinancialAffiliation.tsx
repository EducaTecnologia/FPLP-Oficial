import React, { useState } from 'react';
import { 
  CreditCard, 
  QrCode, 
  CheckCircle2, 
  Clock, 
  Download, 
  Copy, 
  Check, 
  DollarSign, 
  Building, 
  FileText, 
  Upload, 
  Plus, 
  Sparkles,
  Award
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';

interface FinancialAffiliationProps {
  athlete: AthleteData;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  highContrast: boolean;
}

export const FinancialAffiliation: React.FC<FinancialAffiliationProps> = ({
  athlete,
  onShowToast,
  highContrast
}) => {
  const [activeTab, setActiveTab] = useState<'anuidade' | 'patrocinios'>('anuidade');
  const [copiedPix, setCopiedPix] = useState(false);
  const [showPixModal, setShowPixModal] = useState(false);

  const samplePixKey = "00020126580014BR.GOV.BCB.PIX0136fplp-pagamentos@fplp.com.br520400005303986540590.005802BR5925FEDERACAO PARAENSE LUTAS6005BELEM62070503***6304E8A2";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(samplePixKey);
    setCopiedPix(true);
    setTimeout(() => setCopiedPix(false), 2500);
    onShowToast('Código PIX Copiado', 'Cole no app do seu banco para pagamento instantâneo.', 'success');
  };

  const handleUploadReport = () => {
    onShowToast(
      'Prestação de Contas Enviada',
      'O relatório trimestral de prestação de contas do Bolsa Atleta SEEL foi protocolado com sucesso.',
      'success'
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Tab Selectors */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-black/40 border border-white/10">
        <button
          onClick={() => setActiveTab('anuidade')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'anuidade'
              ? 'bg-fplp-red text-white shadow-lg shadow-red-950/50'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <CreditCard size={16} />
          <span>Anuidade &amp; Histórico Financeiro</span>
        </button>

        <button
          onClick={() => setActiveTab('patrocinios')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'patrocinios'
              ? 'bg-fplp-red text-white shadow-lg shadow-red-950/50'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Award size={16} />
          <span>Gestão de Bolsas &amp; Patrocínios</span>
        </button>
      </div>

      {/* TAB 1: ANUIDADE & TRANSAÇÕES */}
      {activeTab === 'anuidade' && (
        <div className="space-y-6">
          
          {/* Status Card */}
          <div className={`p-6 sm:p-8 rounded-3xl border ${
            highContrast ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-[#0B1020] border-white/15 text-white shadow-xl'
          }`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">Situação Financeira Oficial</span>
                  <h3 className="text-2xl font-oswald font-black uppercase text-white">Anuidade 2026 Quitada</h3>
                  <p className="text-xs text-gray-400">Filiação vigente até 31 de Dezembro de 2026</p>
                </div>
              </div>

              <button
                onClick={() => setShowPixModal(true)}
                className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
              >
                <QrCode size={16} />
                <span>Pagar Taxa / Gerar PIX</span>
              </button>
            </div>

            {/* Transactions History */}
            <div className="mt-6 space-y-3">
              <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-2">
                Histórico de Pagamentos &amp; Recibos FPLP
              </h4>

              {athlete.transactions.map((tx) => (
                <div 
                  key={tx.id}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-xl ${tx.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                      <CreditCard size={18} />
                    </div>
                    <div>
                      <strong className="text-white block">{tx.description}</strong>
                      <span className="text-gray-400 text-[11px]">Vencimento: {tx.dueDate} {tx.receiptCode && `• ${tx.receiptCode}`}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end sm:self-center">
                    <span className="font-mono font-black text-white text-sm">R$ {tx.amount.toFixed(2)}</span>
                    <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase ${
                      tx.status === 'paid' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {tx.status === 'paid' ? 'Pago' : 'Pendente'}
                    </span>
                    {tx.status === 'paid' && (
                      <button 
                        onClick={() => onShowToast('Download do Recibo', 'Recibo oficial FPLP baixado em PDF.', 'info')}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
                        title="Baixar Comprovante"
                      >
                        <Download size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: GESTÃO DE BOLSAS & PATROCÍNIOS */}
      {activeTab === 'patrocinios' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {athlete.sponsorships.map((sp) => (
              <div 
                key={sp.id}
                className={`p-6 rounded-3xl border flex flex-col justify-between ${
                  highContrast ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-black uppercase border border-blue-500/30">
                      {sp.sponsorType}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase">
                      Bolsa Ativa
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base sm:text-lg font-oswald font-black uppercase text-white">{sp.name}</h4>
                    <p className="text-xs text-gray-400">Vigência: {sp.period}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-bold uppercase">Auxílio Mensal</span>
                    <span className="text-xl font-oswald font-black text-emerald-400">R$ {sp.monthlyAmount.toFixed(2)}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-500/20 text-xs space-y-1">
                    <span className="text-[10px] uppercase font-bold text-blue-300 block">Status de Prestação de Contas</span>
                    <p className="text-gray-300">Próxima entrega obrigatória: <strong>{sp.nextReportDeadline}</strong></p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={handleUploadReport}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
                  >
                    <Upload size={15} />
                    <span>Anexar Relatório de Despesas</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PIX Payment Modal */}
      {showPixModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md bg-[#0B1020] border border-white/15 rounded-3xl p-6 shadow-2xl text-white space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-xl bg-fplp-blue text-white">
                  <QrCode size={20} />
                </div>
                <h4 className="text-base font-oswald font-black uppercase">Pagamento Instantâneo PIX</h4>
              </div>
              <button 
                onClick={() => setShowPixModal(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="bg-white p-3 rounded-2xl shadow-xl">
                <QrCode size={180} className="text-black" />
              </div>
              <p className="text-xs text-gray-300">Escaneie o QR Code no aplicativo do seu banco</p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-400 block">Chave PIX Copia e Cola</label>
              <div className="flex items-center space-x-2">
                <input 
                  type="text" 
                  readOnly 
                  value={samplePixKey} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-mono text-gray-300 outline-none truncate"
                />
                <button
                  onClick={handleCopyPix}
                  className="px-3 py-2 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold shrink-0"
                >
                  {copiedPix ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setShowPixModal(false)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold uppercase"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
