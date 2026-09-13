import React, { useState, useRef, useEffect } from 'react';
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
  Swords,
  Search,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Home,
  Navigation
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { athletesApi } from '../../lib/athletesApi';

const BRAZILIAN_STATES = [
  { uf: 'AC', name: 'Acre' },
  { uf: 'AL', name: 'Alagoas' },
  { uf: 'AP', name: 'Amapá' },
  { uf: 'AM', name: 'Amazonas' },
  { uf: 'BA', name: 'Bahia' },
  { uf: 'CE', name: 'Ceará' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'ES', name: 'Espírito Santo' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'MA', name: 'Maranhão' },
  { uf: 'MT', name: 'Mato Grosso' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'PA', name: 'Pará' },
  { uf: 'PB', name: 'Paraíba' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'PE', name: 'Pernambuco' },
  { uf: 'PI', name: 'Piauí' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'RN', name: 'Rio Grande do Norte' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'RO', name: 'Rondônia' },
  { uf: 'RR', name: 'Roraima' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'SE', name: 'Sergipe' },
  { uf: 'TO', name: 'Tocantins' }
];

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  athlete: AthleteData;
  onSave: (updated: Partial<AthleteData>) => void | Promise<void>;
  theme: 'light' | 'dark' | 'contrast';
}

const buildFormFromAthlete = (athlete: AthleteData) => ({
  name: athlete.name || '',
  nickname: athlete.nickname || '',
  email: athlete.email || '',
  phone: athlete.phone || '',
  cep: athlete.cep || '',
  address: athlete.address || '',
  addressNumber: athlete.addressNumber || '',
  complement: athlete.complement || '',
  neighborhood: athlete.neighborhood || '',
  city: athlete.city || '',
  state: athlete.state || 'PA',
  instagram: athlete.instagram || '',
  club: athlete.club || '',
  coach: athlete.coach || '',
  academicDegree: athlete.academicDegree || athlete.professionalProfile?.academicDegree || '',
  profession: athlete.profession || athlete.professionalProfile?.profession || '',
  organization: athlete.organization || '',
  socialProjects: athlete.socialProjects || '',
  photoUrl: athlete.photoUrl || athlete.avatar || '',
  crefNumber: athlete.professionalProfile?.crefNumber || '',
  workplace: athlete.professionalProfile?.workplace || '',
  workLocation: athlete.professionalProfile?.workLocation || '',
  workRegime: athlete.professionalProfile?.workRegime || '',
  yearsOfExperience: athlete.professionalProfile?.yearsOfExperience || '',
  summary: athlete.professionalProfile?.summary || athlete.socialProjects || '',
});

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  athlete,
  onSave,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'athlete' | 'professional'>('athlete');
  const addressNumberInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState(() => buildFormFromAthlete(athlete));
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // CEP Auto-fill status
  const [isFetchingCep, setIsFetchingCep] = useState(false);
  const [cepStatus, setCepStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  // Recarrega o formulário somente ao abrir o modal (evita apagar digitação)
  useEffect(() => {
    if (!isOpen) return;
    setFormData(buildFormFromAthlete(athlete));
    setPhotoFile(null);
    setSaveError(null);
    setActiveTab('athlete');
    setCepStatus({ type: 'idle' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const formatCep = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    if (digits.length > 5) {
      return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    }
    return digits;
  };

  const fetchAddressByCep = async (cepToFetch?: string) => {
    const rawCep = (cepToFetch || formData.cep).replace(/\D/g, '');
    if (rawCep.length !== 8) {
      setCepStatus({
        type: 'error',
        message: 'Por favor, informe um CEP válido com 8 dígitos.'
      });
      return;
    }

    setIsFetchingCep(true);
    setCepStatus({
      type: 'loading',
      message: 'Buscando endereço nos Correios...'
    });

    try {
      // Primary search via ViaCEP
      const response = await fetch(`https://viacep.com.br/ws/${rawCep}/json/`);
      if (!response.ok) {
        throw new Error('Falha ao consultar CEP');
      }
      const data = await response.json();

      if (data.erro) {
        setCepStatus({
          type: 'error',
          message: 'CEP não encontrado. Por favor, preencha o endereço manualmente.'
        });
      } else {
        setFormData(prev => ({
          ...prev,
          address: data.logradouro || prev.address,
          neighborhood: data.bairro || prev.neighborhood,
          city: data.localidade || prev.city,
          state: data.uf || prev.state
        }));
        setCepStatus({
          type: 'success',
          message: `Endereço localizado: ${data.localidade} - ${data.uf}`
        });
        
        // Auto-focus the Number field so the user can quickly type the house/apto number
        setTimeout(() => {
          addressNumberInputRef.current?.focus();
        }, 120);
      }
    } catch (err) {
      // Fallback search via BrasilAPI
      try {
        const fallbackRes = await fetch(`https://brasilapi.com.br/api/cep/v1/${rawCep}`);
        if (fallbackRes.ok) {
          const fbData = await fallbackRes.json();
          setFormData(prev => ({
            ...prev,
            address: fbData.street || prev.address,
            neighborhood: fbData.neighborhood || prev.neighborhood,
            city: fbData.city || prev.city,
            state: fbData.state || prev.state
          }));
          setCepStatus({
            type: 'success',
            message: `Endereço localizado: ${fbData.city} - ${fbData.state}`
          });
          setTimeout(() => {
            addressNumberInputRef.current?.focus();
          }, 120);
          return;
        }
      } catch {
        // Fallback also failed
      }

      setCepStatus({
        type: 'error',
        message: 'Não foi possível consultar o CEP agora. Preencha os dados manualmente.'
      });
    } finally {
      setIsFetchingCep(false);
    }
  };

  const handleCepInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCep(e.target.value);
    setFormData(prev => ({ ...prev, cep: formatted }));
    
    const digitsOnly = formatted.replace(/\D/g, '');
    if (digitsOnly.length === 8) {
      fetchAddressByCep(digitsOnly);
    } else {
      setCepStatus({ type: 'idle' });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setSaveError('Selecione uma imagem (JPG, PNG ou WEBP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setSaveError('A foto deve ter no máximo 5 MB.');
      return;
    }
    setSaveError(null);
    if (formData.photoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(formData.photoUrl);
    }
    setPhotoFile(file);
    setFormData(prev => ({ ...prev, photoUrl: URL.createObjectURL(file) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!athlete.id) {
      setSaveError('Perfil do atleta ainda não carregou. Tente novamente.');
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      let photoUrl = formData.photoUrl;
      if (photoFile) {
        photoUrl = await athletesApi.uploadAthletePhoto(athlete.id, photoFile);
      } else if (photoUrl.startsWith('blob:')) {
        photoUrl = athlete.photoUrl || athlete.avatar || '';
      }

      const updated: Partial<AthleteData> = {
        name: formData.name,
        nickname: formData.nickname,
        email: formData.email,
        phone: formData.phone,
        cep: formData.cep,
        address: formData.address,
        addressNumber: formData.addressNumber,
        complement: formData.complement,
        neighborhood: formData.neighborhood,
        city: formData.city,
        state: formData.state,
        instagram: formData.instagram,
        club: formData.club,
        coach: formData.coach,
        academicDegree: formData.academicDegree,
        profession: formData.profession,
        organization: formData.organization,
        socialProjects: formData.socialProjects,
        photoUrl,
        avatar: photoUrl,
        professionalProfile: {
          ...(athlete.professionalProfile || {
            academicDegree: '',
            profession: '',
            crefNumber: '',
            crefStatus: 'active' as const,
            workplace: '',
            workLocation: '',
            workRegime: '',
            yearsOfExperience: '',
            summary: '',
            specialties: [],
            education: [],
            certifications: [],
            experience: [],
            socialInitiatives: [],
            hardSkills: [],
            softSkills: [],
            languages: [],
          }),
          academicDegree: formData.academicDegree,
          profession: formData.profession,
          crefNumber: formData.crefNumber,
          workplace: formData.workplace,
          workLocation: formData.workLocation,
          workRegime: formData.workRegime,
          yearsOfExperience: formData.yearsOfExperience,
          summary: formData.summary,
        },
      };

      await onSave(updated);
      onClose();
    } catch (err: any) {
      setSaveError(err?.message || 'Não foi possível salvar o perfil.');
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass = `w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all ${
    theme === 'contrast'
      ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
      : theme === 'dark'
        ? 'bg-white/5 border border-white/15 text-white focus:border-fplp-red focus:bg-white/10 placeholder-gray-500'
        : 'bg-white border border-slate-300 text-slate-900 focus:border-fplp-red focus:ring-1 focus:ring-fplp-red shadow-sm placeholder-slate-400'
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
                Altere informações esportivas, endereço residencial e perfil profissional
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
            <span>Dados do Atleta &amp; Endereço</span>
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

          {/* TAB 1: DADOS DO ATLETA & ENDEREÇO */}
          {activeTab === 'athlete' && (
            <div className="space-y-5">
              
              {/* Informações Básicas do Paratleta */}
              <div className="space-y-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pb-1 border-b border-slate-100 dark:border-white/10">
                  <User size={14} className="text-fplp-red" />
                  <span>Identificação &amp; Contato</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Nome Completo</label>
                    <input 
                      type="text" 
                      value={formData.name} 
                      onChange={(e) => handleChange('name', e.target.value)} 
                      required 
                      className={inputClass}
                      placeholder="Nome completo do paratleta"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Nome de Guerra / Apelido</label>
                    <input 
                      type="text" 
                      value={formData.nickname} 
                      onChange={(e) => handleChange('nickname', e.target.value)} 
                      className={inputClass}
                      placeholder="Ex: Lucas 'Guerreiro' Silva"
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
                      placeholder="email@exemplo.com"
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
                      placeholder="(91) 99999-9999"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Instagram (@perfil)</label>
                    <input 
                      type="text" 
                      value={formData.instagram} 
                      onChange={(e) => handleChange('instagram', e.target.value)} 
                      className={inputClass}
                      placeholder="@seu.perfil"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Clube / Centro de Treinamento</label>
                    <input 
                      type="text" 
                      value={formData.club} 
                      onChange={(e) => handleChange('club', e.target.value)} 
                      className={inputClass}
                      placeholder="Ex: CT Marajó Fight"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Treinador / Sensei Principal</label>
                    <input 
                      type="text" 
                      value={formData.coach} 
                      onChange={(e) => handleChange('coach', e.target.value)} 
                      className={inputClass}
                      placeholder="Ex: Mestre Rodrigo Santos"
                    />
                  </div>
                </div>
              </div>

              {/* SEÇÃO: ENDEREÇO RESIDENCIAL & AUTOPREENCHIMENTO POR CEP */}
              <div className={`p-4 sm:p-5 rounded-2xl border space-y-4 ${
                theme === 'contrast'
                  ? 'bg-black border-yellow-400'
                  : theme === 'dark'
                    ? 'bg-white/5 border-white/10'
                    : 'bg-slate-50/80 border-slate-200'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-white/10">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-lg bg-fplp-red/10 text-fplp-red">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-oswald font-black uppercase tracking-wide">
                        Endereço Residencial
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Insira o CEP para autopreenchimento imediato dos campos
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 w-fit">
                    <Sparkles size={11} />
                    Busca Automática por CEP
                  </span>
                </div>

                {/* CEP Search Bar & Trigger */}
                <div className="space-y-1.5">
                  <label className={labelClass}>
                    CEP (Código Postal) <span className="text-fplp-red">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input 
                        type="text" 
                        value={formData.cep} 
                        onChange={handleCepInputChange}
                        placeholder="66000-000"
                        maxLength={9}
                        className={`${inputClass} font-mono tracking-wider font-bold`}
                      />
                      {isFetchingCep && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-fplp-red">
                          <Loader2 size={16} className="animate-spin" />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => fetchAddressByCep()}
                      disabled={isFetchingCep}
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all shadow-sm active:scale-95 shrink-0"
                      title="Buscar dados do CEP"
                    >
                      {isFetchingCep ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span className="hidden sm:inline">Buscando...</span>
                        </>
                      ) : (
                        <>
                          <Search size={14} />
                          <span>Buscar CEP</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* CEP Status Feedback Message */}
                  {cepStatus.type === 'loading' && (
                    <div className="flex items-center space-x-1.5 text-xs text-blue-500 dark:text-blue-400 pt-1">
                      <Loader2 size={13} className="animate-spin shrink-0" />
                      <span>{cepStatus.message}</span>
                    </div>
                  )}

                  {cepStatus.type === 'success' && (
                    <div className="flex items-center space-x-1.5 text-xs text-emerald-600 dark:text-emerald-400 pt-1">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span className="font-semibold">{cepStatus.message}</span>
                    </div>
                  )}

                  {cepStatus.type === 'error' && (
                    <div className="flex items-center space-x-1.5 text-xs text-amber-600 dark:text-amber-400 pt-1">
                      <AlertCircle size={13} className="shrink-0" />
                      <span>{cepStatus.message}</span>
                    </div>
                  )}
                </div>

                {/* Street Address & Number */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4">
                  <div className="sm:col-span-8">
                    <label className={labelClass}>
                      Endereço (Rua / Travessa / Avenida) <span className="text-fplp-red">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={formData.address} 
                      onChange={(e) => handleChange('address', e.target.value)} 
                      required
                      placeholder="Ex: Travessa Mauriti, Rua dos Mundurucus..."
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className={labelClass}>
                      Nº (Número) <span className="text-fplp-red">*</span>
                    </label>
                    <input 
                      ref={addressNumberInputRef}
                      type="text" 
                      value={formData.addressNumber} 
                      onChange={(e) => handleChange('addressNumber', e.target.value)} 
                      required
                      placeholder="Ex: 2450 ou S/N"
                      className={`${inputClass} font-bold`}
                    />
                  </div>
                </div>

                {/* Complement & Neighborhood */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className={labelClass}>Complemento (Opcional)</label>
                    <input 
                      type="text" 
                      value={formData.complement} 
                      onChange={(e) => handleChange('complement', e.target.value)} 
                      placeholder="Ex: Apto 402, Bloco B, Casa 02..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Bairro <span className="text-fplp-red">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={formData.neighborhood} 
                      onChange={(e) => handleChange('neighborhood', e.target.value)} 
                      required
                      placeholder="Ex: Marco, Nazaré, Umarizal..."
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* City & State (UF) */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4">
                  <div className="sm:col-span-8">
                    <label className={labelClass}>
                      Município / Cidade <span className="text-fplp-red">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={formData.city} 
                      onChange={(e) => handleChange('city', e.target.value)} 
                      required
                      placeholder="Ex: Belém, Ananindeua, Castanhal..."
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className={labelClass}>
                      Estado (UF) <span className="text-fplp-red">*</span>
                    </label>
                    <select
                      value={formData.state}
                      onChange={(e) => handleChange('state', e.target.value)}
                      required
                      className={`${inputClass} cursor-pointer font-bold`}
                    >
                      {BRAZILIAN_STATES.map(s => (
                        <option 
                          key={s.uf} 
                          value={s.uf}
                          className={theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}
                        >
                          {s.uf} - {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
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

          {saveError && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-xs text-red-600 dark:text-red-400">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{saveError}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className={`pt-4 border-t flex items-center justify-end space-x-2.5 ${
            theme === 'dark' ? 'border-white/10' : 'border-slate-200'
          }`}>
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
              }`}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 disabled:opacity-60 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-red-950/40 active:scale-95"
            >
              {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              <span>{isSaving ? 'Salvando…' : 'Salvar Alterações'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
