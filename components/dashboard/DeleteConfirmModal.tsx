import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  description?: string;
  confirmButtonText?: string;
  theme: 'light' | 'dark' | 'contrast';
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  description,
  confirmButtonText = 'Confirmar Exclusão',
  theme
}) => {
  if (!isOpen) return null;

  const displayMessage = description || message || 'Tem certeza que deseja prosseguir com esta ação?';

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
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-600 border border-red-500/20 shrink-0">
            <AlertTriangle size={26} />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-oswald font-black uppercase tracking-wide text-red-600">
              {title}
            </h3>
            <p className={`text-xs leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
              {displayMessage}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
              theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            }`}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-950/40 active:scale-95"
          >
            <Trash2 size={16} />
            <span>{confirmButtonText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
