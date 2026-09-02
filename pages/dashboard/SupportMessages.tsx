import React, { useState } from 'react';
import { 
  MessageSquare, 
  Bell, 
  Send, 
  CheckCheck, 
  ShieldAlert, 
  Users, 
  Building2, 
  Stethoscope, 
  Scale, 
  Sparkles,
  Bot
} from 'lucide-react';
import { AthleteData, MOCK_SUPPORT_MESSAGES } from '../../data/mockAthleteData';
import { SupportChatMessage } from '../../types';

interface SupportMessagesProps {
  athlete: AthleteData;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  highContrast: boolean;
}

export const SupportMessages: React.FC<SupportMessagesProps> = ({
  athlete,
  onShowToast,
  highContrast
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'notificacoes'>('chat');
  const [messages, setMessages] = useState<SupportChatMessage[]>(MOCK_SUPPORT_MESSAGES);
  const [selectedDept, setSelectedDept] = useState<SupportChatMessage['department']>('Depto. Médico e Classificação');
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const userMsg: SupportChatMessage = {
      id: `msg-${Date.now()}`,
      sender: athlete.name,
      senderRole: `Paratleta Filiado #${athlete.federationCode.split('-').pop()}`,
      avatar: athlete.photoUrl,
      text: messageText,
      timestamp: 'Agora mesmo',
      isAthlete: true,
      department: selectedDept
    };

    setMessages(prev => [...prev, userMsg]);
    setMessageText('');

    // Simulate auto response from federation technical desk
    setTimeout(() => {
      const responseMsg: SupportChatMessage = {
        id: `msg-resp-${Date.now()}`,
        sender: selectedDept === 'Depto. Médico e Classificação' 
          ? 'Dra. Camila Vasconcelos (FPLP)'
          : selectedDept === 'Secretaria Geral'
            ? 'Secretaria Geral FPLP'
            : 'Comissão de Arbitragem FPLP',
        senderRole: 'Atendimento Oficial',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        text: `Recebemos sua solicitação para o setor "${selectedDept}". Seu protocolo é #FPLP-${Math.floor(100000 + Math.random() * 900000)}. Um de nossos coordenadores entrará em contato em breve.`,
        timestamp: 'Agora mesmo',
        isAthlete: false,
        department: selectedDept
      };
      setMessages(prev => [...prev, responseMsg]);
      onShowToast('Nova Mensagem da FPLP', 'O departamento técnico respondeu ao seu chamado.', 'info');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Subtab Selectors */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-black/40 border border-white/10">
        <button
          onClick={() => setActiveSubTab('chat')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeSubTab === 'chat'
              ? 'bg-fplp-red text-white shadow-lg shadow-red-950/50'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <MessageSquare size={16} />
          <span>Chat com a Equipe Técnica</span>
        </button>

        <button
          onClick={() => setActiveSubTab('notificacoes')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeSubTab === 'notificacoes'
              ? 'bg-fplp-red text-white shadow-lg shadow-red-950/50'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Bell size={16} />
          <span>Central de Notificações ({athlete.notifications.filter(n => !n.read).length} Novas)</span>
        </button>
      </div>

      {/* SUB-TAB 1: CHAT COM A DIRETORIA TÉCNICA */}
      {activeSubTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Department Selectors (4 cols) */}
          <div className={`lg:col-span-4 p-5 rounded-3xl border space-y-3 ${
            highContrast ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-[#0B1020] border-white/15 text-white shadow-xl'
          }`}>
            <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3">
              Selecione o Departamento Técnico
            </h4>

            <button
              onClick={() => setSelectedDept('Depto. Médico e Classificação')}
              className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                selectedDept === 'Depto. Médico e Classificação'
                  ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                <Stethoscope size={18} />
              </div>
              <div>
                <strong className="text-xs block text-white">Médico &amp; Classificação</strong>
                <span className="text-[10px] text-gray-400">Laudos, CPB e elegibilidade</span>
              </div>
            </button>

            <button
              onClick={() => setSelectedDept('Secretaria Geral')}
              className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                selectedDept === 'Secretaria Geral'
                  ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                <Building2 size={18} />
              </div>
              <div>
                <strong className="text-xs block text-white">Secretaria Geral</strong>
                <span className="text-[10px] text-gray-400">Filiações, anuidades e declarações</span>
              </div>
            </button>

            <button
              onClick={() => setSelectedDept('Arbitragem e Rankings')}
              className={`w-full p-3.5 rounded-2xl border text-left transition-all flex items-start space-x-3 ${
                selectedDept === 'Arbitragem e Rankings'
                  ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Scale size={18} />
              </div>
              <div>
                <strong className="text-xs block text-white">Arbitragem &amp; Rankings</strong>
                <span className="text-[10px] text-gray-400">Pontuações e súmulas</span>
              </div>
            </button>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 text-[11px] text-gray-400 mt-4">
              <span>🕒 Atendimento Técnico: Segunda a Sexta, das 08h às 18h (Horário de Belém).</span>
            </div>
          </div>

          {/* Chat Window (8 cols) */}
          <div className={`lg:col-span-8 rounded-3xl border flex flex-col h-[520px] overflow-hidden ${
            highContrast ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-[#0B1020] border-white/15 text-white shadow-xl'
          }`}>
            {/* Chat Top Header */}
            <div className="p-4 border-b border-white/10 bg-black/40 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <div>
                  <h4 className="text-xs font-black uppercase text-white tracking-wider">{selectedDept}</h4>
                  <span className="text-[10px] text-gray-400">Canal Oficial Criptografado FPLP</span>
                </div>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex items-start gap-3 max-w-lg ${
                    msg.isAthlete ? 'ml-auto flex-row-reverse' : ''
                  }`}
                >
                  <img 
                    src={msg.avatar} 
                    alt={msg.sender} 
                    className="w-8 h-8 rounded-full object-cover border border-white/20 shrink-0 mt-1"
                  />
                  <div className={`p-4 rounded-2xl text-xs space-y-1 ${
                    msg.isAthlete 
                      ? 'bg-fplp-red text-white rounded-tr-none shadow-lg shadow-red-950/40' 
                      : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/10'
                  }`}>
                    <div className="flex items-center justify-between gap-4 text-[10px] opacity-75">
                      <strong className="font-bold">{msg.sender}</strong>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p className="leading-relaxed text-xs">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-black/60 flex items-center gap-2">
              <input 
                type="text"
                placeholder={`Escreva uma mensagem para ${selectedDept}...`}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-fplp-red"
              />
              <button
                type="submit"
                className="p-3 rounded-xl bg-fplp-red hover:bg-red-700 text-white transition-all shadow-md active:scale-95 shrink-0"
                title="Enviar Mensagem"
              >
                <Send size={16} />
              </button>
            </form>
          </div>

        </div>
      )}

      {/* SUB-TAB 2: CENTRAL DE NOTIFICAÇÕES */}
      {activeSubTab === 'notificacoes' && (
        <div className={`p-6 sm:p-8 rounded-3xl border ${
          highContrast ? 'bg-neutral-950 border-yellow-400 text-yellow-300' : 'bg-[#0B1020] border-white/15 text-white shadow-xl'
        }`}>
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
            <h3 className="text-base font-oswald font-black uppercase text-white tracking-wide">
              Notificações &amp; Alertas Oficiais
            </h3>
            <span className="text-xs text-gray-400 font-sans">Histórico recente</span>
          </div>

          <div className="space-y-3">
            {athlete.notifications.map((notif) => (
              <div 
                key={notif.id}
                className={`p-4 rounded-2xl border transition-all flex items-start space-x-3.5 ${
                  !notif.read
                    ? 'bg-blue-950/40 border-blue-500/40 text-white'
                    : 'bg-white/5 border-white/5 text-gray-300'
                }`}
              >
                <div className={`p-2 rounded-xl mt-0.5 ${
                  notif.type === 'ranking' ? 'bg-amber-500/20 text-amber-400' :
                  notif.type === 'event' ? 'bg-blue-500/20 text-blue-400' :
                  notif.type === 'document' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-400'
                }`}>
                  <Bell size={18} />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white">{notif.title}</h4>
                    <span className="text-[10px] text-gray-400">{notif.timestamp}</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
