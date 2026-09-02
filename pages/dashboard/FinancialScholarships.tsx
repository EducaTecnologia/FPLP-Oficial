import React, { useState } from 'react';
import { 
  CreditCard, 
  Award, 
  CheckCircle2, 
  Download, 
  QrCode, 
  Copy, 
  Check, 
  FileText, 
  Printer, 
  Share2, 
  ExternalLink,
  ShieldCheck,
  Building2,
  Calendar
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';

interface FinancialScholarshipsProps {
  athlete: AthleteData;
  onOpenShareModal: (title: string, url: string, desc?: string) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const FinancialScholarships: React.FC<FinancialScholarshipsProps> = ({
  athlete,
  onOpenShareModal,
  onShowToast,
  theme
}) => {
  const [copiedPix, setCopiedPix] = useState(false);

  const handleCopyPix = () => {
    navigator.clipboard.writeText('00020126580014br.gov.bcb.pix0136fplp-financeiro-anuidades@fplp.com.br5204000053039865802BR5925FEDERACAO PARAENSE LUTAS6009BELEM62070503***6304E1D2');
    setCopiedPix(true);
    onShowToast('Chave PIX Copiada!', 'Cole no aplicativo do seu banco para transferir.', 'info');
    setTimeout(() => setCopiedPix(false), 2500);
  };

  const handleDownloadQuitacao = () => {
    onShowToast(
      'Certidão de Quitação Emitida',
      'O comprovante oficial de adimplência 2026 foi gerado e baixado com assinatura digital FPLP.',
      'success'
    );
  };

  const handleShareFinance = () => {
    onOpenShareModal(
      `Comprovante de Filiação & Quitação - ${athlete.name}`,
      `https://fplp.com.br/financeiro/${athlete.federationCode}`,
      `Comprovante Oficial de Anuidade e Vínculo Federativo FPLP 2026.`
    );
  };

  return (
    <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
      
      {/* Top Summary Banner */}
      <div className={`p-5 sm:p-7 md:p-8 rounded-3xl border ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}>
        <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 pb-6 border-b ${
          theme === 'dark' ? 'border-white/10' : 'border-slate-200'
        }`}>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase">
                Situação: Regular / Adimplente
              </span>
              <span className="text-xs font-bold text-slate-400">Exercício 2026</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-oswald font-black uppercase tracking-wide mt-1">
              Financeiro, Anuidades &amp; Programa Bolsa Atleta
            </h2>
            <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
              Gestão de taxas federativas, certidões de regularidade e vínculos de patrocínios estaduais (SEEL / CPB)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareFinance}
              className={`p-2.5 rounded-xl transition-colors border ${
                theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title="Compartilhar Certidão"
            >
              <Share2 size={16} />
            </button>
            <button
              onClick={handleDownloadQuitacao}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <Download size={16} />
              <span>Certidão de Quitação (PDF)</span>
            </button>
          </div>
        </div>

        {/* Anuidade Status Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-6">
          <div className={`p-5 rounded-2xl border space-y-2 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Anuidade Federativa 2026</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-oswald font-black text-emerald-600 dark:text-emerald-400">QUITADA</span>
              <span className="text-xs text-slate-400">R$ 180,00</span>
            </div>
            <p className="text-[11px] text-slate-500">Paga via PIX em 10/01/2026 • Autenticação: FPLP-893321</p>
          </div>

          <div className={`p-5 rounded-2xl border space-y-2 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Bolsa Talento Pará (SEEL)</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-oswald font-black text-blue-600 dark:text-blue-400">ATIVA</span>
              <span className="text-xs text-slate-400">Nível Estadual</span>
            </div>
            <p className="text-[11px] text-slate-500">Relatório semestral de rendimento deferido e homologado.</p>
          </div>

          <div className={`p-5 rounded-2xl border space-y-2 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Desconto de Paratleta</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-oswald font-black text-amber-500">50% ISENÇÃO</span>
            </div>
            <p className="text-[11px] text-slate-500">Benefício estatutário da FPLP para todos os paratletas filiados.</p>
          </div>
        </div>
      </div>

      {/* PIX Quick Pay & Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        
        {/* Transaction History (7 cols) */}
        <div className={`lg:col-span-7 p-5 sm:p-7 rounded-3xl border space-y-4 ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div className={`flex items-center justify-between pb-3 border-b ${
            theme === 'dark' ? 'border-white/10' : 'border-slate-200'
          }`}>
            <h3 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
              <CreditCard size={18} className="text-blue-500" />
              <span>Histórico de Pagamentos &amp; Recibos</span>
            </h3>
            <span className="text-xs text-slate-400 font-bold">2024 - 2026</span>
          </div>

          <div className="space-y-3">
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <div>
                <h4 className="text-xs font-bold">Anuidade Oficial Paratleta 2026</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">PIX Instantâneo • 10/01/2026</p>
              </div>
              <div className="text-right flex items-center space-x-3">
                <div>
                  <strong className="text-sm font-bold block text-emerald-600 dark:text-emerald-400">R$ 180,00</strong>
                  <span className="text-[9px] uppercase font-bold text-slate-400">Aprovado</span>
                </div>
                <button
                  onClick={() => window.print()}
                  className={`p-2 rounded-lg border ${
                    theme === 'dark' ? 'bg-white/10 border-white/10 hover:bg-white/20' : 'bg-white border-slate-200 hover:bg-slate-100'
                  }`}
                  title="Imprimir Comprovante"
                >
                  <Printer size={14} />
                </button>
              </div>
            </div>

            <div className={`p-4 rounded-2xl border flex items-center justify-between ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <div>
                <h4 className="text-xs font-bold">Inscrição Open Pará de Para-Jiu-Jitsu 2025</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Cartão de Crédito • 12/10/2025</p>
              </div>
              <div className="text-right flex items-center space-x-3">
                <div>
                  <strong className="text-sm font-bold block text-slate-700 dark:text-slate-300">R$ 90,00</strong>
                  <span className="text-[9px] uppercase font-bold text-slate-400">Pago</span>
                </div>
                <button
                  onClick={() => window.print()}
                  className={`p-2 rounded-lg border ${
                    theme === 'dark' ? 'bg-white/10 border-white/10 hover:bg-white/20' : 'bg-white border-slate-200 hover:bg-slate-100'
                  }`}
                  title="Imprimir Comprovante"
                >
                  <Printer size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* PIX Key & Support (5 cols) */}
        <div className={`lg:col-span-5 p-5 sm:p-7 rounded-3xl border space-y-4 ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <h3 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
            <QrCode size={18} className="text-emerald-500" />
            <span>Chave PIX Oficial FPLP</span>
          </h3>

          <p className="text-xs text-slate-500">
            Para quitação de novas taxas de exames de graduação ou emissão de carteirinhas de segunda via:
          </p>

          <div className={`p-4 rounded-2xl border space-y-3 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="text-[10px] font-mono text-slate-400 block break-all">
              Chave CNPJ: 14.589.982/0001-44 (FPLP)
            </span>

            <button
              onClick={handleCopyPix}
              className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all border ${
                copiedPix
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : theme === 'dark'
                    ? 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                    : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300'
              }`}
            >
              {copiedPix ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedPix ? 'Chave Copiada!' : 'Copiar Chave PIX'}</span>
            </button>
          </div>

          <div className={`p-4 rounded-2xl border text-xs space-y-1 ${
            theme === 'dark' ? 'bg-blue-950/20 border-blue-500/20 text-blue-200' : 'bg-blue-50 border-blue-200 text-blue-900'
          }`}>
            <strong className="block font-bold">Prestação de Contas Bolsa Atleta:</strong>
            <p>Precisa de declaração de participação em torneios para a SEEL/Governo do Estado? Solicite pelo canal de Suporte.</p>
          </div>
        </div>

      </div>

    </div>
  );
};
