import React from 'react';
import { useAdminData } from '../../context/AdminDataContext';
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
    federationInfo 
  } = useAdminData();

  // Metrics calculations
  const totalAthletes = athletes.length;
  const activeAthletes = athletes.filter(a => a.affiliationStatus === 'active').length;
  const pendingAthletes = athletes.filter(a => a.affiliationStatus === 'pending').length;
  
  // Pending medical reports
  const allMedicalDocs = athletes.flatMap(a => a.documents.map(d => ({ ...d, athleteName: a.name, athleteId: a.id })));
  const pendingMedicalDocs = allMedicalDocs.filter(d => d.status === 'pending');

  const unreadMessages = contactMessages.filter(m => m.status === 'unread').length;
  const upcomingCompetitions = competitions.filter(c => c.status === 'upcoming').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner Alert / Status */}
      <div className="bg-gradient-to-r from-[#0D47A1] via-[#1565C0] to-[#0A2463] text-white p-6 md:p-8 rounded-2xl shadow-xl relative overflow-hidden flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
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
            onClick={() => onNavigateTab('atletas')}
            className="flex items-center gap-2 bg-white text-[#0D47A1] font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-gray-100 transition-all shadow-md active:scale-95"
          >
            <Plus size={16} /> Novo Atleta
          </button>
          <button 
            onClick={() => onNavigateTab('noticias')}
            className="flex items-center gap-2 bg-fplp-red text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-red-700 transition-all shadow-md active:scale-95"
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
          onClick={() => onNavigateTab('atletas')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Paratletas & Filiados</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-oswald font-bold text-gray-900">{totalAthletes}</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {activeAthletes} ativos
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t pt-2 border-gray-50">
            <span>{pendingAthletes} com filiação pendente</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-blue-600" />
          </div>
        </div>

        {/* Card 2: Competições */}
        <div 
          onClick={() => onNavigateTab('competicoes')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Calendário 2026</span>
            <div className="w-10 h-10 rounded-xl bg-red-50 text-fplp-red flex items-center justify-center group-hover:scale-110 transition-transform">
              <Trophy size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-oswald font-bold text-gray-900">{competitions.length}</span>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
              {upcomingCompetitions} agendados
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t pt-2 border-gray-50">
            <span>Rankings e Atas sincronizados</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-fplp-red" />
          </div>
        </div>

        {/* Card 3: Laudos Médicos Pendentes */}
        <div 
          onClick={() => onNavigateTab('laudos')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Laudos em Análise</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileCheck2 size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-oswald font-bold text-gray-900">{pendingMedicalDocs.length}</span>
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${pendingMedicalDocs.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-600'}`}>
              {pendingMedicalDocs.length > 0 ? 'Aguardando parecer' : 'Em dia'}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t pt-2 border-gray-50">
            <span>Banca de Classificação Funcional</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-amber-600" />
          </div>
        </div>

        {/* Card 4: Contato & Ouvidoria */}
        <div 
          onClick={() => onNavigateTab('contato')}
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Mensagens & Ouvidoria</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquare size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-oswald font-bold text-gray-900">{contactMessages.length}</span>
            {unreadMessages > 0 ? (
              <span className="text-xs font-bold bg-fplp-red text-white px-2 py-0.5 rounded-full animate-pulse">
                {unreadMessages} não lidas
              </span>
            ) : (
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                Todas atendidas
              </span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-gray-400 border-t pt-2 border-gray-50">
            <span>Fale Conosco e Canal de Ética</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-indigo-700" />
          </div>
        </div>
      </div>

      {/* Two Columns: Recent Operations & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Content Management Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Access to Main Portal Modules */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="text-fplp-blue" size={20} />
                  Módulos de Gestão do Portal FPLP
                </h3>
                <p className="text-xs text-gray-500">Acesso rápido para edição de conteúdo institucional do site público</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <button
                onClick={() => onNavigateTab('federacao')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-fplp-blue flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">A Federação</h4>
                  <p className="text-[11px] text-gray-500">História, Diretoria e Atas</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('modalidades')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-red-100 text-fplp-red flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Swords size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Modalidades</h4>
                  <p className="text-[11px] text-gray-500">{modalities.length} cadastradas</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('competicoes')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Trophy size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Competições</h4>
                  <p className="text-[11px] text-gray-500">Calendário e Rankings</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('noticias')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Newspaper size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Notícias</h4>
                  <p className="text-[11px] text-gray-500">{newsList.length} artigos publicados</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('galeria')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <ImageIcon size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Galeria</h4>
                  <p className="text-[11px] text-gray-500">{galleryItems.length} mídias cadastradas</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateTab('contato')}
                className="p-4 rounded-xl border border-gray-100 hover:border-fplp-blue hover:bg-blue-50/50 transition-all text-left flex flex-col justify-between group"
              >
                <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Contato</h4>
                  <p className="text-[11px] text-gray-500">Sede & Ouvidoria</p>
                </div>
              </button>
            </div>
          </div>

          {/* Pending Medical Reports & Approvals Preview */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
                <FileCheck2 className="text-amber-600" size={20} />
                Fila de Homologação Médica & Paradesporto
              </h3>
              <button 
                onClick={() => onNavigateTab('laudos')}
                className="text-xs font-bold text-fplp-blue hover:underline uppercase tracking-wider flex items-center gap-1"
              >
                Ver Fila Completa <ArrowRight size={14} />
              </button>
            </div>

            {pendingMedicalDocs.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <CheckCircle2 size={36} className="mx-auto text-emerald-500 mb-2 opacity-80" />
                <p className="text-xs font-bold uppercase tracking-wider">Todos os laudos estão homologados!</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {pendingMedicalDocs.slice(0, 3).map((doc, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 truncate">{doc.title}</h4>
                      <p className="text-xs text-gray-500">
                        Atleta: <span className="font-semibold text-gray-700">{doc.athleteName}</span> • Médico: {doc.crmOrDoctor || 'Médico homologado'}
                      </p>
                    </div>
                    <button 
                      onClick={() => onNavigateTab('laudos')}
                      className="shrink-0 bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-200 font-bold px-3 py-1 rounded-lg text-xs"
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
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
                <MessageSquare className="text-indigo-600" size={18} />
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
                <div key={msg.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-900">{msg.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      msg.status === 'unread' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {msg.status === 'unread' ? 'Novo' : msg.status}
                    </span>
                  </div>
                  <p className="font-medium text-gray-700 truncate">{msg.subject}</p>
                  <p className="text-gray-500 line-clamp-2 mt-1">{msg.message}</p>
                  <span className="text-[10px] text-gray-400 mt-2 block">{msg.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick System Information */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl shadow-sm">
            <h4 className="font-oswald font-bold uppercase tracking-wider text-base text-white mb-3 flex items-center gap-2">
              <ShieldCheck className="text-fplp-red" size={18} />
              Segurança & Conectividade
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Plataforma com persistência sincronizada no navegador (LocalStorage Cache). Todas as alterações em Notícias, Modalidades, Competições e Atletas refletem instantaneamente no portal público da FPLP.
            </p>
            <div className="space-y-2 text-xs text-gray-400 border-t border-white/10 pt-3">
              <div className="flex justify-between">
                <span>Versão do Sistema:</span>
                <span className="text-white font-mono font-bold">FPLP Admin v2.6.4</span>
              </div>
              <div className="flex justify-between">
                <span>Sincronização em Nuvem:</span>
                <span className="text-emerald-400 font-bold">Ativa (Tempo Real)</span>
              </div>
              <div className="flex justify-between">
                <span>Federação:</span>
                <span className="text-white font-semibold">Pará (FPLP)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
