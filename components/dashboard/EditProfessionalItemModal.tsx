import React, { useState, useEffect } from 'react';
import { 
  X, 
  Save, 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Sparkles, 
  HeartHandshake,
  Plus,
  Trash2
} from 'lucide-react';
import { 
  EducationItem, 
  WorkExperienceItem, 
  CourseCertificationItem 
} from '../../types';

export type ProfessionalItemType = 'education' | 'experience' | 'certification' | 'specialty' | 'social';

export interface SocialInitiativeItem {
  title: string;
  role: string;
  organization: string;
  beneficiaries: string;
  description: string;
}

interface EditProfessionalItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: ProfessionalItemType;
  initialData?: any;
  onSave: (type: ProfessionalItemType, data: any) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EditProfessionalItemModal: React.FC<EditProfessionalItemModalProps> = ({
  isOpen,
  onClose,
  type,
  initialData,
  onSave,
  theme
}) => {
  // Education form state
  const [eduDegree, setEduDegree] = useState('');
  const [eduField, setEduField] = useState('');
  const [eduInstitution, setEduInstitution] = useState('');
  const [eduPeriod, setEduPeriod] = useState('');
  const [eduStatus, setEduStatus] = useState<'concluded' | 'in_progress'>('concluded');
  const [eduHonors, setEduHonors] = useState('');
  const [eduDescription, setEduDescription] = useState('');

  // Experience form state
  const [expRole, setExpRole] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expCurrent, setExpCurrent] = useState(false);
  const [expEmploymentType, setExpEmploymentType] = useState('Contrato CLT');
  const [expDescription, setExpDescription] = useState('');
  const [expResponsibilities, setExpResponsibilities] = useState<string[]>(['']);

  // Certification form state
  const [certTitle, setCertTitle] = useState('');
  const [certInstitution, setCertInstitution] = useState('');
  const [certWorkload, setCertWorkload] = useState('');
  const [certYear, setCertYear] = useState('');
  const [certCredentialCode, setCertCredentialCode] = useState('');
  const [certValidUntil, setCertValidUntil] = useState('');
  const [certCategory, setCertCategory] = useState<'sports' | 'health' | 'management' | 'accessibility'>('sports');

  // Specialty state
  const [specialtyName, setSpecialtyName] = useState('');

  // Social initiative state
  const [socTitle, setSocTitle] = useState('');
  const [socRole, setSocRole] = useState('');
  const [socOrganization, setSocOrganization] = useState('');
  const [socBeneficiaries, setSocBeneficiaries] = useState('');
  const [socDescription, setSocDescription] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (type === 'education') {
        setEduDegree(initialData?.degree || '');
        setEduField(initialData?.field || '');
        setEduInstitution(initialData?.institution || '');
        setEduPeriod(initialData?.period || '');
        setEduStatus(initialData?.status || 'concluded');
        setEduHonors(initialData?.honors || '');
        setEduDescription(initialData?.description || '');
      } else if (type === 'experience') {
        setExpRole(initialData?.role || '');
        setExpCompany(initialData?.company || '');
        setExpLocation(initialData?.location || 'Belém / PA');
        setExpPeriod(initialData?.period || '');
        setExpCurrent(initialData?.current ?? false);
        setExpEmploymentType(initialData?.employmentType || 'Contrato CLT');
        setExpDescription(initialData?.description || '');
        setExpResponsibilities(
          initialData?.responsibilities && initialData.responsibilities.length > 0 
            ? [...initialData.responsibilities] 
            : ['']
        );
      } else if (type === 'certification') {
        setCertTitle(initialData?.title || '');
        setCertInstitution(initialData?.institution || '');
        setCertWorkload(initialData?.workload || '');
        setCertYear(initialData?.year || new Date().getFullYear().toString());
        setCertCredentialCode(initialData?.credentialCode || '');
        setCertValidUntil(initialData?.validUntil || '');
        setCertCategory(initialData?.category || 'sports');
      } else if (type === 'specialty') {
        setSpecialtyName(typeof initialData === 'string' ? initialData : initialData?.name || '');
      } else if (type === 'social') {
        setSocTitle(initialData?.title || '');
        setSocRole(initialData?.role || '');
        setSocOrganization(initialData?.organization || '');
        setSocBeneficiaries(initialData?.beneficiaries || '');
        setSocDescription(initialData?.description || '');
      }
    }
  }, [isOpen, type, initialData]);

  if (!isOpen) return null;

  const handleAddResponsibility = () => {
    setExpResponsibilities(prev => [...prev, '']);
  };

  const handleRemoveResponsibility = (index: number) => {
    setExpResponsibilities(prev => prev.filter((_, i) => i !== index));
  };

  const handleResponsibilityChange = (index: number, val: string) => {
    setExpResponsibilities(prev => {
      const next = [...prev];
      next[index] = val;
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (type === 'education') {
      const payload: EducationItem = {
        id: initialData?.id || `edu-${Date.now()}`,
        degree: eduDegree,
        field: eduField,
        institution: eduInstitution,
        period: eduPeriod,
        status: eduStatus,
        honors: eduHonors || undefined,
        description: eduDescription || undefined
      };
      onSave('education', payload);
    } else if (type === 'experience') {
      const payload: WorkExperienceItem = {
        id: initialData?.id || `exp-${Date.now()}`,
        role: expRole,
        company: expCompany,
        location: expLocation,
        period: expPeriod,
        current: expCurrent,
        employmentType: expEmploymentType,
        description: expDescription,
        responsibilities: expResponsibilities.filter(r => r.trim().length > 0)
      };
      onSave('experience', payload);
    } else if (type === 'certification') {
      const payload: CourseCertificationItem = {
        id: initialData?.id || `cert-${Date.now()}`,
        title: certTitle,
        institution: certInstitution,
        workload: certWorkload,
        year: certYear,
        credentialCode: certCredentialCode || undefined,
        validUntil: certValidUntil || undefined,
        category: certCategory
      };
      onSave('certification', payload);
    } else if (type === 'specialty') {
      onSave('specialty', {
        original: initialData,
        value: specialtyName.trim()
      });
    } else if (type === 'social') {
      const payload: SocialInitiativeItem = {
        title: socTitle,
        role: socRole,
        organization: socOrganization,
        beneficiaries: socBeneficiaries,
        description: socDescription
      };
      onSave('social', {
        original: initialData,
        value: payload
      });
    }

    onClose();
  };

  const getModalMeta = () => {
    const isEdit = !!initialData;
    switch (type) {
      case 'education':
        return {
          title: isEdit ? 'Editar Formação Acadêmica' : 'Adicionar Formação Acadêmica',
          desc: 'Cadastre graduações, pós-graduações, mestrados e especializações.',
          icon: GraduationCap,
          color: 'text-blue-500',
          bg: 'bg-blue-500/10'
        };
      case 'experience':
        return {
          title: isEdit ? 'Editar Trajetória & Cargo' : 'Adicionar Trajetória & Cargo',
          desc: 'Adicione empregos, coordenações técnicas e preparações físicas.',
          icon: Briefcase,
          color: 'text-fplp-red',
          bg: 'bg-red-500/10'
        };
      case 'certification':
        return {
          title: isEdit ? 'Editar Certificação / Curso' : 'Adicionar Certificação / Curso',
          desc: 'Cursos de arbitragem, classificação funcional, saúde e primeiros socorros.',
          icon: BookOpen,
          color: 'text-emerald-500',
          bg: 'bg-emerald-500/10'
        };
      case 'specialty':
        return {
          title: isEdit ? 'Editar Especialidade' : 'Adicionar Nova Especialidade',
          desc: 'Áreas de atuação prática e consultorias esportivas.',
          icon: Sparkles,
          color: 'text-amber-500',
          bg: 'bg-amber-500/10'
        };
      case 'social':
        return {
          title: isEdit ? 'Editar Projeto Social' : 'Adicionar Projeto Social',
          desc: 'Iniciativas de inclusão comunitária, aulas gratuitas e palestras.',
          icon: HeartHandshake,
          color: 'text-rose-500',
          bg: 'bg-rose-500/10'
        };
    }
  };

  const meta = getModalMeta();
  const Icon = meta.icon;

  const inputClass = `w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all ${
    theme === 'contrast'
      ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
      : theme === 'dark'
        ? 'bg-white/5 border border-white/15 text-white focus:border-blue-500 focus:bg-white/10'
        : 'bg-white border border-slate-300 text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 shadow-xs'
  }`;

  const labelClass = `text-[10px] font-black uppercase tracking-wider block mb-1.5 ${
    theme === 'contrast' ? 'text-yellow-300' : theme === 'dark' ? 'text-gray-400' : 'text-slate-600'
  }`;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className={`w-full max-w-xl rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh] ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0b1020] border-white/15 text-white'
            : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Modal Header */}
        <div className={`p-4 sm:p-5 flex items-center justify-between border-b ${
          theme === 'contrast'
            ? 'border-yellow-400/30 bg-black'
            : theme === 'dark'
              ? 'border-white/10 bg-black/40'
              : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`p-2.5 rounded-xl ${meta.bg} ${meta.color} shadow-xs`}>
              <Icon size={20} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide">
                {meta.title}
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                {meta.desc}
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

        {/* Modal Form Content */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {/* EDUCATION FORM */}
          {type === 'education' && (
            <>
              <div>
                <label className={labelClass}>Nome do Curso / Titulação *</label>
                <input 
                  type="text" 
                  value={eduDegree} 
                  onChange={(e) => setEduDegree(e.target.value)} 
                  placeholder="Ex: Mestrado em Ciências do Movimento Humano & Inclusão"
                  required 
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Instituição de Ensino *</label>
                  <input 
                    type="text" 
                    value={eduInstitution} 
                    onChange={(e) => setEduInstitution(e.target.value)} 
                    placeholder="Ex: Universidade do Estado do Pará (UEPA)"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Área de Concentração</label>
                  <input 
                    type="text" 
                    value={eduField} 
                    onChange={(e) => setEduField(e.target.value)} 
                    placeholder="Ex: Educação Física & Paradesporto"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Período / Anos *</label>
                  <input 
                    type="text" 
                    value={eduPeriod} 
                    onChange={(e) => setEduPeriod(e.target.value)} 
                    placeholder="Ex: 2025 - 2027"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Situação / Status *</label>
                  <select
                    value={eduStatus}
                    onChange={(e) => setEduStatus(e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="concluded">Concluído</option>
                    <option value="in_progress">Em Andamento</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Destaque / Láurea / Nota</label>
                <input 
                  type="text" 
                  value={eduHonors} 
                  onChange={(e) => setEduHonors(e.target.value)} 
                  placeholder="Ex: Aprovado com Nota Máxima (10.0) ou Láurea Acadêmica"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Descrição / Monografia / Linha de Pesquisa</label>
                <textarea 
                  rows={3}
                  value={eduDescription} 
                  onChange={(e) => setEduDescription(e.target.value)} 
                  placeholder="Descreva o foco da formação, projeto de pesquisa ou tema de trabalho de conclusão..."
                  className={inputClass}
                />
              </div>
            </>
          )}

          {/* EXPERIENCE FORM */}
          {type === 'experience' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Cargo / Função *</label>
                  <input 
                    type="text" 
                    value={expRole} 
                    onChange={(e) => setExpRole(e.target.value)} 
                    placeholder="Ex: Coordenador Técnico de Paradesporto"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Empresa / Entidade *</label>
                  <input 
                    type="text" 
                    value={expCompany} 
                    onChange={(e) => setExpCompany(e.target.value)} 
                    placeholder="Ex: Instituto Pará Campeão"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Local / Cidade *</label>
                  <input 
                    type="text" 
                    value={expLocation} 
                    onChange={(e) => setExpLocation(e.target.value)} 
                    placeholder="Ex: Belém / PA"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Período *</label>
                  <input 
                    type="text" 
                    value={expPeriod} 
                    onChange={(e) => setExpPeriod(e.target.value)} 
                    placeholder="Ex: 2022 - Atual (4 anos)"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Regime de Contratação</label>
                  <input 
                    type="text" 
                    value={expEmploymentType} 
                    onChange={(e) => setExpEmploymentType(e.target.value)} 
                    placeholder="Ex: Contrato CLT, Prestação de Serviços, Autônomo"
                    className={inputClass}
                  />
                </div>

                <div className="flex items-center pt-5">
                  <label className="flex items-center space-x-2 cursor-pointer text-xs font-bold">
                    <input 
                      type="checkbox" 
                      checked={expCurrent} 
                      onChange={(e) => setExpCurrent(e.target.checked)}
                      className="w-4 h-4 rounded text-fplp-red focus:ring-fplp-red"
                    />
                    <span>Este é meu trabalho/cargo atual</span>
                  </label>
                </div>
              </div>

              <div>
                <label className={labelClass}>Descrição do Cargo / Resumo das Atividades</label>
                <textarea 
                  rows={2}
                  value={expDescription} 
                  onChange={(e) => setExpDescription(e.target.value)} 
                  placeholder="Resumo das principais atribuições..."
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Principais Responsabilidades &amp; Entregas</label>
                  <button
                    type="button"
                    onClick={handleAddResponsibility}
                    className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <Plus size={12} />
                    <span>Adicionar Item</span>
                  </button>
                </div>

                {expResponsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <input 
                      type="text"
                      value={resp}
                      onChange={(e) => handleResponsibilityChange(idx, e.target.value)}
                      placeholder={`Responsabilidade ${idx + 1}...`}
                      className={inputClass}
                    />
                    {expResponsibilities.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveResponsibility(idx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                        title="Remover linha"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {/* CERTIFICATION FORM */}
          {type === 'certification' && (
            <>
              <div>
                <label className={labelClass}>Nome do Curso / Certificação *</label>
                <input 
                  type="text" 
                  value={certTitle} 
                  onChange={(e) => setCertTitle(e.target.value)} 
                  placeholder="Ex: Certificação Internacional de Classificação Funcional"
                  required 
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Instituição Emissora *</label>
                  <input 
                    type="text" 
                    value={certInstitution} 
                    onChange={(e) => setCertInstitution(e.target.value)} 
                    placeholder="Ex: Comitê Paralímpico Brasileiro (CPB) & IPC"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Categoria *</label>
                  <select
                    value={certCategory}
                    onChange={(e) => setCertCategory(e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="sports">Esportes &amp; Lutas</option>
                    <option value="health">Saúde &amp; Primeiros Socorros</option>
                    <option value="accessibility">Acessibilidade &amp; Ergonomia</option>
                    <option value="management">Gestão, Arbitragem &amp; Regras</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Carga Horária *</label>
                  <input 
                    type="text" 
                    value={certWorkload} 
                    onChange={(e) => setCertWorkload(e.target.value)} 
                    placeholder="Ex: 120 horas"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Ano de Conclusão *</label>
                  <input 
                    type="text" 
                    value={certYear} 
                    onChange={(e) => setCertYear(e.target.value)} 
                    placeholder="Ex: 2024"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Código de Autenticação / Registro</label>
                  <input 
                    type="text" 
                    value={certCredentialCode} 
                    onChange={(e) => setCertCredentialCode(e.target.value)} 
                    placeholder="Ex: CPB-CF-2024-8849"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Validade (Se houver)</label>
                  <input 
                    type="text" 
                    value={certValidUntil} 
                    onChange={(e) => setCertValidUntil(e.target.value)} 
                    placeholder="Ex: Dez/2028"
                    className={inputClass}
                  />
                </div>
              </div>
            </>
          )}

          {/* SPECIALTY FORM */}
          {type === 'specialty' && (
            <div>
              <label className={labelClass}>Nome da Especialidade / Área de Domínio *</label>
              <input 
                type="text" 
                value={specialtyName} 
                onChange={(e) => setSpecialtyName(e.target.value)} 
                placeholder="Ex: Biomecânica Aplicada a Próteses Esportivas"
                required 
                className={inputClass}
              />
              <p className="text-[11px] text-slate-400 mt-1.5">
                Exemplos: Treinamento Funcional Adaptado, Classificação Funcional CPB, Periodização para Lutas, Nutrição Esportiva.
              </p>
            </div>
          )}

          {/* SOCIAL INITIATIVE FORM */}
          {type === 'social' && (
            <>
              <div>
                <label className={labelClass}>Nome da Ação / Projeto Social *</label>
                <input 
                  type="text" 
                  value={socTitle} 
                  onChange={(e) => setSocTitle(e.target.value)} 
                  placeholder="Ex: Tatame Acessível Pará"
                  required 
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelClass}>Função / Papel no Projeto *</label>
                  <input 
                    type="text" 
                    value={socRole} 
                    onChange={(e) => setSocRole(e.target.value)} 
                    placeholder="Ex: Fundador & Coordenador Geral"
                    required 
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Organização / Parcerias *</label>
                  <input 
                    type="text" 
                    value={socOrganization} 
                    onChange={(e) => setSocOrganization(e.target.value)} 
                    placeholder="Ex: Associação Paradesportiva da Amazônia & FPLP"
                    required 
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelClass}>Público Impactado / Beneficiários *</label>
                  <input 
                    type="text" 
                    value={socBeneficiaries} 
                    onChange={(e) => setSocBeneficiaries(e.target.value)} 
                    placeholder="Ex: +60 crianças e jovens com deficiência atendidos semanalmente"
                    required 
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Descrição do Impacto Social *</label>
                <textarea 
                  rows={3}
                  value={socDescription} 
                  onChange={(e) => setSocDescription(e.target.value)} 
                  placeholder="Descreva as ações desenvolvidas, modalidades ensinadas e benefícios comunitários proporcionados..."
                  required
                  className={inputClass}
                />
              </div>
            </>
          )}

          {/* Footer Submit Buttons */}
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
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-blue-950/40 active:scale-95"
            >
              <Save size={16} />
              <span>Salvar Dados</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
