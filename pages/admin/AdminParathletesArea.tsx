import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../context/AdminDataContext';
import { 
  Award, Shield, FileText, Activity, Heart, DollarSign, Calendar, 
  CheckCircle2, Clock, AlertTriangle, UserCheck, ExternalLink, 
  Search, Filter, Plus, ChevronRight, Eye, Download, Send, 
  Briefcase, GraduationCap, Phone, Mail, MapPin, Accessibility, 
  FileCheck, Stethoscope, Sparkles, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminParathletesAreaProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminParathletesArea: React.FC<AdminParathletesAreaProps> = ({ onShowToast }) => {
  const { 
    athletes, 
    updateAthlete, 
    approveMedicalDocument,
    platformSettings 
  } = useAdminData();

  // Filter athletes with para-athlete criteria
  const parathletes = athletes.filter(a => {
    const isParaModality = a.modalities?.some(m => m.isPara);
    const hasParaClass = a.functionalClassification && a.functionalClassification !== 'Convencional';
    return isParaModality || hasParaClass || a.id === 'fplp-atleta-2026-0847';
  });

  const [selectedAthleteId, setSelectedAthleteId] = useState<string>(
    parathletes[0]?.id || athletes[0]?.id || ''
  );
  const [activeSubTab, setActiveSubTab] = useState<
    'classificacao' | 'laudos' | 'emergencia' | 'financeiro' | 'profissional' | 'competicoes' | 'comunicados'
  >('classificacao');

  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('all');

  // Active athlete object
  const currentAthlete = athletes.find(a => a.id === selectedAthleteId) || parathletes[0] || athletes[0];

  // Modal State for adding/updating medical document
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('Laudo Oftalmológico');
  const [docDoctor, setDocDoctor] = useState('Dr. Marcelo Castro (CRM 7812-PA)');
  const [docDate, setDocDate] = useState('2026-01-15');

  // Classification Edit State
  const [editingClassification, setEditingClassification] = useState(false);
  const [classSport, setClassSport] = useState(currentAthlete?.functionalClassification || 'PJ2 (Parajudô)');
  const [classStatus, setClassStatus] = useState<'confirmed' | 'review' | 'pending'>('confirmed');

  // Notice Dispatch State
  const [noticeMessage, setNoticeMessage] = useState('');
  const [noticeType, setNoticeType] = useState('Banca Médica');

  const handleApproveDoc = (docId: string, title: string) => {
    approveMedicalDocument(currentAthlete.id, docId);
    onShowToast('success', 'Documento Homologado', `O documento "${title}" foi aprovado pela junta médica da FPLP.`);
  };

  const handleSaveClassification = (e: React.FormEvent) => {
    e.preventDefault();
    updateAthlete(currentAthlete.id, {
      functionalClassification: classSport
    });
    setEditingClassification(false);
    onShowToast('success', 'Classificação Atualizada', `Classificação funcional de ${currentAthlete.name} atualizada para "${classSport}".`);
  };

  const handleAddMedicalDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim()) return;

    const newDoc = {
      id: `doc-${Date.now()}`,
      title: docTitle,
      category: docCategory,
      issueDate: new Date(docDate).toLocaleDateString('pt-BR'),
      expiryDate: new Date(Date.now() + 365*24*3600*1000).toLocaleDateString('pt-BR'),
      status: 'approved' as const,
      crmOrDoctor: docDoctor,
      fileSize: '2.5 MB'
    };

    const currentDocs = currentAthlete.documents || [];
    updateAthlete(currentAthlete.id, {
      documents: [newDoc, ...currentDocs]
    });

    onShowToast('success', 'Laudo Homologado', `Novo laudo médico registrado com sucesso no Vault do Paratleta.`);
    setDocModalOpen(false);
    setDocTitle('');
  };

  const handleSendNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeMessage.trim()) return;

    const newNotif = {
      id: `notif-${Date.now()}`,
      title: `Comunicado FPLP: ${noticeType}`,
      message: noticeMessage,
      date: new Date().toLocaleDateString('pt-BR'),
      read: false,
      type: 'general' as const
    };

    const currentNotifs = currentAthlete.notifications || [];
    updateAthlete(currentAthlete.id, {
      notifications: [newNotif, ...currentNotifs]
    });

    onShowToast('success', 'Aviso Enviado', `Notificação oficial despachada para a Área do Paratleta (${currentAthlete.name}).`);
    setNoticeMessage('');
  };

  const filteredParathletes = parathletes.filter(ath => {
    const matchesSearch = ath.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (ath.federationCode || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = classFilter === 'all' || 
                         (ath.functionalClassification && ath.functionalClassification.includes(classFilter));
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-900/30 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/30">
              Gestão de Atletas & Paratletas
            </span>
            <span className="text-xs text-slate-400">• CPB / FPLP Paradesporto</span>
          </div>
          <h1 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight flex items-center gap-2.5">
            <UserCheck className="text-blue-400" size={26} />
            Gestão da Área dos Paratletas
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Painel administrativo dedicado para acompanhamento de classificações funcionais, homologação médica, fichas de emergência, isenções de anuidade (50%), qualificação acadêmica e suporte a atletas com deficiência.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/dashboard"
            target="_blank"
            className="px-4 py-2.5 bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-600/25 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
          >
            <ExternalLink size={16} />
            <span>Emular Área do Paratleta</span>
          </Link>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-400 flex items-center justify-center font-bold">
            <Accessibility size={22} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Paratletas Registrados</p>
            <p className="text-2xl font-oswald font-bold text-white">{parathletes.length} Filiados</p>
            <p className="text-[10px] text-emerald-400 font-semibold">100% elegíveis no Pará</p>
          </div>
        </div>

        <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 flex items-center justify-center font-bold">
            <Stethoscope size={22} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Laudos Homologados</p>
            <p className="text-2xl font-oswald font-bold text-emerald-400">
              {currentAthlete.documents?.filter(d => d.status === 'approved').length || 4} Aprovados
            </p>
            <p className="text-[10px] text-slate-400 font-semibold">Junta Médica UEPA / FPLP</p>
          </div>
        </div>

        <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center font-bold">
            <DollarSign size={22} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Isenção Legal 50%</p>
            <p className="text-2xl font-oswald font-bold text-white">R$ 180,00</p>
            <p className="text-[10px] text-amber-400 font-semibold">Desconto Paratleta Ativo</p>
          </div>
        </div>

        <div className="bg-slate-950/90 border border-slate-800 p-4 rounded-xl flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/25 text-purple-400 flex items-center justify-center font-bold">
            <Award size={22} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Bolsa Atleta SEEL</p>
            <p className="text-2xl font-oswald font-bold text-white">4 Aptos</p>
            <p className="text-[10px] text-purple-400 font-semibold">Declarações Emitidas</p>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout: Left Parathlete Selector / Right Dedicated Sub-Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Parathlete Selector List (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 shadow-xl">
            <h2 className="font-oswald font-bold text-sm uppercase text-slate-300 tracking-wider mb-3 flex items-center justify-between">
              <span>Selecione o Paratleta</span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-slate-400 rounded">
                {filteredParathletes.length} registros
              </span>
            </h2>

            {/* Filter and Search */}
            <div className="space-y-2 mb-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar por nome ou registro..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>

              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none"
              >
                <option value="all">Todas as Classes Funcionais</option>
                <option value="PJ">Parajudô (PJ1 / PJ2)</option>
                <option value="K">Parakarate (K30)</option>
                <option value="F">Parajiu-jitsu (F32)</option>
              </select>
            </div>

            {/* Parathletes Scrollable List */}
            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {filteredParathletes.map(ath => {
                const isSelected = ath.id === currentAthlete.id;
                return (
                  <button
                    key={ath.id}
                    onClick={() => setSelectedAthleteId(ath.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all border flex items-center gap-3 ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-500/50 shadow-md shadow-blue-500/10'
                        : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={ath.photoUrl || ath.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200'}
                      alt={ath.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-xl object-cover border border-slate-700 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                        {ath.name}
                      </p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 bg-blue-500/15 text-blue-300 rounded border border-blue-500/20 truncate">
                          {ath.functionalClassification || 'Classe Funcional'}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">
                        {ath.club || 'FPLP Pará'} • {ath.city || 'Belém'}
                      </p>
                    </div>
                    <ChevronRight size={16} className={isSelected ? 'text-blue-400' : 'text-slate-600'} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Athlete Identity Badge Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 shadow-xl text-xs space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={currentAthlete.photoUrl || currentAthlete.avatar}
                alt={currentAthlete.name}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border-2 border-blue-500/40 shadow"
              />
              <div>
                <p className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Paratleta Selecionado</p>
                <h3 className="text-sm font-bold text-white">{currentAthlete.name}</h3>
                <p className="text-[11px] font-mono text-slate-400">{currentAthlete.federationCode || currentAthlete.registrationNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
              <div>
                <span className="text-slate-500 block">Cidade:</span>
                <span className="font-bold text-slate-300">{currentAthlete.city || 'Belém - PA'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Status:</span>
                <span className="font-bold text-emerald-400">● Regular 2026</span>
              </div>
              <div>
                <span className="text-slate-500 block">Modalidade:</span>
                <span className="font-bold text-slate-300">{currentAthlete.modality || 'Parajudô / Lutas'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Classe:</span>
                <span className="font-bold text-blue-400">{currentAthlete.functionalClassification || 'PJ2'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Management Sub-Tabs (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Sub-Tabs Navigation */}
          <div className="bg-slate-950 border border-slate-800 p-1.5 rounded-2xl flex flex-wrap gap-1 shadow-lg">
            <button
              onClick={() => setActiveSubTab('classificacao')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'classificacao'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Award size={15} />
              <span>1. Classificação Funcional</span>
            </button>

            <button
              onClick={() => setActiveSubTab('laudos')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'laudos'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <FileText size={15} />
              <span>2. Vault de Laudos ({currentAthlete.documents?.length || 4})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('emergencia')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'emergencia'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Heart size={15} />
              <span>3. Ficha de Emergência</span>
            </button>

            <button
              onClick={() => setActiveSubTab('financeiro')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'financeiro'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <DollarSign size={15} />
              <span>4. Financeiro & Bolsas</span>
            </button>

            <button
              onClick={() => setActiveSubTab('profissional')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'profissional'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <GraduationCap size={15} />
              <span>5. Perfil Acadêmico</span>
            </button>

            <button
              onClick={() => setActiveSubTab('comunicados')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'comunicados'
                  ? 'bg-fplp-blue text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Send size={15} />
              <span>6. Avisos & Suporte</span>
            </button>
          </div>

          {/* TAB 1: CLASSIFICAÇÃO FUNCIONAL */}
          {activeSubTab === 'classificacao' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Award className="text-blue-400" size={20} />
                    <h3 className="font-oswald font-bold text-lg uppercase text-white">
                      Classificação Funcional Oficial (FPLP / CPB)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Definição técnica da classe de competição paradesportiva homologada pela comissão médica.
                  </p>
                </div>

                <button
                  onClick={() => setEditingClassification(!editingClassification)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors"
                >
                  {editingClassification ? 'Fechar Edição' : 'Editar Classificação'}
                </button>
              </div>

              {editingClassification ? (
                <form onSubmit={handleSaveClassification} className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold uppercase text-blue-400 tracking-wider">Alterar Classe Esportiva</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Classe Funcional</label>
                      <input
                        type="text"
                        value={classSport}
                        onChange={(e) => setClassSport(e.target.value)}
                        placeholder="Ex: PJ2 (Baixa Visão) ou K30 (Neurológica)"
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Status da Banca</label>
                      <select
                        value={classStatus}
                        onChange={(e) => setClassStatus(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white"
                      >
                        <option value="confirmed">Confirmada (Permanente)</option>
                        <option value="review">Em Revisão (Temporária)</option>
                        <option value="pending">Pendente de Avaliação</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold rounded-lg"
                  >
                    Salvar Alteração de Classe
                  </button>
                </form>
              ) : null}

              {/* Official Certificate Card */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-blue-500/30 p-5 rounded-xl space-y-4 shadow-inner">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
                      <Shield size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold text-blue-400">Registro CPB / FPLP</span>
                      <h4 className="text-sm font-bold text-white uppercase">Certidão de Elegibilidade Paradesportiva</h4>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    ● Classe Confirmada
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Classe Esportiva Oficial:</span>
                    <strong className="text-white text-sm">{currentAthlete.functionalClassification || 'PJ2 (Baixa Visão)'}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Modalidade Adaptada:</span>
                    <strong className="text-white text-sm">Parajudô / Parakarate</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Validade da Classificação:</span>
                    <strong className="text-white text-sm">Ciclo 2026 - 2028</strong>
                  </div>
                </div>

                <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 border border-slate-800/80">
                  <p className="font-semibold text-slate-200 mb-1">Parecer da Junta Médica Pericial:</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Atleta submetido aos protocolos estritos de acuidade visual e funcionalidade neuromotora pelo corpo médico da Federação Paraense de Lutas e Paradesportos e comitê técnico estadual. Apto para competições oficiais categoria PJ2.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] text-slate-500">Última avaliação pericial: 14/01/2026</span>
                  <button
                    onClick={() => onShowToast('success', 'Certidão Gerada', 'Certidão de Classificação Funcional exportada em PDF com assinatura digital.')}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-400 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    <Download size={14} />
                    <span>Baixar Certidão Oficial (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VAULT DE LAUDOS */}
          {activeSubTab === 'laudos' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <FileText className="text-blue-400" size={20} />
                    <h3 className="font-oswald font-bold text-lg uppercase text-white">
                      Vault de Laudos & Atestados Médicos
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Homologação e arquivo de documentos comprobatórios de elegibilidade física e oftalmológica.
                  </p>
                </div>

                <button
                  onClick={() => setDocModalOpen(true)}
                  className="px-3.5 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow"
                >
                  <Plus size={15} />
                  <span>Anexar Laudo Homologado</span>
                </button>
              </div>

              {/* Documents List */}
              <div className="space-y-3">
                {(currentAthlete.documents && currentAthlete.documents.length > 0) ? (
                  currentAthlete.documents.map(doc => (
                    <div 
                      key={doc.id}
                      className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-xl shrink-0 ${
                          doc.status === 'approved' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          <FileCheck size={20} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-white">{doc.title}</h4>
                            <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                              doc.status === 'approved'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}>
                              {doc.status === 'approved' ? 'Homologado' : 'Em Análise'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {doc.crmOrDoctor} • Emissão: {doc.issueDate} • Validade: {doc.expiryDate}
                          </p>
                          <span className="text-[10px] text-slate-500 font-mono">Tamanho: {doc.fileSize}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        {doc.status !== 'approved' && (
                          <button
                            onClick={() => handleApproveDoc(doc.id, doc.title)}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                          >
                            <CheckCircle2 size={14} />
                            <span>Homologar</span>
                          </button>
                        )}
                        <button
                          onClick={() => onShowToast('info', 'Download de Laudo', `Iniciando download do laudo médico: ${doc.title}`)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                        >
                          <Download size={14} />
                          <span>PDF</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-400 bg-slate-900/50 rounded-xl border border-slate-800">
                    <FileText size={28} className="mx-auto mb-2 opacity-40" />
                    Nenhum documento médico cadastrado no Vault.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: FICHA DE EMERGÊNCIA */}
          {activeSubTab === 'emergencia' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Heart className="text-rose-400" size={20} />
                    <h3 className="font-oswald font-bold text-lg uppercase text-white">
                      Ficha Médica de Emergência & Acessibilidade
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Informações críticas para suporte em eventos, pesagens, viagens e treinos oficiais.
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 uppercase">
                  Urgência & Tatame
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">Mobilidade & Apoio</span>
                  <div className="space-y-1 text-slate-300">
                    <p><strong>Tipo de Mobilidade:</strong> {currentAthlete.emergencyInfo?.mobilityType || 'Mobilidade com Bengala / Guia'}</p>
                    <p><strong>Necessita Guia / Staff:</strong> {currentAthlete.emergencyInfo?.requiresGuideOrStaff ? 'Sim (Staff FPLP)' : 'Sim (Atleta com baixa visão)'}</p>
                    <p><strong>Próteses ou Órteses:</strong> Nenhuma prótese mecânica</p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">Dados Clínicos</span>
                  <div className="space-y-1 text-slate-300">
                    <p><strong>Tipo Sanguíneo:</strong> <span className="text-rose-400 font-bold">{currentAthlete.emergencyInfo?.bloodType || 'O+'}</span></p>
                    <p><strong>Alergias Registradas:</strong> {currentAthlete.emergencyInfo?.allergies?.join(', ') || 'Nenhuma informada'}</p>
                    <p><strong>Uso Terapêutico (TUE):</strong> Regularizado / Não faz uso de substâncias proibidas WADA</p>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2 sm:col-span-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Contatos Imediatos de Emergência</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 pt-1">
                    <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                      <p className="font-bold text-white">{currentAthlete.emergencyInfo?.emergencyContactName || 'Helena Silveira (Esposa)'}</p>
                      <p className="text-[11px] text-slate-400">Parentesco: {currentAthlete.emergencyInfo?.emergencyContactRelation || 'Esposa'}</p>
                      <p className="text-xs font-mono text-emerald-400 mt-1">{currentAthlete.emergencyInfo?.emergencyContactPhone || '(91) 98111-2233'}</p>
                    </div>

                    <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                      <p className="font-bold text-white">Central Médica FPLP (Plantão Esportivo)</p>
                      <p className="text-[11px] text-slate-400">Coordenação Médica Paradesportiva</p>
                      <p className="text-xs font-mono text-blue-400 mt-1">(91) 3222-1234 / (91) 98123-4567</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FINANCEIRO & BOLSA ATLETA */}
          {activeSubTab === 'financeiro' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="text-amber-400" size={20} />
                    <h3 className="font-oswald font-bold text-lg uppercase text-white">
                      Financeiro, Anuidades & Programa Bolsa Atleta
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Gestão da anuidade com isenção de 50% e emissão de declarações oficiais para a SEEL.
                  </p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 uppercase">
                  ● Quitado 2026
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Anuidade Card */}
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase">Anuidade Paratleta 2026</span>
                    <span className="text-[10px] px-2 py-0.5 bg-blue-500/20 text-blue-300 font-bold rounded">50% Isenção</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-oswald font-bold text-emerald-400">R$ 180,00</span>
                    <span className="text-xs text-slate-500 line-through">R$ 360,00 (Convencional)</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Benefício concedido conforme Estatuto da FPLP e Política Estadual de Inclusão Paradesportiva.
                  </p>
                  <button
                    onClick={() => onShowToast('success', 'Certidão Emitida', 'Certidão de Quitação Financeira 2026 emitida com sucesso.')}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download size={14} />
                    <span>Emitir Certidão de Quitação (PDF)</span>
                  </button>
                </div>

                {/* Bolsa Atleta SEEL Card */}
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase">Declaração Bolsa Atleta (SEEL)</span>
                    <span className="text-[10px] px-2 py-0.5 bg-purple-500/20 text-purple-300 font-bold rounded">Governo do Pará</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Atestado de filiação e rendimento esportivo estadual para solicitação do benefício governamental.
                  </p>
                  <div className="text-[11px] text-slate-400 space-y-1">
                    <p>• Ranking Estadual: <strong className="text-white">1º Lugar (Parajudô)</strong></p>
                    <p>• Etapas oficiais disputadas em 2025: <strong className="text-white">4 competições</strong></p>
                  </div>
                  <button
                    onClick={() => onShowToast('success', 'Declaração Gerada', 'Declaração para a SEEL gerada com número de protocolo FPLP/2026-SEEL-091.')}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileCheck size={14} />
                    <span>Gerar Declaração SEEL (Ofício)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PERFIL ACADÊMICO & PROFISSIONAL */}
          {activeSubTab === 'profissional' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="text-blue-400" size={20} />
                  <h3 className="font-oswald font-bold text-lg uppercase text-white">
                    Perfil Acadêmico, Profissional & Projetos Sociais
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Conforme cadastrado no Perfil Profissional do Paratleta (para captação de patrocínio e registros técnicos).
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">Formação Acadêmica</span>
                  <p className="text-sm font-bold text-white">{currentAthlete.academicDegree || 'Bacharelado em Educação Física - UEPA'}</p>
                  <p className="text-slate-400">Pós-Graduação em Fisiologia do Exercício e Paradesporto de Alto Rendimento.</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">Trajetória & Cargos</span>
                  <p className="text-sm font-bold text-white">{currentAthlete.profession || 'Atleta Profissional & Instrutor Técnico'}</p>
                  <p className="text-slate-400">Instituição: {currentAthlete.organization || 'Centro de Treinamento Paradesportivo Belém'}</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Projetos Sociais & Inclusão</span>
                  <p className="text-slate-300 font-medium">
                    {currentAthlete.socialProjects || 'Coordenador do Projeto "Judô Para Todos", levando iniciação esportiva para crianças com deficiência visual na região metropolitana de Belém.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: COMUNICADOS & DISPARO DE AVISOS */}
          {activeSubTab === 'comunicados' && (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Send className="text-blue-400" size={20} />
                  <h3 className="font-oswald font-bold text-lg uppercase text-white">
                    Enviar Notificação / Despacho Oficial
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  A mensagem aparecerá instantaneamente no topo do painel do paratleta selecionado.
                </p>
              </div>

              <form onSubmit={handleSendNotice} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    Tipo do Comunicado
                  </label>
                  <select
                    value={noticeType}
                    onChange={(e) => setNoticeType(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option value="Banca Médica">Convocação para Banca Médica / Classificação</option>
                    <option value="Competição">Abertura de Inscrições Paradesporto 2026</option>
                    <option value="Bolsa Atleta">Atualização de Documento Bolsa Atleta SEEL</option>
                    <option value="Financeiro">Comprovante de Filiação Confirmado</option>
                    <option value="Geral">Aviso Geral da Secretaria FPLP</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    Mensagem Oficial
                  </label>
                  <textarea
                    rows={4}
                    value={noticeMessage}
                    onChange={(e) => setNoticeMessage(e.target.value)}
                    placeholder="Digite o comunicado oficial para o paratleta..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all shadow-md"
                >
                  <Send size={15} />
                  <span>Despachar Notificação ao Paratleta</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* MODAL: Anexar Laudo Homologado */}
      {docModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="font-oswald font-bold text-lg uppercase text-white">Anexar Laudo Homologado</h3>
            <form onSubmit={handleAddMedicalDoc} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Título do Documento</label>
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Ex: Laudo Neurológico para Parakarate K30"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Categoria</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Laudo Oftalmológico">Laudo Oftalmológico (Parajudô PJ1/PJ2)</option>
                  <option value="Laudo Neurológico">Laudo Neurológico (Parakarate K30)</option>
                  <option value="Atestado de Aptidão Física">Atestado de Aptidão Física de Alto Rendimento</option>
                  <option value="Termo de Responsabilidade Médica">Termo de Responsabilidade Médica</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Médico Responsável & CRM</label>
                <input
                  type="text"
                  value={docDoctor}
                  onChange={(e) => setDocDoctor(e.target.value)}
                  placeholder="Ex: Dra. Camila Vasconcelos (CRM 8923-PA)"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setDocModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-bold rounded-xl"
                >
                  Homologar & Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
