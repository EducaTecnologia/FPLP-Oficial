import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Trophy, 
  Flame, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ChevronRight, 
  Eye, 
  Printer, 
  Share2,
  FileCheck2,
  AlertCircle
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { AthleteEvent } from '../../types';

interface EventsCompetitionsProps {
  athlete: AthleteData;
  onRegisterEvent: (eventId: string) => void;
  onOpenEventDetails: (event: AthleteEvent) => void;
  onOpenShareModal: (title: string, url: string, desc?: string) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EventsCompetitions: React.FC<EventsCompetitionsProps> = ({
  athlete,
  onRegisterEvent,
  onOpenEventDetails,
  onOpenShareModal,
  onShowToast,
  theme
}) => {
  const [filterModality, setFilterModality] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = athlete.events.filter(e => {
    const matchesModality = filterModality === 'all' || e.modality.toLowerCase().includes(filterModality.toLowerCase());
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || e.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesModality && matchesSearch;
  });

  const handlePrintVoucher = (event: AthleteEvent) => {
    onShowToast('Comprovante Pronto para Impressão', `Gerando comprovante de inscrição para ${event.title}...`, 'info');
    window.print();
  };

  const handleShareEvent = (event: AthleteEvent) => {
    onOpenShareModal(
      `Competição FPLP - ${event.title}`,
      `https://fplp.com.br/eventos/${event.id}`,
      `Veja detalhes da competição ${event.title}, pesagem oficial e local do evento em Belém/PA.`
    );
  };

  const inputClass = `w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all ${
    theme === 'contrast'
      ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
      : theme === 'dark'
        ? 'bg-white/5 border border-white/15 text-white focus:border-fplp-red focus:bg-white/10'
        : 'bg-white border border-slate-300 text-slate-900 focus:border-fplp-red focus:ring-1 focus:ring-fplp-red shadow-xs'
  }`;

  return (
    <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
      
      {/* Header & Filter Card */}
      <div className={`p-5 sm:p-7 rounded-3xl border ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}>
        <div className={`flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-5 border-b ${
          theme === 'dark' ? 'border-white/10' : 'border-slate-200'
        }`}>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-fplp-red text-white text-[10px] font-black uppercase tracking-wider">
                Circuito Paraense 2026
              </span>
              <span className="text-xs font-bold text-slate-400">Federação Oficial</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-oswald font-black uppercase tracking-wide mt-1">
              Calendário &amp; Inscrições em Competições
            </h2>
            <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
              Inscrição automática em 1-clique com verificação instantânea de atestado médico e graduação
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <div className="relative min-w-[200px]">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Buscar torneio ou cidade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`${inputClass} pl-9`}
              />
            </div>

            <select
              value={filterModality}
              onChange={(e) => setFilterModality(e.target.value)}
              className={inputClass}
            >
              <option value="all">Todas as Modalidades</option>
              <option value="jiu-jitsu">Para-Jiu-Jitsu</option>
              <option value="karatê">Para-Karatê</option>
              <option value="wrestling">Para-Wrestling</option>
            </select>
          </div>
        </div>

        {/* Live Status summary */}
        <div className="flex flex-wrap items-center gap-4 pt-4 text-xs font-bold">
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={15} /> 1 Inscrição Confirmada
          </span>
          <span className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
            <Clock size={15} /> 2 Inscrições Abertas
          </span>
          <span className="flex items-center gap-1.5 text-slate-400">
            <Trophy size={15} /> 1 Evento Concluído no Histórico
          </span>
        </div>
      </div>

      {/* Events List Grid */}
      <div className="space-y-4">
        {filteredEvents.map((evt) => {
          const isRegistered = evt.status === 'registered';
          const isFinished = evt.status === 'finished';
          const isOpen = evt.status === 'open';

          return (
            <div 
              key={evt.id}
              className={`p-5 sm:p-6 rounded-3xl border transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 ${
                isRegistered
                  ? theme === 'dark' ? 'bg-[#0a152e] border-blue-500/40 shadow-lg' : 'bg-blue-50/70 border-blue-200 shadow-xs'
                  : theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase ${
                    evt.modality.includes('Jiu-Jitsu') 
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20' 
                      : 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                  }`}>
                    {evt.modality}
                  </span>

                  <span className="text-xs font-bold text-slate-400">
                    {evt.category}
                  </span>

                  {isRegistered && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase flex items-center gap-1">
                      <CheckCircle2 size={12} /> Inscrito &amp; Confirmado
                    </span>
                  )}

                  {isFinished && (
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 text-[10px] font-black uppercase">
                      Encerrado • {evt.result}
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-oswald font-black uppercase tracking-wide">
                  {evt.title}
                </h3>

                <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5"><Calendar size={14} className="text-fplp-red" /> {evt.date}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={14} className="text-fplp-red" /> {evt.location}</span>
                  <span className="flex items-center gap-1.5"><Trophy size={14} className="text-amber-500" /> Peso Ranking: +{evt.rankingPointsWeight} pts</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-end lg:self-center">
                {/* View Details / Bracket Modal */}
                <button
                  onClick={() => onOpenEventDetails(evt)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                  }`}
                  title="Ver cronograma e chave de lutas"
                >
                  <Eye size={15} />
                  <span>Chaves &amp; Horários</span>
                </button>

                {/* Share Button */}
                <button
                  onClick={() => handleShareEvent(evt)}
                  className={`p-2.5 rounded-xl transition-colors border ${
                    theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                  }`}
                  title="Compartilhar evento"
                >
                  <Share2 size={15} />
                </button>

                {/* Print button if registered */}
                {isRegistered && (
                  <button
                    onClick={() => handlePrintVoucher(evt)}
                    className={`p-2.5 rounded-xl transition-colors border ${
                      theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                    }`}
                    title="Imprimir comprovante de inscrição"
                  >
                    <Printer size={15} />
                  </button>
                )}

                {/* Registration 1-click CTA */}
                {isOpen && (
                  <button
                    onClick={() => onRegisterEvent(evt.id)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 bg-fplp-red hover:bg-fplp-red-600 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center justify-center space-x-1.5"
                  >
                    <Flame size={15} />
                    <span>Inscrição em 1-Clique</span>
                  </button>
                )}

                {isRegistered && (
                  <button
                    onClick={() => onOpenEventDetails(evt)}
                    className="flex-1 sm:flex-initial px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md flex items-center justify-center space-x-1.5"
                  >
                    <CheckCircle2 size={15} />
                    <span>Ver Comprovante</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
