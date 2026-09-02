import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  message: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const bgStyles = {
    success: 'bg-emerald-950/90 border-emerald-500 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    warning: 'bg-amber-950/90 border-amber-500 text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    info: 'bg-blue-950/90 border-blue-500 text-blue-100 shadow-[0_0_20px_rgba(59,130,246,0.3)]',
    error: 'bg-red-950/90 border-red-500 text-red-100 shadow-[0_0_20px_rgba(239,68,68,0.3)]',
  };

  const icons = {
    success: <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />,
    warning: <AlertTriangle size={20} className="text-amber-400 shrink-0" />,
    info: <Info size={20} className="text-blue-400 shrink-0" />,
    error: <AlertTriangle size={20} className="text-red-400 shrink-0" />,
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 max-w-sm w-full animate-in slide-in-from-bottom-5 fade-in duration-300 pointer-events-auto"
      role="alert"
      aria-live="assertive"
    >
      <div className={`p-4 rounded-xl border backdrop-blur-md flex items-start space-x-3 ${bgStyles[toast.type]}`}>
        {icons[toast.type]}
        <div className="flex-grow">
          <h4 className="font-bold text-sm leading-none mb-1 text-white">{toast.title}</h4>
          <p className="text-xs opacity-90 leading-relaxed">{toast.message}</p>
        </div>
        <button 
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          aria-label="Fechar notificação"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
