import React, { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { 
  LayoutDashboard, 
  Trophy, 
  Stethoscope, 
  CalendarDays, 
  CreditCard, 
  Settings, 
  Search, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Eye, 
  Edit3, 
  Trash2, 
  Download, 
  QrCode, 
  FileText, 
  Accessibility, 
  ShieldCheck, 
  Medal, 
  UserCheck, 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Filter,
  Check,
  X,
  HeartPulse,
  Sparkles,
  HelpCircle,
  Volume2,
  FileSpreadsheet
} from 'lucide-react';

interface AdminAthleteManagementHubProps {
  initialTab?: 'visao-geral' | 'perfil' | 'medico' | 'competicoes' | 'financeiro' | 'suporte';
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteManagementHub: React.FC<AdminAthleteManagementHubProps> = ({ 
  initialTab = 'visao-geral',
  onShowToast 
}) => {
  const { 
    athletes, 
    addAthlete, 
    updateAthlete, 
    deleteAthlete, 
    approveMedicalDocument,
    competitions,
    rankings,
    platformSettings,
    updatePlatformSettings 
  } = useAdminData();

  const [currentTab, setCurrentTab] = useState<'visao-geral' | 'perfil' | 'medico' | 'competicoes' | 'financeiro' | 'suporte'>(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState('all');
  const [selectedAthleteModal, setSelectedAthleteModal] = useState<any | null>(null);

  // New Athlete registration modal
  const [newAthleteModalOpen, setNewAthleteModalOpen] = useState(false);
  const [newAthleteForm, setNewAthleteForm] = useState({
    name: '',
    cpf: '',
    email: '',
    phone: '',
    birthDate: '2000-01-01',
    modality: 'Karatê',
    belt: 'Faixa Preta',
    club: 'Clube do Remo / Dojô Belém',
    city: 'Belém',
    isParathlete: false,
    disabilityType: '',
    functionalClass: '',
    affiliationStatus: 'active' as const,
    points: 1200
  });

  // Calculate high-level stats
  const totalAthletes = athletes.length;
  const totalParathletes = athletes.filter(a => a.isParathlete || a.disabilityType).length;
  const pendingMedicalCount = athletes.filter(a => 
    a.medicalDocuments && a.medicalDocuments.some((d: any) => d.status === 'under_review' || d.status === 'pending')
  ).length;
  const activeAffiliations = athletes.filter(a => a.affiliationStatus === 'active').length;

  const filteredAthletes = athletes.filter(ath => {
    const matchesSearch = ath.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (ath.cpf && ath.cpf.includes(searchTerm)) ||
                          (ath.federationCode && ath.federationCode.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesModality = selectedModality === 'all' || ath.modality === selectedModality;
    return matchesSearch && matchesModality;
  });

  const handleCreateAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAthleteForm.name.trim() || !newAthleteForm.email.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o nome e o e-mail do atleta.');
      return;
    }

    const regNumber = `FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    addAthlete({
      ...newAthleteForm,
      registrationNumber: regNumber,
      federationCode: regNumber,
      validUntil: '31/12/2026',
      medicalStatus: 'approved',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
      medals: { gold: 1, silver: 2, bronze: 1 }
    });

    onShowToast('success', 'Atleta Cadastrado', `${newAthleteForm.name} foi filiado com o registro ${regNumber}.`);
    setNewAthleteModalOpen(false);
  };

  const handleApproveAffiliation = (athleteId: string, athleteName: string) => {
    updateAthlete(athleteId, { affiliationStatus: 'active', validUntil: '31/12/2026' });
    onShowToast('success', 'Filiação Homologada', `A anuidade e filiação de ${athleteName} foram confirmadas.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-100 text-fplp-blue">
              <UserCheck size={24} />
            </span>
            <div>
              <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 tracking-tight">
                Gestão do Atleta & Paratleta FPLP
              </h2>
              <p className="text-xs text-gray-500">
                Organizado por módulos de alto rendimento, classificação funcional, inscrições e suporte desportivo.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setNewAthleteModalOpen(true)}
          className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-fplp-blue-600 transition-all shadow-md active:scale-95"
        >
          <Plus size={16} /> Novo Cadastro de Atleta
        </button>
      </div>

      {/* The 6 Sub-Modules Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { 
            id: 'visao-geral', 
            label: 'Visão Geral', 
            desc: 'Resumo e atalhos', 
            icon: LayoutDashboard,
            badge: null
          },
          { 
            id: 'perfil', 
            label: 'Perfil & Rankings', 
            desc: 'Pontuação e medalhas', 
            icon: Trophy,
            badge: `${totalAthletes} atletas`
          },
          { 
            id: 'medico', 
            label: 'Médico & Laudos', 
            desc: 'Classificação Funcional', 
            icon: Stethoscope,
            badge: pendingMedicalCount > 0 ? `${pendingMedicalCount} pendentes` : 'Regular',
            badgeColor: pendingMedicalCount > 0 ? 'bg-amber-500 text-white' : 'bg-emerald-100 text-emerald-800'
          },
          { 
            id: 'competicoes', 
            label: 'Competições', 
            desc: 'Inscrições em 1 clique', 
            icon: CalendarDays,
            badge: `${competitions.length} eventos`
          },
          { 
            id: 'financeiro', 
            label: 'Financeiro & Bolsas', 
            desc: 'Anuidade e PIX', 
            icon: CreditCard,
            badge: 'Anuidade 2026'
          },
          { 
            id: 'suporte', 
            label: 'Configurações & Suporte', 
            desc: 'Acessibilidade, temas e FAQ', 
            icon: Settings,
            badge: 'Acessibilidade'
          },
        ].map((mod) => {
          const Icon = mod.icon;
          const isActive = currentTab === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => setCurrentTab(mod.id as any)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between relative overflow-hidden group ${
                isActive 
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-fplp-blue/50' 
                  : 'bg-white text-slate-800 border-slate-200 hover:border-fplp-blue/50 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3 w-full">
                <div className={`p-2.5 rounded-xl ${
                  isActive ? 'bg-fplp-blue text-white' : 'bg-slate-100 text-slate-700 group-hover:bg-blue-50 group-hover:text-fplp-blue'
                }`}>
                  <Icon size={20} />
                </div>
                {mod.badge && (
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    mod.badgeColor || (isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600')
                  }`}>
                    {mod.badge}
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-oswald font-bold text-sm uppercase tracking-wide leading-tight">
                  {mod.label}
                </h4>
                <p className={`text-[11px] mt-0.5 line-clamp-1 ${
                  isActive ? 'text-slate-300' : 'text-slate-500'
                }`}>
                  {mod.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* 1. VISÃO GERAL (RESUMO E ATALHOS) */}
      {/* ========================================================= */}
      {currentTab === 'visao-geral' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Total de Atletas</span>
                <p className="text-3xl font-oswald font-black text-slate-900 mt-1">{totalAthletes}</p>
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                  <CheckCircle2 size={12} /> {activeAffiliations} com filiação ativa
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-fplp-blue flex items-center justify-center">
                <UserCheck size={24} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Paratletas Cadastrados</span>
                <p className="text-3xl font-oswald font-black text-blue-600 mt-1">{totalParathletes}</p>
                <span className="text-[11px] text-blue-600 font-semibold flex items-center gap-1 mt-1">
                  <Accessibility size={12} /> CPB & Paradesporto Pará
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Accessibility size={24} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Laudos / Médico</span>
                <p className="text-3xl font-oswald font-black text-amber-600 mt-1">{pendingMedicalCount}</p>
                <span className="text-[11px] text-amber-600 font-semibold flex items-center gap-1 mt-1">
                  <Clock size={12} /> Avaliações pendentes
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Stethoscope size={24} />
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Calendário 2026</span>
                <p className="text-3xl font-oswald font-black text-slate-900 mt-1">{competitions.length}</p>
                <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1 mt-1">
                  <CalendarDays size={12} /> Etapas programadas
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <CalendarDays size={24} />
              </div>
            </div>
          </div>

          {/* Quick Shortcuts Section */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-base font-oswald font-bold uppercase text-slate-900 mb-4 flex items-center gap-2">
              <Sparkles className="text-amber-500" size={18} />
              Atalhos Rápidos de Gestão
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button
                onClick={() => setCurrentTab('perfil')}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition-all text-left group"
              >
                <Trophy className="text-fplp-blue mb-2 group-hover:scale-110 transition-transform" size={20} />
                <h5 className="font-oswald font-bold text-sm uppercase text-slate-900">Rankings & Pontos</h5>
                <p className="text-[11px] text-slate-500 mt-1">Lançar pontos e medalhas das etapas</p>
              </button>

              <button
                onClick={() => setCurrentTab('medico')}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition-all text-left group"
              >
                <Stethoscope className="text-emerald-600 mb-2 group-hover:scale-110 transition-transform" size={20} />
                <h5 className="font-oswald font-bold text-sm uppercase text-slate-900">Homologar Laudos</h5>
                <p className="text-[11px] text-slate-500 mt-1">Validar classificação funcional CPB</p>
              </button>

              <button
                onClick={() => setCurrentTab('financeiro')}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition-all text-left group"
              >
                <CreditCard className="text-purple-600 mb-2 group-hover:scale-110 transition-transform" size={20} />
                <h5 className="font-oswald font-bold text-sm uppercase text-slate-900">Baixa de Anuidade</h5>
                <p className="text-[11px] text-slate-500 mt-1">Confirmar pagamentos PIX 2026</p>
              </button>

              <button
                onClick={() => setCurrentTab('suporte')}
                className="p-4 rounded-2xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 transition-all text-left group"
              >
                <Accessibility className="text-fplp-red mb-2 group-hover:scale-110 transition-transform" size={20} />
                <h5 className="font-oswald font-bold text-sm uppercase text-slate-900">Acessibilidade & FAQ</h5>
                <p className="text-[11px] text-slate-500 mt-1">VLibras, alto contraste e suporte</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. PERFIL & RANKINGS (PONTUAÇÃO E MEDALHAS) */}
      {/* ========================================================= */}
      {currentTab === 'perfil' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="relative w-full sm:w-80">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Buscar atleta por nome, CPF ou registro..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50/50"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedModality}
                onChange={e => setSelectedModality(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="all">Todas as Modalidades</option>
                <option value="Karatê">Karatê</option>
                <option value="Judô">Judô</option>
                <option value="Jiu-Jitsu">Jiu-Jitsu</option>
                <option value="Wrestling">Wrestling</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAthletes.map(ath => {
              const medals = Array.isArray(ath.medals)
                ? {
                    gold: ath.medals.filter((m: any) => m.type === 'gold').length || 1,
                    silver: ath.medals.filter((m: any) => m.type === 'silver').length || 1,
                    bronze: ath.medals.filter((m: any) => m.type === 'bronze').length || 0
                  }
                : (ath.medals as any) || { gold: 1, silver: 1, bronze: 0 };
              return (
                <div 
                  key={ath.id}
                  className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                        <img 
                          src={ath.avatarUrl || ath.photoUrl || ath.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300'} 
                          alt={ath.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="font-oswald font-bold text-base uppercase text-slate-900 truncate leading-tight">
                          {ath.name}
                        </h4>
                        <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                          {ath.federationCode || ath.registrationNumber || 'FPLP-2026-0000'}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <span className="bg-blue-50 text-fplp-blue text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {ath.modality}
                          </span>
                          {ath.isParathlete && (
                            <span className="bg-fplp-blue text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                              Paratleta
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs py-3 border-y border-slate-100 mb-4 bg-slate-50/50 rounded-xl px-3">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Graduação:</span>
                        <p className="font-bold text-slate-800">{ath.belt || 'Faixa Preta'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Clube / Dojô:</span>
                        <p className="font-bold text-slate-800 truncate">{ath.club || 'Belém'}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Pontos 2026:</span>
                        <p className="font-black font-oswald text-fplp-red text-sm">{ath.points || 1200} pts</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Status:</span>
                        <p className={`font-bold ${ath.affiliationStatus === 'active' ? 'text-emerald-700' : 'text-amber-600'}`}>
                          {ath.affiliationStatus === 'active' ? 'Filiado' : 'Pendente'}
                        </p>
                      </div>
                    </div>

                    {/* Medal Box */}
                    <div className="flex items-center justify-around p-2.5 bg-amber-50/50 rounded-xl border border-amber-200/50 text-center">
                      <div>
                        <span className="text-amber-500 font-bold text-xs">🥇 Ouro</span>
                        <p className="font-oswald font-black text-slate-900">{medals.gold || 0}</p>
                      </div>
                      <div className="border-x border-amber-200/60 px-3">
                        <span className="text-slate-400 font-bold text-xs">🥈 Prata</span>
                        <p className="font-oswald font-black text-slate-900">{medals.silver || 0}</p>
                      </div>
                      <div>
                        <span className="text-amber-700 font-bold text-xs">🥉 Bronze</span>
                        <p className="font-oswald font-black text-slate-900">{medals.bronze || 0}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => {
                        const newPts = prompt(`Pontuação atual de ${ath.name}: ${ath.points || 1200}.\nDigite a nova pontuação:`, (ath.points || 1200).toString());
                        if (newPts && !isNaN(Number(newPts))) {
                          updateAthlete(ath.id, { points: Number(newPts) });
                          onShowToast('success', 'Pontos Atualizados', `Pontuação de ${ath.name} ajustada para ${newPts} pts.`);
                        }
                      }}
                      className="text-[11px] font-bold text-fplp-blue hover:underline uppercase"
                    >
                      Ajustar Pontos
                    </button>

                    <button
                      onClick={() => {
                        setSelectedAthleteModal(ath);
                      }}
                      className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 uppercase"
                    >
                      <Eye size={13} /> Ver Detalhes
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. MÉDICO & LAUDOS (CLASSIFICAÇÃO FUNCIONAL) */}
      {/* ========================================================= */}
      {currentTab === 'medico' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-oswald font-bold uppercase text-slate-900 flex items-center gap-2">
                  <Stethoscope className="text-emerald-600" size={22} />
                  Junta Médica & Classificação Funcional de Paratletas (CPB / FPLP)
                </h3>
                <p className="text-xs text-slate-500">
                  Avalie laudos clínicos, atestados médicos de aptidão física e homoloque classes funcionais para paratletas de Judô, Karatê e Lutas.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl">
                  Banca Ativa: Dr. Marcos Vinicius (CRM/PA 14.892)
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Atleta</th>
                    <th className="p-3">Modalidade</th>
                    <th className="p-3">Tipo de Deficiência</th>
                    <th className="p-3">Classe Funcional</th>
                    <th className="p-3">Status Médico</th>
                    <th className="p-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {athletes.map(ath => (
                    <tr key={ath.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="p-3">
                        <div className="font-bold text-slate-900 uppercase">{ath.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{ath.cpf || 'Sem CPF'}</div>
                      </td>
                      <td className="p-3">
                        <span className="bg-blue-50 text-fplp-blue font-bold px-2 py-0.5 rounded-full text-[10px]">
                          {ath.modality}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600">
                        {ath.disabilityType || (ath.isParathlete ? 'Física / Motora' : 'Atleta Convencional')}
                      </td>
                      <td className="p-3">
                        <span className="font-bold font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-800">
                          {ath.functionalClass || (ath.isParathlete ? 'K44 / B2' : 'N/A')}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                          ath.medicalStatus === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ath.medicalStatus === 'approved' ? 'Apto / Aprovado' : 'Em Análise'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              updateAthlete(ath.id, { medicalStatus: 'approved' });
                              onShowToast('success', 'Laudo Aprovado', `Atestado médico de ${ath.name} homologado.`);
                            }}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] transition-colors"
                          >
                            Aprovar Laudo
                          </button>
                          <button
                            onClick={() => {
                              const newClass = prompt(`Informe a nova Classe Funcional CPB para ${ath.name}:`, ath.functionalClass || 'K44');
                              if (newClass) {
                                updateAthlete(ath.id, { functionalClass: newClass, isParathlete: true });
                                onShowToast('success', 'Classe Atualizada', `Classe alterada para ${newClass}.`);
                              }
                            }}
                            className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-bold text-[11px]"
                          >
                            Editar Classe
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. COMPETIÇÕES (INSCRIÇÕES EM 1 CLIQUE) */}
      {/* ========================================================= */}
      {currentTab === 'competicoes' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-oswald font-bold uppercase text-slate-900 flex items-center gap-2">
                  <CalendarDays className="text-purple-600" size={22} />
                  Inscrições em 1 Clique para Campeonatos Oficiais
                </h3>
                <p className="text-xs text-slate-500">
                  Gerencie as inscrições automáticas de atletas com anuidade ativa nas etapas estaduais e nacionais.
                </p>
              </div>

              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1.5 rounded-xl">
                Validação Rápida de Pesagem & Chaves
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {competitions.slice(0, 4).map(comp => (
                <div key={comp.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-fplp-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        {comp.modality}
                      </span>
                      <span className="text-xs font-bold text-slate-500">{comp.date}</span>
                    </div>
                    <h4 className="font-oswald font-bold text-base uppercase text-slate-900 leading-snug">
                      {comp.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">{comp.location}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Inscrições Confirmadas: <span className="text-fplp-blue">{Math.floor(18 + Math.random() * 25)}</span>
                    </span>
                    <button
                      onClick={() => onShowToast('info', 'Chave de Lutas', `Exportando lista de inscritos de "${comp.title}"...`)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 text-white font-bold text-xs uppercase hover:bg-slate-800"
                    >
                      Exportar Súmula
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. FINANCEIRO & BOLSAS (ANUIDADE E PIX) */}
      {/* ========================================================= */}
      {currentTab === 'financeiro' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-sm md:col-span-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Chave PIX Oficial FPLP (CNPJ)
              </span>
              <h3 className="text-2xl font-mono font-bold mt-1 text-white select-all">
                financeiro@fplp.com.br
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Conta Federativa homologada para recebimento de taxas de filiação individual (R$ 150,00), renovação de agremiações (R$ 350,00) e taxas de inscrição em torneios.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-4 border-t border-slate-700 text-xs">
                <div>
                  <span className="text-slate-400">Anuidade Atleta:</span>
                  <p className="font-bold text-emerald-400">R$ 150,00 / ano</p>
                </div>
                <div>
                  <span className="text-slate-400">Paratletas (Isenção/Subsídio):</span>
                  <p className="font-bold text-blue-400">100% Gratuito (SEEL)</p>
                </div>
                <div>
                  <span className="text-slate-400">Bolsa Talento Pará:</span>
                  <p className="font-bold text-amber-400">Edital Aberto 2026</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="font-oswald font-bold text-base uppercase text-slate-900">
                  Emitir Declaração de Quitação
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Gere certificado de regularidade cadastral e financeira para inscrição em editais de Bolsa Atleta.
                </p>
              </div>

              <button
                onClick={() => onShowToast('success', 'Declaração Gerada', 'Documento PDF com chancela digital e QR Code gerado.')}
                className="w-full mt-4 py-2.5 bg-fplp-blue text-white rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-fplp-blue-600 transition-colors flex items-center justify-center gap-1.5"
              >
                <Download size={15} /> Baixar Declaração Modelo
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs">
            <h4 className="font-oswald font-bold text-base uppercase text-slate-900 mb-4">
              Controle de Anuidades e Filiação 2026
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Atleta</th>
                    <th className="p-3">Modalidade</th>
                    <th className="p-3">Vencimento</th>
                    <th className="p-3">Status Anuidade</th>
                    <th className="p-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {athletes.map(ath => (
                    <tr key={ath.id} className="hover:bg-slate-50/60">
                      <td className="p-3 font-bold text-slate-900 uppercase">{ath.name}</td>
                      <td className="p-3">{ath.modality}</td>
                      <td className="p-3 font-mono">{ath.validUntil || '31/12/2026'}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                          ath.affiliationStatus === 'active' 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {ath.affiliationStatus === 'active' ? 'Pago (PIX)' : 'Aguardando Comprovante'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {ath.affiliationStatus !== 'active' ? (
                          <button
                            onClick={() => handleApproveAffiliation(ath.id, ath.name)}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px]"
                          >
                            Dar Baixa PIX
                          </button>
                        ) : (
                          <span className="text-emerald-600 font-bold text-[11px] flex items-center justify-end gap-1">
                            <CheckCircle2 size={13} /> Quitado
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. CONFIGURAÇÕES & SUPORTE (ACESSIBILIDADE, TEMAS E FAQ) */}
      {/* ========================================================= */}
      {currentTab === 'suporte' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900 flex items-center gap-2">
                <Settings className="text-fplp-blue" size={22} />
                Configurações de Acessibilidade & Suporte Desportivo
              </h3>
              <p className="text-xs text-slate-500">
                Ajuste os parâmetros de acessibilidade do portal para atletas com deficiência visual, auditiva e motora.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60">
                <span className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5 mb-2">
                  <Accessibility className="text-blue-600" size={16} /> VLibras Ativo
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Widget oficial do VLibras habilitado no portal para tradução automática em Língua Brasileira de Sinais.
                </p>
                <div className="mt-4">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                    Habilitado no Portal
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60">
                <span className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5 mb-2">
                  <Eye className="text-purple-600" size={16} /> Alto Contraste
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Modo de alto contraste para atletas com baixa visão em conformidade com as diretrizes e-MAG do Governo Federal.
                </p>
                <div className="mt-4">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                    Disponível no Header
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60">
                <span className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5 mb-2">
                  <HelpCircle className="text-amber-600" size={16} /> Suporte Via WhatsApp
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Canal direto de atendimento via WhatsApp flutuante no portal para dúvidas sobre filiação e carteirinha.
                </p>
                <div className="mt-4">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                    Ativo (91 98456-7890)
                  </span>
                </div>
              </div>
            </div>

            {/* FAQ Management */}
            <div className="pt-6 border-t border-slate-100">
              <h4 className="font-oswald font-bold text-base uppercase text-slate-900 mb-3">
                Dúvidas Frequentes da Área do Atleta (FAQ)
              </h4>

              <div className="space-y-3">
                {[
                  { q: 'Como emitir a Carteirinha Digital FPLP 2026?', a: 'Acesse a Área do Atleta e clique no botão "Carteira Digital". Ela é gerada automaticamente com QR Code antifraude.' },
                  { q: 'Qual o prazo para homologação de laudo médico de paratleta?', a: 'A junta médica da FPLP avalia os laudos em até 5 dias úteis antes do congresso técnico de cada competição.' },
                  { q: 'Como comprovar filiação para o edital Bolsa Talento?', a: 'Baixe a Declaração de Quitação no menu Financeiro com chancela oficial da federação.' }
                ].map((faq, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="font-bold text-xs text-slate-900">{faq.q}</p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: NOVO ATLETA */}
      {/* ========================================================= */}
      {newAthleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Cadastrar Novo Atleta / Paratleta
              </h3>
              <button onClick={() => setNewAthleteModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateAthlete} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={newAthleteForm.name}
                  onChange={e => setNewAthleteForm({ ...newAthleteForm, name: e.target.value })}
                  placeholder="Ex: Gabriel Soares de Oliveira"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">CPF</label>
                  <input
                    type="text"
                    value={newAthleteForm.cpf}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, cpf: e.target.value })}
                    placeholder="000.000.000-00"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">E-mail *</label>
                  <input
                    type="email"
                    required
                    value={newAthleteForm.email}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, email: e.target.value })}
                    placeholder="atleta@email.com"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Modalidade</label>
                  <select
                    value={newAthleteForm.modality}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, modality: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Karatê">Karatê</option>
                    <option value="Judô">Judô</option>
                    <option value="Jiu-Jitsu">Jiu-Jitsu</option>
                    <option value="Wrestling">Wrestling</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Graduação / Faixa</label>
                  <input
                    type="text"
                    value={newAthleteForm.belt}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, belt: e.target.value })}
                    placeholder="Faixa Preta 1º Dan"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Clube / Dojô</label>
                  <input
                    type="text"
                    value={newAthleteForm.club}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, club: e.target.value })}
                    placeholder="Associação Paraense de Lutas"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Município</label>
                  <input
                    type="text"
                    value={newAthleteForm.city}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, city: e.target.value })}
                    placeholder="Belém"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              {/* Parathlete check */}
              <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200/60 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAthleteForm.isParathlete}
                    onChange={e => setNewAthleteForm({ ...newAthleteForm, isParathlete: e.target.checked })}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs font-bold uppercase text-blue-900 flex items-center gap-1">
                    <Accessibility size={14} /> Atleta Paradesportivo (Paratleta)
                  </span>
                </label>

                {newAthleteForm.isParathlete && (
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Tipo de Deficiência</label>
                      <input
                        type="text"
                        value={newAthleteForm.disabilityType}
                        onChange={e => setNewAthleteForm({ ...newAthleteForm, disabilityType: e.target.value })}
                        placeholder="Ex: Física / Visual"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1">Classe Funcional CPB</label>
                      <input
                        type="text"
                        value={newAthleteForm.functionalClass}
                        onChange={e => setNewAthleteForm({ ...newAthleteForm, functionalClass: e.target.value })}
                        placeholder="Ex: K44 / B2"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setNewAthleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase border border-slate-200 text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-fplp-blue-600"
                >
                  Confirmar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VER DETALHES DO ATLETA */}
      {selectedAthleteModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Ficha do Atleta FPLP
              </h3>
              <button onClick={() => setSelectedAthleteModal(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-4">
                <img 
                  src={selectedAthleteModal.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300'} 
                  alt={selectedAthleteModal.name} 
                  className="w-16 h-16 rounded-2xl object-cover border"
                />
                <div>
                  <h4 className="font-oswald font-bold text-lg uppercase text-slate-900">{selectedAthleteModal.name}</h4>
                  <p className="text-xs text-slate-500 font-mono">{selectedAthleteModal.federationCode || selectedAthleteModal.registrationNumber}</p>
                  <p className="text-xs text-slate-500">{selectedAthleteModal.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 rounded-2xl text-xs">
                <div>
                  <span className="text-slate-400">Modalidade:</span>
                  <p className="font-bold text-slate-800">{selectedAthleteModal.modality}</p>
                </div>
                <div>
                  <span className="text-slate-400">Graduação:</span>
                  <p className="font-bold text-slate-800">{selectedAthleteModal.belt || 'Faixa Preta'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Clube:</span>
                  <p className="font-bold text-slate-800">{selectedAthleteModal.club || 'Belém'}</p>
                </div>
                <div>
                  <span className="text-slate-400">Município:</span>
                  <p className="font-bold text-slate-800">{selectedAthleteModal.city || 'Belém - PA'}</p>
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100">
                <button
                  onClick={() => setSelectedAthleteModal(null)}
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-slate-900 text-white"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
