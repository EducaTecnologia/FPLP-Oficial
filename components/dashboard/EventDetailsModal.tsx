import React from 'react';
import { 
  X, 
  CalendarDays, 
  MapPin, 
  Trophy, 
  Printer, 
  Share2, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Users,
  ShieldCheck,
  QrCode
} from 'lucide-react';
import { CompetitionEvent } from '../../types';

interface EventDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: CompetitionEvent | null;
  onRegister?: (eventId: string, category: string) => void;
  onShare?: (event: CompetitionEvent) => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({
  isOpen,
  onClose,
  event,
  onRegister,
  onShare,
  theme
}) => {
  if (!isOpen || !event) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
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
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
              <Trophy size={22} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-oswald font-black uppercase tracking-wide">
                Detalhes do Campeonato &amp; Inscrição
              </h2>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Circuito Paraense Oficial FPLP 2026
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => window.print()}
              className={`p-2 rounded-xl transition-colors ${
                theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-200 text-slate-700'
              }`}
              title="Imprimir comprovante"
            >
              <Printer size={18} />
            </button>
            {onShare && (
              <button
                onClick={() => onShare(event)}
                className={`p-2 rounded-xl transition-colors ${
                  theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-200 text-slate-700'
                }`}
                title="Compartilhar evento"
              >
                <Share2 size={18} />
              </button>
            )}
            <button
              onClick={onClose}
              className={`p-2 rounded-xl transition-colors ${
                theme === 'dark' ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-900'
              }`}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-full bg-fplp-red/10 text-fplp-red text-[10px] font-black uppercase tracking-wider">
              {event.modality}
            </span>
            <h3 className="text-xl sm:text-2xl font-oswald font-black uppercase text-slate-900 dark:text-white mt-1">
              {event.title}
            </h3>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center space-x-2 text-blue-500 text-xs font-bold mb-1">
                <CalendarDays size={15} />
                <span>Data do Torneio</span>
              </div>
              <strong className="text-sm block">{event.date}</strong>
              <span className="text-[10px] text-slate-400">Início às 08:30h</span>
            </div>

            <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center space-x-2 text-red-500 text-xs font-bold mb-1">
                <MapPin size={15} />
                <span>Local</span>
              </div>
              <strong className="text-xs font-bold block">{event.location}</strong>
              <span className="text-[10px] text-slate-400">Belém / PA</span>
            </div>

            <div className={`p-3.5 rounded-xl border ${theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center space-x-2 text-amber-500 text-xs font-bold mb-1">
                <Trophy size={15} />
                <span>Pontuação Ranking</span>
              </div>
              <strong className="text-sm block text-amber-600 dark:text-amber-400">+{event.rankingPointsWeight} pts (Peso Ouro)</strong>
              <span className="text-[10px] text-slate-400">Federação Estadual</span>
            </div>
          </div>

          {/* Regulation & Schedule Information */}
          <div className={`p-4 rounded-2xl border space-y-3 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
          }`}>
            <h4 className="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">
              Cronograma Oficial da Etapa
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between pb-1.5 border-b border-slate-200 dark:border-white/5">
                <span className="text-slate-500">Prazo de Inscrições:</span>
                <strong className="font-bold text-red-600 dark:text-red-400">{event.registrationDeadline}</strong>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-200 dark:border-white/5">
                <span className="text-slate-500">Pesagem Oficial (com Kimono/Uniforme):</span>
                <strong className="font-bold">Dia anterior das 16h às 20h ou no dia às 07:00h</strong>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-200 dark:border-white/5">
                <span className="text-slate-500">Categoria Inscrita:</span>
                <strong className="font-bold text-blue-600 dark:text-blue-400">{event.category}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Taxa de Inscrição:</span>
                <strong className="font-bold text-emerald-600 dark:text-emerald-400">
                  {event.entryFee === 0 ? 'Gratuito (Paratleta Isento)' : `R$ ${event.entryFee},00`}
                </strong>
              </div>
            </div>
          </div>

          {/* Status Alert */}
          {event.status === 'registered' ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-start space-x-3 text-xs">
              <CheckCircle2 size={20} className="shrink-0 text-emerald-600 mt-0.5" />
              <div>
                <strong className="block font-bold">Inscrição Confirmada!</strong>
                <span>Você está na chave oficial de lutas. Apresente sua Carteira Digital FPLP no balcão de credenciamento.</span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-700 dark:text-blue-300 flex items-start space-x-3 text-xs">
              <ShieldCheck size={20} className="shrink-0 text-blue-600 mt-0.5" />
              <div>
                <strong className="block font-bold">Inscrição Aberta com Isenção FPLP</strong>
                <span>Paratletas homologados contam com isenção automática de taxa conforme convênio SEEL.</span>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className={`p-4 sm:p-5 border-t flex items-center justify-end space-x-2.5 ${
          theme === 'dark' ? 'border-white/10 bg-black/40' : 'border-slate-200 bg-slate-50'
        }`}>
          <button
            onClick={onClose}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
              theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
            }`}
          >
            Fechar
          </button>
          {event.status !== 'registered' && onRegister && (
            <button
              onClick={() => {
                onRegister(event.id, event.category);
                onClose();
              }}
              className="px-5 py-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              Confirmar Inscrição Gratuita
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
