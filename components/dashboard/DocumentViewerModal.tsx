import React from 'react';
import { 
  X, 
  Download, 
  Printer, 
  Share2, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Calendar, 
  UserCheck, 
  QrCode,
  Sparkles
} from 'lucide-react';
import { MedicalDocument } from '../../types';
import { LOGO_URL } from '../../constants';

interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: MedicalDocument | null;
  athleteName: string;
  federationCode: string;
  onShare?: (doc: MedicalDocument) => void;
  onPrint?: () => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  isOpen,
  onClose,
  document,
  athleteName,
  federationCode,
  onShare,
  onPrint,
  theme
}) => {
  if (!isOpen || !document) return null;

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-viewer-title"
    >
      <div className={`w-full max-w-3xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0b1020] border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Top Header Bar */}
        <div className={`p-4 sm:p-5 flex items-center justify-between border-b ${
          theme === 'contrast'
            ? 'border-yellow-400/30 bg-black'
            : theme === 'dark'
              ? 'border-white/10 bg-black/40'
              : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 border border-blue-500/20">
              <FileText size={22} />
            </div>
            <div>
              <h2 id="doc-viewer-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide">
                Visualização do Laudo Oficial
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Documento Digital Homologado • Federação Paraense de Lutas
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className={`p-2 rounded-xl transition-colors ${
                theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-200 text-slate-700'
              }`}
              title="Imprimir laudo"
              aria-label="Imprimir laudo"
            >
              <Printer size={18} />
            </button>
            {onShare && (
              <button
                onClick={() => onShare(document)}
                className={`p-2 rounded-xl transition-colors ${
                  theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-200 text-slate-700'
                }`}
                title="Compartilhar documento"
                aria-label="Compartilhar laudo"
              >
                <Share2 size={18} />
              </button>
            )}
            <button
              onClick={onClose}
              className={`p-2 rounded-xl transition-colors ${
                theme === 'dark' ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`}
              aria-label="Fechar visualizador"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Document Simulation Sheet */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1">
          <div className={`w-full max-w-2xl mx-auto rounded-2xl border p-6 sm:p-8 relative shadow-md ${
            theme === 'contrast'
              ? 'bg-black border-yellow-400'
              : theme === 'dark'
                ? 'bg-[#0f172a] border-white/10'
                : 'bg-white border-slate-200 shadow-slate-200/50'
          }`}>
            
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <img src={LOGO_URL} alt="FPLP" className="w-80 h-80 object-contain" referrerPolicy="no-referrer" />
            </div>

            {/* Document Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-dashed border-slate-300 dark:border-slate-700 relative z-10">
              <div className="flex items-center space-x-3 text-center sm:text-left">
                <img src={LOGO_URL} alt="FPLP" className="h-14 w-auto object-contain" referrerPolicy="no-referrer" />
                <div>
                  <h3 className="font-oswald font-black text-sm uppercase tracking-wider text-fplp-red">
                    FPLP • PARÁ
                  </h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Comissão Médica e Classificação Paradesportiva
                  </p>
                </div>
              </div>

              <div className="text-center sm:text-right">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase border border-emerald-500/20">
                  <CheckCircle2 size={12} /> {document.status === 'approved' ? 'HOMOLOGADO' : 'EM ANÁLISE'}
                </span>
                <span className="block text-[10px] text-slate-400 mt-1 font-mono">
                  ID: {document.id.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Document Title & Meta */}
            <div className="py-6 space-y-4 relative z-10">
              <div className="text-center">
                <span className="text-[10px] font-black uppercase text-fplp-red tracking-wider">
                  {document.category}
                </span>
                <h4 className="text-xl sm:text-2xl font-oswald font-black uppercase mt-1 leading-tight">
                  {document.title}
                </h4>
              </div>

              {/* Data Card Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 text-xs">
                <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Paratleta Titular</span>
                  <strong className="text-sm font-bold block">{athleteName}</strong>
                  <span className="text-[10px] text-slate-500 font-mono">Registro FPLP: {federationCode}</span>
                </div>

                <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Médico / Avaliador Responsável</span>
                  <strong className="text-sm font-bold block">{document.crmOrDoctor}</strong>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Assinatura Digital Válida</span>
                </div>

                <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Data de Emissão</span>
                  <div className="flex items-center space-x-1.5 font-bold">
                    <Calendar size={14} className="text-blue-500" />
                    <span>{document.issueDate}</span>
                  </div>
                </div>

                <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                  <span className="text-[10px] font-black uppercase text-slate-400 block mb-0.5">Validade do Laudo</span>
                  <strong className="text-sm font-bold text-blue-600 dark:text-blue-400">{document.expiryDate}</strong>
                </div>
              </div>

              {/* Certification Statement */}
              <div className={`p-4 rounded-xl text-xs leading-relaxed border ${
                theme === 'dark' ? 'bg-blue-950/20 border-blue-500/20 text-blue-200' : 'bg-blue-50 border-blue-100 text-blue-900'
              }`}>
                <p className="font-medium">
                  Certificamos para os devidos fins regulamentares que o paratleta acima qualificado encontra-se com parecer de aptidão esportiva regular e laudo de classificação funcional arquivado nos registros oficiais da <strong>Federação Paraense de Lutas e Paradesportos (FPLP)</strong>, em plena conformidade com as diretrizes do Comitê Paralímpico Brasileiro (CPB).
                </p>
              </div>

              {/* Digital Seal & QR Code */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-white rounded-lg shadow-sm border border-slate-200">
                    <QrCode size={40} className="text-black" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider block">Autenticação ICP-Brasil</span>
                    <span className="text-[9px] font-mono text-slate-400 block">HASH: 8F2A-99B4-7C10-E59A</span>
                  </div>
                </div>

                <div className="text-center sm:text-right">
                  <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold justify-center sm:justify-end">
                    <ShieldCheck size={16} />
                    <span>Certificado Criptografado</span>
                  </div>
                  <span className="text-[9px] text-slate-400">Arquivo: {document.fileSize}</span>
                  {document.fileUrl ? (
                    <a
                      href={document.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex text-[10px] font-bold text-fplp-blue hover:underline"
                    >
                      Abrir arquivo original
                    </a>
                  ) : null}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className={`p-4 sm:p-5 border-t flex flex-wrap items-center justify-between gap-3 ${
          theme === 'contrast'
            ? 'border-yellow-400/30 bg-black'
            : theme === 'dark'
              ? 'border-white/10 bg-black/40'
              : 'border-slate-200 bg-slate-50'
        }`}>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Documento aceito em todas as pesagens oficiais da temporada 2026.
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <Printer size={15} />
              <span>Imprimir / Salvar PDF</span>
            </button>
            <button
              onClick={onClose}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
              }`}
            >
              Fechar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
