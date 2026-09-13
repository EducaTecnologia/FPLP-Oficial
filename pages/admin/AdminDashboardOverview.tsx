import React from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { 
  Users, 
  Trophy, 
  Swords, 
  Newspaper, 
  Image as ImageIcon, 
  MessageSquare, 
  FileCheck2, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Plus
} from 'lucide-react';

interface AdminDashboardOverviewProps {
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboardOverview: React.FC<AdminDashboardOverviewProps> = ({ onNavigateTab }) => {
  const { 
    athletes, 
    modalities, 
    competitions, 
    newsList, 
    galleryItems, 
    contactMessages,
    federationInfo,
    theme 
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  // Metrics calculations
  const totalAthletes = athletes.length;
  const activeAthletes = athletes.filter(a => a.affiliationStatus === 'active').length;
  const pendingAthletes = athletes.filter(a => a.affiliationStatus === 'pending').length;
  
  // Pending medical reports
  const allMedicalDocs = athletes.flatMap(a => (a.documents || []).map(d => ({ ...d, athleteName: a.name, athleteId: a.id })));
  const pendingMedicalDocs = allMedicalDocs.filter(d => d.status === 'pending');

  const unreadMessages = contactMessages.filter(m => m.status === 'unread').length;
  const upcomingCompetitions = competitions.filter(c => c.status === 'upcoming').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner Alert / Status */}
      <div className={`p-6 md:p-8 rounded-2xl shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 ${
        themeConfig.isContrast 
          ? 'bg-black text-yellow-300 border-2 border-yellow-400' 
          : 'bg-gradient-to-r from-[#0D47A1] via-[#1565C0] to-[#0A2463] text-white'
      }`}>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 text-red-200 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Painel Central de Operações • Temporada 2026
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-oswald font-bold uppercase tracking-tight">
            Plataforma Administrativa FPLP
          </h1>
          <p className="text-white/80 text-sm md:text-base mt-2 leading-relaxed">
            Gestão integrada do portal institucional da federação, modalidades esportivas, calendário oficial e base de dados dos paratletas paraenses.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <button 
            onClick={() => onNavigateTab('atleta-perfil-rankings')}
            className="flex items-center gap-2 bg-white text-[#0D47A1] font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-gray-100 transition-all shadow-md active:scale-95"
          >
            <Plus size={16} /> Novo Atleta
          </button>
          <button 
            onClick={() => onNavigateTab('noticias')}
            className="flex items-center gap-2 bg-fplp-red text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-fplp-red-600 transition-all shadow-md active:scale-95"
          >
            <Plus size={16} /> Nova Notícia
          </button>
        </div>

        {/* Decorative background grid pattern */}
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Card 1: Atletas */}
        <div 
          onClick={() => onNavigateTab('atleta-perfil-rankings')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer group ${themeConfig.cardBg} hover:border-blue-400`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${themeConfig.textMuted}`}>Atletas & Paratletas</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
              themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-blue-950 text-blue-400 border border-blue-800' : 'bg-blue-50 text-blue-700'
            }`}>
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{totalAthletes}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'text-emerald-500 bg-emerald-500/10'
            }`}>
              {activeAthletes} ativos
            </span>
          </div>
          <div className={`mt-3 flex items-center justify-between text-xs border-t pt-2 ${themeConfig.border} ${themeConfig.textMuted}`}>
            <span>{pendingAthletes} com filiação pendente</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-blue-500" />
          </div>
        </div>

        {/* Card 2: Competições */}
        <div 
          onClick={() => onNavigateTab('competicoes')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer group ${themeConfig.cardBg} hover:border-red-400`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${themeConfig.textMuted}`}>Calendário 2026</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
              themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-red-50 text-fplp-red'
            }`}>
              <Trophy size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{competitions.length}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              themeConfig.isContrast ? 'bg-black text-red-400 border border-red-400' : 'text-red-500 bg-red-500/10'
            }`}>
              {upcomingCompetitions} agendados
            </span>
          </div>
          <div className={`mt-3 flex items-center justify-between text-xs border-t pt-2 ${themeConfig.border} ${themeConfig.textMuted}`}>
            <span>Rankings e Atas sincronizados</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-fplp-red" />
          </div>
        </div>

        {/* Card 3: Laudos Médicos Pendentes */}
        <div 
          onClick={() => onNavigateTab('atleta-medico-laudos')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer group ${themeConfig.cardBg} hover:border-amber-400`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${themeConfig.textMuted}`}>Laudos & Classificação</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
              themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-amber-950 text-amber-400 border border-amber-800' : 'bg-amber-50 text-amber-600'
            }`}>
              <FileCheck2 size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{pendingMedicalDocs.length}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
              pendingMedicalDocs.length > 0
                ? (themeConfig.isContrast ? 'bg-black text-amber-300 border border-amber-400' : 'bg-amber-500/10 text-amber-400')
                : (themeConfig.isContrast ? 'bg-black text-emerald-300 border border-emerald-400' : 'bg-emerald-500/10 text-emerald-400')
            }`}>
              {pendingMedicalDocs.length > 0 ? 'Aguardando parecer' : 'Em dia'}
            </span>
          </div>
          <div className={`mt-3 flex items-center justify-between text-xs border-t pt-2 ${themeConfig.border} ${themeConfig.textMuted}`}>
            <span>Banca de Classificação Funcional</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-amber-500" />
          </div>
        </div>

        {/* Card 4: Contato & Ouvidoria */}
        <div 
          onClick={() => onNavigateTab('contato')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer group ${themeConfig.cardBg} hover:border-indigo-400`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`text-xs font-bold uppercase tracking-wider ${themeConfig.textMuted}`}>Mensagens & Ouvidoria</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${
              themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-indigo-950 text-indigo-400 border border-indigo-800' : 'bg-indigo-50 text-indigo-700'
            }`}>
              <MessageSquare size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-oswald font-bold ${themeConfig.textPrimary}`}>{contactMessages.length}</span>
            {unreadMessages > 0 ? (
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full animate-pulse ${
                themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-fplp-red text-white'
              }`}>
                {unreadMessages} não lidas
              </span>
            ) : (
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                themeConfig.isContrast ? 'bg-black text-emerald-300 border border-emerald-400' : 'bg-emerald-500/10 text-emerald-400'
              }`}>
                Todas atendidas
              </span>
            )}
          </div>
          <div className={`mt-3 flex items-center justify-between text-xs border-t pt-2 ${themeConfig.border} ${themeConfig.textMuted}`}>
            <span>Fale Conosco e Canal de Ética</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-indigo-500" />
          </div>
        </div>
      </div>

      {/* Two Columns: Recent Operations & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Content Management Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Access to Main Portal Modules */}
          <div className={`p-6 rounded-2xl border ${themeConfig.cardBg}`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className={`text-lg font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
                  <ShieldCheck className="text-fplp-blue" size={20} />
                  Módulos de Gestão do Portal FPLP
                </h3>
                <p className={`text-xs ${themeConfig.textMuted}`}>Acesso rápido para edição de conteúdo institucional do site público</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                onClick={() => onNavigateTab('federacao')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-blue-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-blue-950 text-blue-400' : 'bg-blue-100 text-fplp-blue'
                }`}>
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>A Federação</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>História, Diretoria e Atas</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('modalidades')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-red-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-red-950 text-red-400' : 'bg-red-100 text-fplp-red'
                }`}>
                  <Swords size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>Modalidades</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>{modalities.length} cadastradas</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('competicoes')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-amber-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-amber-950 text-amber-400' : 'bg-amber-100 text-amber-700'
                }`}>
                  <Trophy size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>Competições</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>Calendário e Rankings</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('noticias')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-purple-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-purple-950 text-purple-400' : 'bg-purple-100 text-purple-700'
                }`}>
                  <Newspaper size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>Notícias</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>{newsList.length} artigos publicados</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('galeria')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-emerald-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-emerald-950 text-emerald-400' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  <ImageIcon size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>Galeria</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>{galleryItems.length} mídias</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('contato')}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between group transition-all ${themeConfig.cardSubtleBg} hover:border-indigo-400`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${
                  themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-indigo-950 text-indigo-400' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h4 className={`font-bold text-sm ${themeConfig.textPrimary}`}>Contato</h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>Sede & Ouvidoria</p>
                </div>
              </button>
            </div>
          </div>

          {/* Pending Medical Reports & Approvals Preview */}
          <div className={`p-6 rounded-2xl border ${themeConfig.cardBg}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
                <FileCheck2 className="text-amber-500" size={20} />
                Fila de Homologação Médica & Paradesporto
              </h3>
              <button 
                onClick={() => onNavigateTab('atleta-medico-laudos')}
                className="text-xs font-bold text-fplp-blue hover:underline uppercase tracking-wider flex items-center gap-1"
              >
                Ver Fila Completa <ArrowRight size={14} />
              </button>
            </div>

            {pendingMedicalDocs.length === 0 ? (
              <div className={`text-center py-8 ${themeConfig.textMuted}`}>
                <CheckCircle2 size={36} className="mx-auto text-emerald-500 mb-2 opacity-80" />
                <p className="text-xs font-bold uppercase tracking-wider">Todos os laudos estão homologados!</p>
              </div>
            ) : (
              <div className="divide-y divide-inherit">
                {pendingMedicalDocs.slice(0, 3).map((doc, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h4 className={`text-sm font-bold truncate ${themeConfig.textPrimary}`}>{doc.title}</h4>
                      <p className={`text-xs ${themeConfig.textMuted}`}>
                        Atleta: <span className={`font-semibold ${themeConfig.textSecondary}`}>{doc.athleteName}</span> • Médico: {doc.crmOrDoctor || 'Médico homologado'}
                      </p>
                    </div>
                    <button 
                      onClick={() => onNavigateTab('atleta-medico-laudos')}
                      className={`shrink-0 font-bold px-3 py-1 rounded-lg text-xs ${themeConfig.btnSecondary}`}
                    >
                      Avaliar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Latest Messages & Quick Parathlete Summary */}
        <div className="space-y-6">
          {/* Latest Messages from Contact Form */}
          <div className={`p-6 rounded-2xl border ${themeConfig.cardBg}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
                <MessageSquare className="text-indigo-400" size={18} />
                Últimos Contatos
              </h3>
              <button 
                onClick={() => onNavigateTab('contato')}
                className="text-xs font-bold text-fplp-blue hover:underline"
              >
                Ver Todas
              </button>
            </div>

            <div className="space-y-3">
              {contactMessages.slice(0, 3).map((msg) => (
                <div key={msg.id} className={`p-3 rounded-xl border text-xs ${themeConfig.cardSubtleBg}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-bold ${themeConfig.textPrimary}`}>{msg.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      msg.status === 'unread' 
                        ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-red-500/20 text-red-400 border border-red-500/30') 
                        : (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-slate-500/20 text-slate-400')
                    }`}>
                      {msg.status === 'unread' ? 'Novo' : msg.status}
                    </span>
                  </div>
                  <p className={`font-medium truncate ${themeConfig.textSecondary}`}>{msg.subject}</p>
                  <p className={`line-clamp-2 mt-1 ${themeConfig.textMuted}`}>{msg.message}</p>
                  <span className={`text-[10px] mt-2 block ${themeConfig.textMuted}`}>{msg.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick System Information */}
          <div className={`p-6 rounded-2xl border shadow-sm ${
            themeConfig.isContrast 
              ? 'bg-black text-yellow-300 border-2 border-yellow-400' 
              : themeConfig.isDark 
              ? 'bg-slate-950 text-slate-100 border-slate-800' 
              : 'bg-gradient-to-br from-gray-900 to-gray-800 text-white'
          }`}>
            <h4 className="font-oswald font-bold uppercase tracking-wider text-base mb-3 flex items-center gap-2">
              <ShieldCheck className="text-fplp-red" size={18} />
              Segurança & Conectividade
            </h4>
            <p className="text-xs leading-relaxed mb-4 opacity-80">
              Plataforma com persistência sincronizada no navegador (LocalStorage Cache). Todas as alterações em Notícias, Modalidades, Competições e Atletas refletem instantaneamente no portal público da FPLP.
            </p>
            <div className="space-y-2 text-xs border-t border-white/10 pt-3 opacity-90">
              <div className="flex justify-between">
                <span>Versão do Sistema:</span>
                <span className="font-mono font-bold">FPLP Admin v2.6.4</span>
              </div>
              <div className="flex justify-between">
                <span>Sincronização em Nuvem:</span>
                <span className="text-emerald-400 font-bold">Ativa (Tempo Real)</span>
              </div>
              <div className="flex justify-between">
                <span>Federação:</span>
                <span className="font-semibold">Pará (FPLP)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
