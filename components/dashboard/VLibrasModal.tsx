import React, { useState } from 'react';
import { X, Play, RotateCcw, Hand } from 'lucide-react';

interface VLibrasModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const VLibrasModal: React.FC<VLibrasModalProps> = ({
  isOpen,
  onClose,
  theme
}) => {
  const [selectedTerm, setSelectedTerm] = useState('Boas-vindas');
  const [isPlaying, setIsPlaying] = useState(false);

  if (!isOpen) return null;

  const GLOSSARY_TERMS = [
    { term: 'Boas-vindas', desc: 'Sinal oficial de boas-vindas ao Portal da FPLP Pará', duration: '2.5s' },
    { term: 'Para-Jiu-Jitsu', desc: 'Artes Marciais Adaptadas no Pará / Lutas no Solo', duration: '3.0s' },
    { term: 'Classificação Funcional', desc: 'Avaliação médica esportiva de elegibilidade CPB/FPLP', duration: '4.0s' },
    { term: 'Ranking Oficial', desc: 'Tabela de pontuação estadual de paratletas', duration: '2.8s' },
    { term: 'Pesagem e Arbitragem', desc: 'Procedimento oficial de validação em torneios', duration: '3.5s' },
    { term: 'Carteira Digital', desc: 'Credencial eletrônica oficial de paratleta filiado', duration: '2.2s' }
  ];

  const handlePlaySignal = (term: string) => {
    setSelectedTerm(term);
    setIsPlaying(true);
    setTimeout(() => {
      setIsPlaying(false);
    }, 2800);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vlibras-modal-title"
    >
      <div className={`w-full max-w-xl rounded-2xl sm:rounded-3xl shadow-2xl border overflow-hidden flex flex-col ${
        theme === 'contrast' 
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300' 
          : theme === 'dark'
            ? 'bg-[#0B0F19] border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Header */}
        <div className={`p-4 sm:p-5 flex items-center justify-between border-b ${
          theme === 'contrast' 
            ? 'border-yellow-400/30 bg-black' 
            : theme === 'dark' 
              ? 'border-white/10 bg-black/40'
              : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-fplp-blue text-white shadow-md shadow-blue-500/20">
              <Hand size={22} className="animate-bounce" />
            </div>
            <div>
              <h2 id="vlibras-modal-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                Assistente de Tradução em LIBRAS 
                <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold border border-blue-500/20">
                  FPLP Acessível
                </span>
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Língua Brasileira de Sinais aplicada ao Paradesporto Paraense
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
            }`}
            aria-label="Fechar janela de Libras"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* Virtual Avatar Box */}
          <div className={`relative rounded-2xl border p-4 sm:p-6 overflow-hidden flex flex-col items-center justify-center text-center min-h-[200px] ${
            theme === 'contrast' 
              ? 'bg-neutral-950 border-yellow-400' 
              : theme === 'dark'
                ? 'bg-gradient-to-b from-blue-950/40 via-slate-900/60 to-black border-blue-500/20'
                : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="relative mb-3">
              <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 flex items-center justify-center shadow-lg transition-all duration-500 ${
                isPlaying 
                  ? 'border-fplp-red scale-105 shadow-[0_0_20px_rgba(211,47,47,0.5)] animate-pulse' 
                  : 'border-blue-500 shadow-md'
              } ${theme === 'dark' ? 'bg-[#0f172a]' : 'bg-white'}`}>
                <div className="text-center">
                  <Hand size={36} className={`mx-auto mb-1 transition-transform ${isPlaying ? 'rotate-12 scale-110 text-fplp-red' : 'text-blue-500'}`} />
                  <span className="text-[9px] font-black uppercase tracking-wider block">
                    {isPlaying ? 'Sinalizando...' : 'Ícaro LIBRAS'}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Termo em Execução</span>
              <h3 className="text-lg sm:text-xl font-oswald font-black uppercase tracking-wide">
                "{selectedTerm}"
              </h3>
              <p className={`text-xs max-w-sm mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-slate-600'}`}>
                {GLOSSARY_TERMS.find(g => g.term === selectedTerm)?.desc || 'Sinalização oficial padronizada para paratletas.'}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => handlePlaySignal(selectedTerm)}
                disabled={isPlaying}
                className="flex items-center space-x-2 px-4 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white font-bold text-xs rounded-xl uppercase tracking-wider transition-all disabled:opacity-50 shadow-md active:scale-95"
              >
                {isPlaying ? <RotateCcw size={14} className="animate-spin" /> : <Play size={14} fill="currentColor" />}
                <span>{isPlaying ? 'Executando Sinais...' : 'Repetir Sinalização'}</span>
              </button>
            </div>
          </div>

          {/* Quick Signal Directory */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider flex items-center justify-between">
              <span>Glossário Paradesportivo em Libras (FPLP)</span>
              <span className="text-blue-600 dark:text-blue-400">Toque para sinalizar</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {GLOSSARY_TERMS.map((item) => {
                const isActive = selectedTerm === item.term;
                return (
                  <button
                    key={item.term}
                    onClick={() => handlePlaySignal(item.term)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-all ${
                      isActive 
                        ? 'bg-fplp-red text-white font-bold border-fplp-red shadow-sm' 
                        : theme === 'dark'
                          ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="block font-bold leading-tight truncate">{item.term}</span>
                    <span className={`text-[9px] block mt-0.5 ${isActive ? 'text-white/80' : 'text-slate-400'}`}>{item.duration}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t flex items-center justify-between text-xs ${
          theme === 'dark' ? 'border-white/10 bg-black/40 text-gray-400' : 'border-slate-200 bg-slate-50 text-slate-500'
        }`}>
          <span className="text-[11px]">Compatível com o dicionário de LIBRAS da Federação.</span>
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
