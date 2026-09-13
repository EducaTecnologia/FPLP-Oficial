import React, { useState } from 'react';
import { 
  MessageSquare, 
  Bell, 
  Send, 
  CheckCheck, 
  ShieldAlert, 
  User, 
  Clock, 
  Headphones, 
  Phone, 
  Mail,
  CheckCircle2,
  Trash2,
  Printer
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';

interface MessagesSupportProps {
  athlete: AthleteData;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  theme: 'light' | 'dark' | 'contrast';
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'support';
  text: string;
  time: string;
}

export const MessagesSupport: React.FC<MessagesSupportProps> = ({
  athlete,
  onShowToast,
  theme
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'support',
      text: 'Olá, Gabriel! Bem-vindo ao canal direto de atendimento ao Paratleta FPLP. Como podemos ajudar hoje?',
      time: '09:00'
    },
    {
      id: '2',
      sender: 'user',
      text: 'Bom dia! Gostaria de confirmar se meu laudo médico de 2026 já foi homologado para o Campeonato Paraense.',
      time: '09:05'
    },
    {
      id: '3',
      sender: 'support',
      text: 'Sim, Gabriel! Seu atestado cardiológico e classificação funcional PJ2/K30 estão 100% aprovados pela junta médica da FPLP.',
      time: '09:07'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [notificationsList, setNotificationsList] = useState(athlete.notifications);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'support',
        text: 'Recebemos sua mensagem! Nossa equipe técnica do Paradesporto responderá em breve com o protocolo registrado.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1200);
  };

  const handleClearNotification = (id: string) => {
    setNotificationsList(prev => prev.filter(n => n.id !== id));
    onShowToast('Notificação Removida', 'Item arquivado com sucesso.', 'info');
  };

  const handleMarkAllRead = () => {
    setNotificationsList(prev => prev.map(n => ({ ...n, read: true })));
    onShowToast('Tudo Lido', 'Todas as notificações foram marcadas como lidas.', 'success');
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
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        
        {/* Chat Container (7 cols) */}
        <div className={`lg:col-span-7 rounded-3xl border flex flex-col justify-between overflow-hidden ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          {/* Chat Header */}
          <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
            theme === 'dark' ? 'border-white/10 bg-black/30' : 'border-slate-200 bg-slate-50'
          }`}>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="p-2.5 rounded-xl bg-fplp-blue text-white">
                  <Headphones size={20} />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight">Suporte Técnico FPLP Paradesporto</h3>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block">
                  Atendimento Online • Resposta média: 15 min
                </span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className={`p-2 rounded-lg border ${
                theme === 'dark' ? 'bg-white/10 border-white/10 hover:bg-white/20' : 'bg-white border-slate-200 hover:bg-slate-100'
              }`}
              title="Imprimir protocolo do chamado"
            >
              <Printer size={14} />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="p-4 sm:p-5 space-y-3.5 max-h-[380px] overflow-y-auto min-h-[300px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-fplp-red text-white rounded-tr-xs shadow-md'
                      : theme === 'dark'
                        ? 'bg-white/10 text-gray-200 rounded-tl-xs'
                        : 'bg-slate-100 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  <p>{m.text}</p>
                  <span className={`text-[9px] block text-right mt-1 font-mono ${
                    m.sender === 'user' ? 'text-white/80' : 'text-slate-400'
                  }`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} className={`p-3 sm:p-4 border-t flex items-center gap-2 ${
            theme === 'dark' ? 'border-white/10 bg-black/40' : 'border-slate-200 bg-slate-50'
          }`}>
            <input
              type="text"
              placeholder="Digite sua dúvida sobre inscrições, laudos ou categorias..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white transition-all shadow-md shrink-0 active:scale-95"
              title="Enviar mensagem"
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Notifications & Direct Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Notifications List */}
          <div className={`p-5 sm:p-6 rounded-3xl border space-y-3.5 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className={`flex items-center justify-between pb-3 border-b ${
              theme === 'dark' ? 'border-white/10' : 'border-slate-200'
            }`}>
              <h3 className="text-sm font-oswald font-black uppercase tracking-wide flex items-center gap-2">
                <Bell size={16} className="text-fplp-red" />
                <span>Avisos &amp; Notificações ({notificationsList.length})</span>
              </h3>
              <button
                onClick={handleMarkAllRead}
                className="text-[10px] text-fplp-red hover:underline font-bold uppercase"
              >
                Marcar Lidos
              </button>
            </div>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
              {notificationsList.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-2xl border transition-all flex items-start justify-between gap-2 ${
                    theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-bold leading-snug">{notif.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{notif.description || notif.message}</p>
                    <span className="text-[9px] text-slate-400 mt-1 block font-mono">{notif.timestamp}</span>
                  </div>
                  <button
                    onClick={() => handleClearNotification(notif.id)}
                    className="p-1 rounded text-slate-400 hover:text-red-500 transition-colors"
                    title="Remover notificação"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Direct Channels */}
          <div className={`p-5 sm:p-6 rounded-3xl border space-y-3 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <h3 className="text-sm font-oswald font-black uppercase tracking-wide">
              Canais Oficiais FPLP
            </h3>

            <div className="space-y-2 text-xs">
              <div className={`p-3 rounded-xl border flex items-center space-x-2.5 ${
                theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'
              }`}>
                <Phone size={14} className="text-fplp-red shrink-0" />
                <span>Secretaria Geral: (91) 3222-1234 • Ramal 204</span>
              </div>

              <div className={`p-3 rounded-xl border flex items-center space-x-2.5 ${
                theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'
              }`}>
                <Mail size={14} className="text-blue-500 shrink-0" />
                <span className="truncate">paradesporto@fplp.com.br</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
