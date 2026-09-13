import React, { useState } from 'react';
import { 
  X, 
  QrCode, 
  ShieldCheck, 
  Printer, 
  Copy, 
  Check, 
  Share2,
  Sparkles, 
  Award,
  Download
} from 'lucide-react';
import { LOGO_URL } from '../../constants';
import { AthleteData } from '../../data/mockAthleteData';

interface AthleteDigitalCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  athlete: AthleteData;
  theme: 'light' | 'dark' | 'contrast';
  onShare?: () => void;
}

export const AthleteDigitalCardModal: React.FC<AthleteDigitalCardModalProps> = ({
  isOpen,
  onClose,
  athlete,
  theme,
  onShare
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyValidation = () => {
    const valUrl = `https://fplp.com.br/validar-carteira?code=${athlete.federationCode}&token=AUTH2026-PARADESPORTO`;
    navigator.clipboard.writeText(valUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="carteira-digital-title"
    >
      <div className={`w-full max-w-xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-auto flex flex-col ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#090D16] border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Top Header */}
        <div className={`p-4 sm:p-5 flex items-center justify-between border-b ${
          theme === 'contrast'
            ? 'border-yellow-400/30 bg-black'
            : theme === 'dark'
              ? 'border-white/10 bg-black/50'
              : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-fplp-red text-white shadow-md shadow-red-900/30">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h2 id="carteira-digital-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                Carteira Digital do Paratleta
                <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black border border-emerald-500/20 uppercase">
                  Válida • 2026
                </span>
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Credencial Oficial de Competição &amp; Pesagem FPLP
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
            }`}
            aria-label="Fechar carteira digital"
          >
            <X size={20} />
          </button>
        </div>

        {/* Card Body - PVC Badge Style */}
        <div className="p-4 sm:p-7 space-y-5 flex flex-col items-center">
          
          {/* Printable Identity Card */}
          <div 
            id="fplp-athlete-id-card"
            className="w-full rounded-2xl p-5 sm:p-6 relative overflow-hidden bg-gradient-to-br from-[#0c1938] via-[#081024] to-[#040812] border-2 border-blue-400/30 shadow-[0_15px_35px_rgba(0,0,0,0.4)] text-white"
          >
            {/* Holographic Accents */}
            <div className="absolute -right-16 -bottom-16 w-56 h-56 bg-fplp-red/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -left-16 -top-16 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 relative z-10">
              <div className="flex items-center space-x-2.5">
                <img 
                  src={LOGO_URL} 
                  alt="FPLP" 
                  className="h-10 sm:h-11 w-auto object-contain drop-shadow" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-oswald font-black text-xs sm:text-sm uppercase tracking-wider text-white leading-none">
                    FPLP • PARÁ
                  </h3>
                  <span className="text-[8px] sm:text-[9px] font-bold text-gray-300 uppercase tracking-widest block mt-0.5">
                    Federação Paraense de Lutas e Paradesportos
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[9px] font-black uppercase tracking-wider">
                  Filiado Ativo
                </span>
                <span className="block text-[8px] font-mono text-gray-400 mt-0.5 font-bold">
                  2026 / 2027
                </span>
              </div>
            </div>

            {/* Card Content Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
              {/* Photo Column */}
              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="relative">
                  <img 
                    src={athlete.photoUrl} 
                    alt={athlete.name} 
                    className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl border-2 border-fplp-red shadow-md"
                  />
                  <div className="absolute -bottom-1.5 inset-x-0 mx-auto w-max px-2 py-0.5 bg-fplp-red text-white text-[7px] font-black uppercase rounded shadow">
                    PARATLETA
                  </div>
                </div>
                <div className="pt-1">
                  <span className="text-[8px] text-gray-400 uppercase font-bold block">Reg. FPLP</span>
                  <span className="font-mono text-[11px] font-black text-white tracking-tight">{athlete.federationCode}</span>
                </div>
              </div>

              {/* Data Column */}
              <div className="sm:col-span-2 space-y-2 text-left">
                <div>
                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wider block">Nome do Paratleta</span>
                  <h4 className="text-sm sm:text-base font-oswald font-black uppercase text-white leading-tight">
                    {athlete.name}
                  </h4>
                  <span className="text-[11px] text-fplp-red font-bold">{athlete.nickname}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-white/10 text-[11px]">
                  <div>
                    <span className="text-[8px] font-bold text-gray-400 uppercase block">Modalidade Principal</span>
                    <span className="font-bold text-gray-200 truncate block">Para-Jiu-Jitsu / Karatê</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-bold text-gray-400 uppercase block">Graduação</span>
                    <span className="font-bold text-gray-200">Faixa Marrom (PJ)</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-bold text-gray-400 uppercase block">Classe Funcional</span>
                    <span className="font-black text-blue-400">PJ2 / K30 (Fixa)</span>
                  </div>
                  <div>
                    <span className="text-[8px] font-bold text-gray-400 uppercase block">Tipo Sanguíneo</span>
                    <span className="font-bold text-red-400">{athlete.emergencyInfo.bloodType}</span>
                  </div>
                </div>

                <div className="pt-1 border-t border-white/10">
                  <span className="text-[8px] font-bold text-gray-400 uppercase block">Clube / CT Filiado</span>
                  <span className="text-[11px] font-bold text-gray-300 truncate block">{athlete.club}</span>
                </div>
              </div>
            </div>

            {/* QR Code Validation Footer */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between relative z-10 bg-black/40 -mx-5 sm:-mx-6 -mb-5 sm:-mb-6 px-5 py-3">
              <div className="flex items-center space-x-2.5">
                <div className="bg-white p-1 rounded-md shadow-xs">
                  <QrCode size={36} className="text-black" />
                </div>
                <div>
                  <span className="text-[9px] font-black uppercase text-white tracking-wider block">
                    Validação em Tempo Real
                  </span>
                  <span className="text-[8px] text-gray-400 font-mono">
                    Token: AUTH-2026-FPLP-SECURE
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[8px] font-bold text-gray-400 uppercase block">Emitido por</span>
                <span className="text-[9px] font-black text-fplp-red uppercase">FPLP Sistemas</span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="w-full flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              onClick={handleCopyValidation}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                theme === 'dark' 
                  ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
            >
              {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
              <span>{copied ? 'Link Copiado!' : 'Copiar Link'}</span>
            </button>

            {onShare && (
              <button
                onClick={onShare}
                className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  theme === 'dark' 
                    ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                }`}
              >
                <Share2 size={15} />
                <span>Compartilhar</span>
              </button>
            )}

            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 px-4 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <Printer size={15} />
              <span>Imprimir Carteira</span>
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className={`p-4 border-t flex items-center justify-between text-xs ${
          theme === 'dark' ? 'border-white/10 bg-black/60 text-gray-400' : 'border-slate-200 bg-slate-50 text-slate-500'
        }`}>
          <span className="text-[11px] max-w-[80%]">Apresente esta carteira junto com documento com foto nas pesagens oficiais.</span>
          <button 
            onClick={onClose}
            className={`px-3.5 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors ${
              theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            }`}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
