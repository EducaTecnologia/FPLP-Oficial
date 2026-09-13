import React from 'react';
import { 
  Trophy, 
  Award, 
  Calendar, 
  FileCheck2, 
  QrCode, 
  ArrowUpRight, 
  TrendingUp, 
  ChevronRight, 
  Clock, 
  ShieldCheck, 
  Flame, 
  Zap, 
  BellRing,
  Share2,
  Printer,
  Edit3
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';

interface DashboardOverviewProps {
  athlete: AthleteData;
  onNavigateTab: (tabId: string) => void;
  onOpenCardModal: () => void;
  onOpenEditProfile: () => void;
  onOpenShareModal: (title: string, url: string, desc?: string) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  athlete,
  onNavigateTab,
  onOpenCardModal,
  onOpenEditProfile,
  onOpenShareModal,
  onShowToast,
  theme
}) => {
  const firstName = (athlete.name || 'Atleta').trim().split(/\s+/)[0] || 'Atleta';
  const academicLabel = (athlete.academicDegree || athlete.profession || '').split('(')[0].trim();
  const modalities = athlete.modalities || [];
  const events = athlete.events || [];
  const nextEvent = events.find(e => e.status === 'registered') || events[0];

  const handleRequestDeclaration = () => {
    onShowToast(
      'Declaração de Filiação Emitida!',
      'O documento oficial assinado digitalmente foi homologado e arquivado no seu dispositivo.',
      'success'
    );
  };

  const handleShareOverview = () => {
    onOpenShareModal(
      `Perfil do Paratleta - ${athlete.name}`,
      `https://fplp.com.br/atleta/${athlete.federationCode}`,
      `Conheça a trajetória, histórico de lutas e medalhas de ${athlete.name} na Federação Paraense de Lutas.`
    );
  };

  return (
    <div className="space-y-5 sm:space-y-7 animate-in fade-in duration-300">
      
      {/* Welcome Banner Card */}
      <div className={`relative rounded-3xl overflow-hidden border p-5 sm:p-7 md:p-8 ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-gradient-to-br from-[#0c1836] via-[#091226] to-[#050914] border-white/15 text-white shadow-2xl'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}>
        {/* Decorative Background Glow for Dark Mode */}
        {theme === 'dark' && (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-fplp-red/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
          </>
        )}

        <div className="relative z-10 flex flex-col items-center text-center justify-center space-y-4 sm:space-y-5 max-w-3xl mx-auto">
          {/* Athlete Profile Snippet Centered */}
          <div className="flex flex-col items-center text-center space-y-3.5">
            <div className="relative shrink-0 mx-auto">
              <img 
                src={athlete.photoUrl} 
                alt={athlete.name} 
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-2 border-fplp-red shadow-xl"
              />
              <button
                onClick={onOpenEditProfile}
                className="absolute -bottom-1 -right-1 p-2 rounded-xl bg-fplp-red text-white shadow-lg hover:scale-110 transition-transform"
                title="Editar foto e dados cadastrais"
                aria-label="Editar foto e dados cadastrais"
              >
                <Edit3 size={14} />
              </button>
            </div>

            <div className="space-y-2 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase tracking-wider">
                  Filiado Ativo • 2026
                </span>
                <span className="text-xs font-mono font-bold text-slate-400 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5">
                  Reg: {athlete.federationCode}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider">
                  Paratleta Oficial FPLP
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-black uppercase tracking-wide leading-tight">
                Bem-vindo, {firstName}!
              </h1>
              
              <p className={`text-xs sm:text-sm font-medium max-w-xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
                {[athlete.club, academicLabel].filter(Boolean).join(' • ') || 'Área do Paratleta FPLP'}
              </p>

              {/* Modality Chips Centered */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1.5">
                {modalities.map(m => (
                  <span 
                    key={m.id} 
                    className={`text-[11px] font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 shadow-2xs ${
                      theme === 'dark' 
                        ? 'bg-white/10 text-gray-200 border-white/5' 
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-fplp-red"></span>
                    {m.name} ({m.beltOrGrade})
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Action Buttons Centered */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full max-w-lg mx-auto pt-2">
            <button
              onClick={onOpenCardModal}
              className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <QrCode size={17} />
              <span>Carteira Digital</span>
            </button>

            <button
              onClick={handleRequestDeclaration}
              className={`flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border active:scale-95 ${
                theme === 'dark'
                  ? 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
            >
              <FileCheck2 size={17} className="text-fplp-red" />
              <span>Emitir Declaração</span>
            </button>

            <button
              onClick={handleShareOverview}
              className={`p-2.5 rounded-xl transition-colors border ${
                theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
              }`}
              title="Compartilhar Perfil"
              aria-label="Compartilhar Perfil"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Highlights & Ranking Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        
        {/* Card 1: Para-Jiu-Jitsu Ranking */}
        <div 
          onClick={() => onNavigateTab('perfil')}
          className={`cursor-pointer group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 ${
            theme === 'contrast'
              ? 'bg-black border-yellow-400 text-yellow-300 hover:bg-neutral-900'
              : theme === 'dark'
                ? 'bg-[#0E1528] border-white/10 text-white hover:border-fplp-red/50 hover:shadow-xl hover:shadow-red-950/20'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm hover:border-fplp-red/40 hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-500 border border-amber-500/20">
              <Trophy size={22} />
            </div>
            <span className="flex items-center text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              <TrendingUp size={12} className="mr-1" /> Líder Estadual
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ranking Para-Jiu-Jitsu</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-oswald font-black text-amber-500">1º LUGAR</span>
              <span className="text-xs text-slate-400 font-bold">/ Categoria Leve</span>
            </div>
            <div className="pt-1.5 flex items-center justify-between text-xs">
              <span className={theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}>Pontos Acumulados:</span>
              <strong className="font-mono text-sm font-black text-fplp-red">2.850 pts</strong>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-400 group-hover:text-fplp-red transition-colors">
            <span className="font-bold">Ver histórico do ranking</span>
            <ChevronRight size={16} />
          </div>
        </div>

        {/* Card 2: Para-Karatê Ranking */}
        <div 
          onClick={() => onNavigateTab('perfil')}
          className={`cursor-pointer group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 ${
            theme === 'contrast'
              ? 'bg-black border-yellow-400 text-yellow-300 hover:bg-neutral-900'
              : theme === 'dark'
                ? 'bg-[#0E1528] border-white/10 text-white hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/20'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm hover:border-blue-400 hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Award size={22} />
            </div>
            <span className="flex items-center text-[11px] font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
              Top 3 Pará
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ranking Para-Karatê</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-oswald font-black text-blue-600 dark:text-blue-400">3º LUGAR</span>
              <span className="text-xs text-slate-400 font-bold">/ Kata K30</span>
            </div>
            <div className="pt-1.5 flex items-center justify-between text-xs">
              <span className={theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}>Pontos Acumulados:</span>
              <strong className="font-mono text-sm font-black text-blue-600 dark:text-blue-400">1.920 pts</strong>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-400 group-hover:text-blue-500 transition-colors">
            <span className="font-bold">Ver detalhes da modalidade</span>
            <ChevronRight size={16} />
          </div>
        </div>

        {/* Card 3: Classificação Funcional & Documentos */}
        <div 
          onClick={() => onNavigateTab('medico')}
          className={`cursor-pointer group rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 ${
            theme === 'contrast'
              ? 'bg-black border-yellow-400 text-yellow-300 hover:bg-neutral-900'
              : theme === 'dark'
                ? 'bg-[#0E1528] border-white/10 text-white hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/20'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm hover:border-emerald-400 hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <ShieldCheck size={22} />
            </div>
            <span className="flex items-center text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              Elegibilidade OK
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Classificação Funcional</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-oswald font-black text-emerald-600 dark:text-emerald-400">PJ2 / K30</span>
            </div>
            <div className="pt-1.5 flex items-center justify-between text-xs">
              <span className={theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}>Status Laudos:</span>
              <strong className="text-emerald-600 dark:text-emerald-400 font-bold">100% Aprovados</strong>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs text-slate-400 group-hover:text-emerald-500 transition-colors">
            <span className="font-bold">Acessar Vault Médico &amp; Laudos</span>
            <ChevronRight size={16} />
          </div>
        </div>
      </div>

      {/* Split Section: Next Competition & Quick Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        
        {/* Next Competition Spotlight (7 cols) */}
        <div className={`lg:col-span-7 rounded-3xl p-5 sm:p-7 border flex flex-col justify-between ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fplp-red/10 text-fplp-red text-xs font-black uppercase tracking-wider border border-fplp-red/20">
                <Flame size={14} />
                Próximo Desafio Oficial FPLP
              </span>
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                <Clock size={14} /> Contagem Regressiva: 25 dias
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-oswald font-black uppercase tracking-wide">
              {nextEvent?.title || 'Nenhum evento próximo cadastrado'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs">
              <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Data do Evento</span>
                <strong className="text-sm block">{nextEvent?.date || '—'}</strong>
              </div>
              <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Local</span>
                <strong className="text-sm truncate block">{nextEvent?.location || '—'}</strong>
              </div>
              <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Sua Categoria</span>
                <strong className="text-sm block">{nextEvent?.category || '—'}</strong>
              </div>
              <div className={`p-3 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Pontuação Ranking</span>
                <strong className="text-amber-500 text-sm block">
                  {nextEvent ? `+${nextEvent.rankingPointsWeight} pts (Peso 1000)` : '—'}
                </strong>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className={`w-2.5 h-2.5 rounded-full ${nextEvent ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}></span>
              <span className={`text-xs font-bold uppercase tracking-wider ${nextEvent ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500'}`}>
                {nextEvent?.result || (nextEvent ? 'Inscrição Ativa & Atestado Vinculado' : 'Sem inscrição ativa no momento')}
              </span>
            </div>

            <button
              onClick={() => onNavigateTab('eventos')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center space-x-2 border ${
                theme === 'dark'
                  ? 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              }`}
            >
              <span>Ver Calendário Completo</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Quick Shortcuts & Fast Links (5 cols) */}
        <div className={`lg:col-span-5 rounded-3xl p-5 sm:p-7 border flex flex-col justify-between ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div>
            <h3 className="text-base font-oswald font-black uppercase tracking-wide mb-4 flex items-center justify-between">
              <span>Atalhos Rápidos do Paratleta</span>
              <Zap size={18} className="text-amber-500" />
            </h3>

            <div className="space-y-2.5">
              <button
                onClick={() => onNavigateTab('eventos')}
                className={`w-full p-3.5 rounded-xl border transition-all text-left flex items-center justify-between group ${
                  theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-red-500/10 text-fplp-red">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold group-hover:text-fplp-red transition-colors">Inscrições em Torneios</h4>
                    <p className="text-[11px] text-slate-400">2 eventos com inscrições abertas</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('medico')}
                className={`w-full p-3.5 rounded-xl border transition-all text-left flex items-center justify-between group ${
                  theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
                    <FileCheck2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold group-hover:text-emerald-600 transition-colors">Status de Laudos</h4>
                    <p className="text-[11px] text-slate-400">Todos os 4 laudos válidos</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('financeiro')}
                className={`w-full p-3.5 rounded-xl border transition-all text-left flex items-center justify-between group ${
                  theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold group-hover:text-blue-600 transition-colors">Bolsas &amp; Anuidades</h4>
                    <p className="text-[11px] text-slate-400">Anuidade 2026 Quitada • Bolsa SEEL ativa</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigateTab('mensagens')}
                className={`w-full p-3.5 rounded-xl border transition-all text-left flex items-center justify-between group ${
                  theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 border-white/5 hover:border-white/15'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600">
                    <BellRing size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold group-hover:text-purple-600 transition-colors">Fale com a FPLP</h4>
                    <p className="text-[11px] text-slate-400">Canal direto com a diretoria técnica</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 text-center">
            <span className="text-[11px] text-slate-400">Suporte ao Paratleta: (91) 3222-1234 • ramal 204</span>
          </div>
        </div>
      </div>

    </div>
  );
};
