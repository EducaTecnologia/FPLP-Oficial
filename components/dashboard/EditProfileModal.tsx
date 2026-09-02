import React, { useState } from 'react';
import { 
  X, 
  Save, 
  User, 
  Camera, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Building2, 
  GraduationCap, 
  Award,
  Sparkles,
  Check,
  Briefcase,
  BadgeCheck,
  BookOpen,
  Swords
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  athlete: AthleteData;
  onSave: (updated: Partial<AthleteData>) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  athlete,
  onSave,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'athlete' | 'professional'>('athlete');

  const [formData, setFormData] = useState({
    name: athlete.name,
    nickname: athlete.nickname,
    email: athlete.email,
    phone: athlete.phone,
    city: athlete.city,
    state: athlete.state || 'PA',
    address: athlete.address,
    instagram: athlete.instagram,
    club: athlete.club,
    coach: athlete.coach,
    academicDegree: athlete.academicDegree,
    profession: athlete.profession,
    organization: athlete.organization,
    socialProjects: athlete.socialProjects,
    photoUrl: athlete.photoUrl,
    // Professional extended fields
    crefNumber: athlete.professionalProfile?.crefNumber || 'CREF 008942-G/PA',
    workplace: athlete.professionalProfile?.workplace || 'Instituto Pará Campeão & BioSport Prime',
    workLocation: athlete.professionalProfile?.workLocation || 'Belém / PA (Marco & UEPA)',
    workRegime: athlete.professionalProfile?.workRegime || 'CLT & Personal Trainer',
    yearsOfExperience: athlete.professionalProfile?.yearsOfExperience || '7 anos de atuação',
    summary: athlete.professionalProfile?.summary || athlete.socialProjects,
  });

  if (!isOpen) return null;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const photoUrl = URL.createObjectURL(file);
      setFormData(prev => ({ ...prev, photoUrl }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Merge back into athlete & professionalProfile
    const updated: Partial<AthleteData> = {
      name: formData.name,
      nickname: formData.nickname,
      email: formData.email,
      phone: formData.phone,
      city: formData.city,
      state: formData.state,
      address: formData.address,
      instagram: formData.instagram,
      club: formData.club,
      coach: formData.coach,
      academicDegree: formData.academicDegree,
      profession: formData.profession,
      organization: formData.organization,
      socialProjects: formData.socialProjects,
      photoUrl: formData.photoUrl,
      professionalProfile: athlete.professionalProfile ? {
        ...athlete.professionalProfile,
        crefNumber: formData.crefNumber,
        workplace: formData.workplace,
        workLocation: formData.workLocation,
        workRegime: formData.workRegime,
        yearsOfExperience: formData.yearsOfExperience,
        summary: formData.summary,
        profession: formData.profession,
        academicDegree: formData.academicDegree
      } : undefined
    };

    onSave(updated);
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
      aria-labelledby="edit-profile-title"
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
            <div className="p-2.5 rounded-xl bg-fplp-red text-white shadow-md shadow-red-900/30">
              <User size={20} />
            </div>
            <div>
              <h2 id="edit-profile-title" className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide">
                Editar Dados do Perfil
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Altere informações esportivas, profissionais e de contato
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

        {/* Edit Modal SubTabs */}
        <div className="px-4 sm:px-6 pt-3 border-b border-slate-200 dark:border-white/10 flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setActiveTab('athlete')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
              activeTab === 'athlete'
                ? 'border-fplp-red text-fplp-red dark:text-white'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Swords size={14} />
            <span>Dados do Atleta</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('professional')}
            className={`pb-2.5 px-3 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
              activeTab === 'professional'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <Briefcase size={14} />
            <span>Dados Profissionais</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Avatar Photo Section (Always visible) */}
          <div className="flex items-center space-x-4 p-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-white/5">
            <div className="relative group">
              <img 
                src={formData.photoUrl} 
                alt={formData.name} 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-fplp-red shadow-md"
              />
              <label 
                htmlFor="athlete-avatar-file"
                className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-[10px] font-bold"
              >
                <Camera size={18} className="mb-0.5" />
                <span>Trocar</span>
              </label>
              <input 
                id="athlete-avatar-file" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handlePhotoUpload} 
              />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold">Foto de Perfil &amp; Carteira</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Utilizada na Carteira Digital FPLP e súmulas de pesagem (PNG/JPG).
              </p>
              <label
                htmlFor="athlete-avatar-file"
                className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg bg-fplp-red/10 text-fplp-red text-[11px] font-bold hover:bg-fplp-red/20 transition-colors cursor-pointer"
              >
                <Camera size={13} />
                <span>Carregar Nova Imagem</span>
              </label>
            </div>
          </div>

          {/* TAB 1: DADOS DO ATLETA */}
          {activeTab === 'athlete' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Nome Completo</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={(e) => handleChange('name', e.target.value)} 
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Nome de Guerra / Apelido</label>
                  <input 
                    type="text" 
                    value={formData.nickname} 
                    onChange={(e) => handleChange('nickname', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>E-mail Principal</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => handleChange('email', e.target.value)} 
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Telefone / WhatsApp</label>
                  <input 
                    type="text" 
                    value={formData.phone} 
                    onChange={(e) => handleChange('phone', e.target.value)} 
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Cidade</label>
                  <input 
                    type="text" 
                    value={formData.city} 
                    onChange={(e) => handleChange('city', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Instagram (@perfil)</label>
                  <input 
                    type="text" 
                    value={formData.instagram} 
                    onChange={(e) => handleChange('instagram', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Clube / Centro de Treinamento</label>
                  <input 
                    type="text" 
                    value={formData.club} 
                    onChange={(e) => handleChange('club', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Treinador / Sensei Principal</label>
                  <input 
                    type="text" 
                    value={formData.coach} 
                    onChange={(e) => handleChange('coach', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Endereço Residencial</label>
                  <input 
                    type="text" 
                    value={formData.address} 
                    onChange={(e) => handleChange('address', e.target.value)} 
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DADOS PROFISSIONAIS */}
          {activeTab === 'professional' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Profissão / Cargo Atual</label>
                  <input 
                    type="text" 
                    value={formData.profession} 
                    onChange={(e) => handleChange('profession', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Registro no CREF / Conselho</label>
                  <input 
                    type="text" 
                    value={formData.crefNumber} 
                    onChange={(e) => handleChange('crefNumber', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Empresa / Empregador</label>
                  <input 
                    type="text" 
                    value={formData.workplace} 
                    onChange={(e) => handleChange('workplace', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Local de Trabalho</label>
                  <input 
                    type="text" 
                    value={formData.workLocation} 
                    onChange={(e) => handleChange('workLocation', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Regime de Atuação</label>
                  <input 
                    type="text" 
                    value={formData.workRegime} 
                    onChange={(e) => handleChange('workRegime', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Tempo de Experiência</label>
                  <input 
                    type="text" 
                    value={formData.yearsOfExperience} 
                    onChange={(e) => handleChange('yearsOfExperience', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Formação Acadêmica Principal</label>
                  <input 
                    type="text" 
                    value={formData.academicDegree} 
                    onChange={(e) => handleChange('academicDegree', e.target.value)} 
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Resumo Profissional &amp; Bio</label>
                  <textarea 
                    rows={3}
                    value={formData.summary} 
                    onChange={(e) => handleChange('summary', e.target.value)} 
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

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
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-fplp-red hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-950/40 active:scale-95"
            >
              <Save size={16} />
              <span>Salvar Alterações</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
