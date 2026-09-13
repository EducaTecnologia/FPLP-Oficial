import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  MessageCircle, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  shareUrl?: string;
  url?: string;
  description?: string;
  theme: 'light' | 'dark' | 'contrast';
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  title,
  shareUrl,
  url,
  description = 'Compartilhe o link de autenticação e histórico oficial da FPLP.',
  theme
}) => {
  const [copied, setCopied] = useState(false);
  const targetUrl = shareUrl || url || window.location.href;

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url: targetUrl,
        });
      } catch (err) {
        // Share cancelled or not supported
      }
    } else {
      handleCopy();
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title}\n${description}\n${targetUrl}`)}`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className={`w-full max-w-md rounded-2xl sm:rounded-3xl border shadow-2xl p-6 sm:p-7 space-y-5 ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0b1020] border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
              <Share2 size={20} />
            </div>
            <h3 className="text-base font-oswald font-black uppercase tracking-wide">
              {title}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X size={18} />
          </button>
        </div>

        <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
          {description}
        </p>

        {/* URL Box */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-black uppercase text-slate-400 block">Link de Acesso Oficial</label>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              readOnly 
              value={shareUrl}
              className={`flex-1 rounded-xl px-3 py-2 text-xs font-mono outline-none border ${
                theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            />
            <button
              onClick={handleCopy}
              className="px-3.5 py-2 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold transition-all shrink-0 flex items-center gap-1 shadow-sm"
            >
              {copied ? <Check size={14} className="text-emerald-300" /> : <Copy size={14} />}
              <span>{copied ? 'Copiado!' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        {/* Quick Social Shares */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-sm"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={handleNativeShare}
            className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-bold transition-colors shadow-sm"
          >
            <Share2 size={16} />
            <span>Mais Opções</span>
          </button>
        </div>

      </div>
    </div>
  );
};
