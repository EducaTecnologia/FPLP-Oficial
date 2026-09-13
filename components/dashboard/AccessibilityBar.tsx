import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Eye, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sun, 
  Moon, 
  Zap,
  Printer
} from 'lucide-react';

interface AccessibilityBarProps {
  theme: 'light' | 'dark' | 'contrast';
  setTheme: (theme: 'light' | 'dark' | 'contrast') => void;
  fontSizeLevel: number; // -1, 0, 1, 2
  setFontSizeLevel: (val: number | ((prev: number) => number)) => void;
  onOpenVLibras?: () => void;
  activeSectionTitle?: string;
  activeSectionDescription?: string;
  onPrint?: () => void;
}

export const AccessibilityBar: React.FC<AccessibilityBarProps> = ({
  theme,
  setTheme,
  fontSizeLevel,
  setFontSizeLevel,
  onOpenVLibras,
  activeSectionTitle = 'Área do Usuário Paratleta FPLP',
  activeSectionDescription = 'Painel de gestão esportiva, classificação funcional, rankings e documentação oficial da Federação Paraense de Lutas e Paradesportos.',
  onPrint
}) => {
  const [isReading, setIsReading] = useState(false);

  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não possui suporte nativo à síntese de voz.');
      return;
    }

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = `Você está na seção ${activeSectionTitle}. ${activeSectionDescription}. Utilize as abas de navegação ou a barra inferior para acessar rankings, laudos e competições.`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    
    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleZoomIn = () => {
    setFontSizeLevel(prev => Math.min(prev + 1, 2));
  };

  const handleZoomOut = () => {
    setFontSizeLevel(prev => Math.max(prev - 1, -1));
  };

  const handleReset = () => {
    setFontSizeLevel(0);
    setTheme('light');
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsReading(false);
  };

  return (
    <div 
      className={`hidden lg:flex w-full py-1.5 px-3 sm:px-6 transition-colors border-b z-40 text-xs font-semibold items-center justify-between gap-2 ${
        theme === 'contrast'
          ? 'bg-yellow-400 text-black border-black shadow-md' 
          : theme === 'dark'
            ? 'bg-[#080d1a] text-gray-200 border-white/10'
            : 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
      role="region"
      aria-label="Barra de Ferramentas de Acessibilidade WCAG 2.1"
    >
      <div className="flex items-center space-x-2">
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
          theme === 'contrast' 
            ? 'bg-black text-yellow-400' 
            : 'bg-fplp-red text-white'
        }`}>
          WCAG 2.1
        </span>
        <span className="hidden sm:inline text-[11px] font-medium opacity-85">
          Acessibilidade e Temas
        </span>
      </div>

      <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
        
        {/* Theme Toggler Segmented Control */}
        <div className={`flex items-center rounded-lg p-0.5 border ${
          theme === 'contrast' 
            ? 'bg-black/30 border-black' 
            : theme === 'dark'
              ? 'bg-black/40 border-white/10'
              : 'bg-white border-slate-300 shadow-xs'
        }`}>
          {/* Light Theme Button (Default) */}
          <button
            onClick={() => setTheme('light')}
            className={`flex items-center space-x-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
              theme === 'light'
                ? 'bg-fplp-red text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Modo Claro (Padrão)"
            aria-pressed={theme === 'light'}
          >
            <Sun size={12} />
            <span className="hidden xs:inline">Claro</span>
          </button>

          {/* Dark Theme Button */}
          <button
            onClick={() => setTheme('dark')}
            className={`flex items-center space-x-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
              theme === 'dark'
                ? 'bg-fplp-blue text-white shadow-xs'
                : theme === 'contrast'
                  ? 'text-black hover:bg-yellow-300'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Modo Escuro"
            aria-pressed={theme === 'dark'}
          >
            <Moon size={12} />
            <span className="hidden xs:inline">Escuro</span>
          </button>

          {/* High Contrast Button */}
          <button
            onClick={() => setTheme(theme === 'contrast' ? 'light' : 'contrast')}
            className={`flex items-center space-x-1 px-2 py-1 rounded-md text-[10px] font-bold transition-all ${
              theme === 'contrast'
                ? 'bg-black text-yellow-300 font-black shadow-xs'
                : 'text-slate-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/10'
            }`}
            title="Alto Contraste (Amarelo e Preto)"
            aria-pressed={theme === 'contrast'}
          >
            <Zap size={12} />
            <span className="hidden xs:inline">Contraste</span>
          </button>
        </div>

        {/* Leitor de Voz */}
        <button
          onClick={handleSpeak}
          className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg transition-all text-[11px] font-bold ${
            isReading 
              ? 'bg-emerald-600 text-white animate-pulse' 
              : theme === 'contrast' 
                ? 'bg-black text-white hover:bg-neutral-800' 
                : theme === 'dark'
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
          }`}
          title={isReading ? "Pausar leitura em voz alta" : "Ouvir resumo desta página"}
          aria-label={isReading ? "Pausar leitura de voz" : "Ouvir resumo da página"}
        >
          {isReading ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <span className="hidden sm:inline">{isReading ? 'Lendo...' : 'Ouvir Página'}</span>
        </button>

        {/* Ajuste de Fonte */}
        <div className={`flex items-center rounded-lg border overflow-hidden ${
          theme === 'contrast'
            ? 'bg-black border-black'
            : theme === 'dark'
              ? 'bg-black/40 border-white/10 text-white'
              : 'bg-white border-slate-200 text-slate-700 shadow-xs'
        }`}>
          <button
            onClick={handleZoomOut}
            disabled={fontSizeLevel <= -1}
            className={`px-2 py-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors disabled:opacity-30 ${
              theme === 'contrast' ? 'text-black bg-yellow-300 hover:bg-yellow-200' : ''
            }`}
            title="Diminuir tamanho do texto (A-)"
            aria-label="Diminuir texto"
          >
            <ZoomOut size={13} />
          </button>
          <span className={`px-1.5 py-0.5 text-[10px] font-black uppercase ${
            theme === 'contrast' ? 'text-black bg-yellow-400' : ''
          }`}>
            A{fontSizeLevel > 0 ? `+${fontSizeLevel}` : fontSizeLevel < 0 ? fontSizeLevel : ''}
          </span>
          <button
            onClick={handleZoomIn}
            disabled={fontSizeLevel >= 2}
            className={`px-2 py-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors disabled:opacity-30 ${
              theme === 'contrast' ? 'text-black bg-yellow-300 hover:bg-yellow-200' : ''
            }`}
            title="Aumentar tamanho do texto (A+)"
            aria-label="Aumentar texto"
          >
            <ZoomIn size={13} />
          </button>
        </div>

        {/* Print Quick Trigger */}
        <button
          onClick={onPrint || (() => window.print())}
          className={`p-1.5 rounded-lg transition-colors hidden md:inline-flex ${
            theme === 'contrast'
              ? 'bg-black text-yellow-300 hover:bg-neutral-800'
              : theme === 'dark'
                ? 'bg-white/10 text-gray-200 hover:bg-white/20'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs'
          }`}
          title="Imprimir página / comprovante"
          aria-label="Imprimir página"
        >
          <Printer size={13} />
        </button>

        {/* Reset */}
        {(fontSizeLevel !== 0 || theme !== 'light') && (
          <button
            onClick={handleReset}
            className={`p-1.5 rounded-lg hover:opacity-80 transition-opacity ${
              theme === 'contrast' ? 'text-black' : 'text-slate-400 hover:text-slate-700 dark:hover:text-white'
            }`}
            title="Restaurar padrão visual (Modo Claro)"
            aria-label="Restaurar padrão"
          >
            <RotateCcw size={13} />
          </button>
        )}
      </div>
    </div>
  );
};
