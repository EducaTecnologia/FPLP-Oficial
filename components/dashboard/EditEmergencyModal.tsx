import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  HeartPulse, 
  PhoneCall, 
  ShieldAlert, 
  Lock,
  Plus,
  Trash2
} from 'lucide-react';
import { EmergencyInfo } from '../../types';

interface EditEmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  emergencyInfo: EmergencyInfo;
  onSave: (updated: EmergencyInfo) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EditEmergencyModal: React.FC<EditEmergencyModalProps> = ({
  isOpen,
  onClose,
  emergencyInfo,
  onSave,
  theme
}) => {
  const [formData, setFormData] = useState<EmergencyInfo>({ ...emergencyInfo });
  const [newAllergy, setNewAllergy] = useState('');
  const [newMed, setNewMed] = useState('');

  // Recarrega somente ao abrir (evita resetar enquanto o usuário edita)
  useEffect(() => {
    if (!isOpen) return;
    setFormData({
      ...emergencyInfo,
      allergies: [...(emergencyInfo.allergies || [])],
      medications: [...(emergencyInfo.medications || [])],
    });
    setNewAllergy('');
    setNewMed('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setFormData(prev => ({ ...prev, allergies: [...prev.allergies, newAllergy.trim()] }));
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (idx: number) => {
    setFormData(prev => ({ ...prev, allergies: prev.allergies.filter((_, i) => i !== idx) }));
  };

  const handleAddMed = () => {
    if (newMed.trim()) {
      setFormData(prev => ({ ...prev, medications: [...(prev.medications || []), newMed.trim()] }));
      setNewMed('');
    }
  };

  const handleRemoveMed = (idx: number) => {
    setFormData(prev => ({
      ...prev,
      medications: (prev.medications || []).filter((_, i) => i !== idx),
    }));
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
      aria-labelledby="edit-emergency-title"
    >
      <div className={`w-full max-w-2xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] ${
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
            <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 border border-red-500/20">
              <HeartPulse size={22} />
            </div>
            <div>
              <h2 id="edit-emergency-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                Editar Ficha Médica &amp; Emergência
                <span className="text-[10px] font-sans px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 font-bold border border-blue-500/20">
                  LGPD
                </span>
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Dados essenciais para primeiros socorros em campeonatos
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
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Tipo Sanguíneo */}
            <div>
              <label className={labelClass}>Tipo Sanguíneo &amp; Fator RH</label>
              <select 
                value={formData.bloodType} 
                onChange={(e) => setFormData(prev => ({ ...prev, bloodType: e.target.value }))}
                className={inputClass}
              >
                <option value="O+">O Positivo (O+)</option>
                <option value="O-">O Negativo (O-)</option>
                <option value="A+">A Positivo (A+)</option>
                <option value="A-">A Negativo (A-)</option>
                <option value="B+">B Positivo (B+)</option>
                <option value="B-">B Negativo (B-)</option>
                <option value="AB+">AB Positivo (AB+)</option>
                <option value="AB-">AB Negativo (AB-)</option>
              </select>
            </div>

            {/* Necessidade de Guia */}
            <div>
              <label className={labelClass}>Requer Guia / Staff de Apoio?</label>
              <select 
                value={formData.requiresGuideOrStaff ? 'true' : 'false'} 
                onChange={(e) => setFormData(prev => ({ ...prev, requiresGuideOrStaff: e.target.value === 'true' }))}
                className={inputClass}
              >
                <option value="true">Sim (Acompanhante Obrigatório/Permitido)</option>
                <option value="false">Não (Autonomia Completa)</option>
              </select>
            </div>

            {formData.requiresGuideOrStaff && (
              <div className="sm:col-span-2">
                <label className={labelClass}>Detalhes do Guia / Apoio Necessário</label>
                <input
                  type="text"
                  value={formData.guideDetails || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, guideDetails: e.target.value }))}
                  placeholder="Ex: Apoio no aquecimento e transporte de equipamentos"
                  className={inputClass}
                />
              </div>
            )}

            {/* Tipo de Mobilidade */}
            <div className="sm:col-span-2">
              <label className={labelClass}>Descrição de Mobilidade / Prótese / Órtese</label>
              <input 
                type="text" 
                value={formData.mobilityType} 
                onChange={(e) => setFormData(prev => ({ ...prev, mobilityType: e.target.value }))}
                className={inputClass}
              />
            </div>

            {/* Contato Emergência */}
            <div>
              <label className={labelClass}>Nome do Contato de Emergência</label>
              <input 
                type="text" 
                value={formData.emergencyContactName} 
                onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Parentesco / Relação</label>
              <input 
                type="text" 
                value={formData.emergencyContactRelation} 
                onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactRelation: e.target.value }))}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Telefone Celular de Emergência</label>
              <input 
                type="text" 
                value={formData.emergencyContactPhone} 
                onChange={(e) => setFormData(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Telefone Secundário (Opcional)</label>
              <input 
                type="text" 
                value={formData.secondaryContactPhone || ''} 
                onChange={(e) => setFormData(prev => ({ ...prev, secondaryContactPhone: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Plano de Saúde / Convênio</label>
              <input 
                type="text" 
                value={formData.healthInsurance || ''} 
                onChange={(e) => setFormData(prev => ({ ...prev, healthInsurance: e.target.value }))}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Hospital de Preferência</label>
              <input 
                type="text" 
                value={formData.hospitalPreference || ''} 
                onChange={(e) => setFormData(prev => ({ ...prev, hospitalPreference: e.target.value }))}
                className={inputClass}
              />
            </div>

            {/* Alergias Tags */}
            <div className="sm:col-span-2">
              <label className={labelClass}>Alergias a Medicamentos</label>
              <div className="flex gap-2 mb-2">
                <input 
                  type="text" 
                  placeholder="Ex: Penicilina, Dipirona..." 
                  value={newAllergy}
                  onChange={(e) => setNewAllergy(e.target.value)}
                  className={inputClass}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddAllergy(); } }}
                />
                <button
                  type="button"
                  onClick={handleAddAllergy}
                  className="px-4 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white rounded-xl text-xs font-bold"
                >
                  Adicionar
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {formData.allergies.map((alg, idx) => (
                  <span 
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold border border-red-500/20"
                  >
                    <span>{alg}</span>
                    <button type="button" onClick={() => handleRemoveAllergy(idx)} className="hover:text-red-800">
                      <X size={13} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Medicamentos */}
            <div className="sm:col-span-2">
              <label className={labelClass}>Medicamentos em Uso Contínuo</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Ex: Nenhum / medicamento + dosagem..."
                  value={newMed}
                  onChange={(e) => setNewMed(e.target.value)}
                  className={inputClass}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddMed(); } }}
                />
                <button
                  type="button"
                  onClick={handleAddMed}
                  className="px-4 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white rounded-xl text-xs font-bold"
                >
                  Adicionar
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(formData.medications || []).map((med, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold border border-blue-500/20"
                  >
                    <span>{med}</span>
                    <button type="button" onClick={() => handleRemoveMed(idx)} className="hover:text-blue-800">
                      <X size={13} />
                    </button>
                  </span>
                ))}
              </div>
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
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-950/40 active:scale-95"
            >
              <Save size={16} />
              <span>Salvar Ficha Médica</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
