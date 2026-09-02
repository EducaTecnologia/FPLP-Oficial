import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  FileText, 
  Calendar, 
  Stethoscope,
  Upload
} from 'lucide-react';
import { MedicalDocument } from '../../types';

interface EditDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  document: MedicalDocument | null;
  onSave: (updated: MedicalDocument) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EditDocumentModal: React.FC<EditDocumentModalProps> = ({
  isOpen,
  onClose,
  document,
  onSave,
  theme
}) => {
  const [formData, setFormData] = useState<Partial<MedicalDocument>>({});

  useEffect(() => {
    if (document) {
      setFormData({ ...document });
    }
  }, [document]);

  if (!isOpen || !document) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as MedicalDocument);
    onClose();
  };

  const inputClass = `w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all ${
    theme === 'contrast'
      ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
      : theme === 'dark'
        ? 'bg-white/5 border border-white/15 text-white focus:border-fplp-red focus:bg-white/10'
        : 'bg-white border border-slate-300 text-slate-900 focus:border-fplp-red focus:ring-1 focus:ring-fplp-red shadow-sm'
  }`;

  const labelClass = `text-[10px] font-black uppercase tracking-wider block mb-1.5 ${
    theme === 'contrast' ? 'text-yellow-300' : theme === 'dark' ? 'text-gray-400' : 'text-slate-600'
  }`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-doc-title"
    >
      <div className={`w-full max-w-lg rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-auto flex flex-col ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0b1020] border-white/15 text-white'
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
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 border border-blue-500/20">
              <FileText size={22} />
            </div>
            <div>
              <h2 id="edit-doc-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide">
                Editar Dados do Documento
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Modifique título, médico emitente ou datas de validade
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
            }`}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className={labelClass}>Título do Documento</label>
            <input 
              type="text" 
              value={formData.title || ''} 
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Categoria</label>
            <select 
              value={formData.category || 'Atestado de Aptidão'} 
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as any }))}
              className={inputClass}
            >
              <option value="Atestado de Aptidão">Atestado de Aptidão</option>
              <option value="Laudo de Classificação">Laudo de Classificação</option>
              <option value="Exame Cardiológico">Exame Cardiológico</option>
              <option value="Termo de Responsabilidade">Termo de Responsabilidade</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Médico Responsável / CRM</label>
            <input 
              type="text" 
              value={formData.crmOrDoctor || ''} 
              onChange={(e) => setFormData(prev => ({ ...prev, crmOrDoctor: e.target.value }))}
              required
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Data de Emissão</label>
              <input 
                type="text" 
                value={formData.issueDate || ''} 
                onChange={(e) => setFormData(prev => ({ ...prev, issueDate: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Validade do Laudo</label>
              <input 
                type="text" 
                value={formData.expiryDate || ''} 
                onChange={(e) => setFormData(prev => ({ ...prev, expiryDate: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`pt-4 border-t flex items-center justify-end space-x-2.5 ${
            theme === 'dark' ? 'border-white/10' : 'border-slate-200'
          }`}>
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
              type="submit"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <Save size={16} />
              <span>Salvar Documento</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
