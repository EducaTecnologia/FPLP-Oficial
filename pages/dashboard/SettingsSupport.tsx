import React, { useState, useRef } from 'react';
import { 
  Settings, 
  Sun, 
  Moon, 
  Zap, 
  Volume2, 
  VolumeX, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  MessageSquare, 
  Bell, 
  CheckCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Headphones, 
  ExternalLink, 
  HelpCircle, 
  FileText, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Printer, 
  Share2,
  Paperclip,
  Image as ImageIcon,
  File,
  X,
  Eye,
  Download,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  Sliders,
  Smartphone,
  Check,
  Lock,
  KeyRound,
  Loader2
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { supabase } from '../../lib/supabase';

interface SettingsSupportProps {
  athlete: AthleteData;
  theme: 'light' | 'dark' | 'contrast';
  setTheme: (t: 'light' | 'dark' | 'contrast') => void;
  fontSizeLevel: number;
  setFontSizeLevel: (val: number | ((prev: number) => number)) => void;
  onOpenVLibras?: () => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

interface ChatAttachment {
  name: string;
  size: string;
  type: 'image' | 'pdf';
  url: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'support';
  text: string;
  time: string;
  attachment?: ChatAttachment;
}

export const SettingsSupport: React.FC<SettingsSupportProps> = ({
  athlete,
  theme,
  setTheme,
  fontSizeLevel,
  setFontSizeLevel,
  onOpenVLibras,
  onShowToast
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'accessibility' | 'account' | 'channels' | 'chat' | 'notifications' | 'faq' | 'terms'>('accessibility');
  const [isReading, setIsReading] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'support',
      text: `Olá, ${(athlete.name || 'Atleta').trim().split(/\s+/)[0] || 'Atleta'}! Bem-vindo ao canal de atendimento oficial da Federação Paraense de Lutas (FPLP). Como podemos ajudar você hoje? Você pode enviar dúvidas, laudos ou comprovantes em anexo (PDF ou imagem).`,
      time: '09:00'
    },
    {
      id: '2',
      sender: 'user',
      text: 'Bom dia! Gostaria de confirmar se meu laudo médico de 2026 já foi homologado para o próximo campeonato.',
      time: '09:05'
    },
    {
      id: '3',
      sender: 'support',
      text: 'Sim! Seu laudo e classificação funcional PJ2/K30 estão 100% deferidos e vigentes no sistema da FPLP.',
      time: '09:07'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedAttachment, setSelectedAttachment] = useState<ChatAttachment | null>(null);
  const [previewImageModal, setPreviewImageModal] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notifications List & Notification Preferences State
  const [notificationsList, setNotificationsList] = useState(athlete.notifications);
  const [notifPreferences, setNotifPreferences] = useState({
    push: true,
    whatsapp: true,
    email: true,
    weighInAlerts: true,
    annuityReminder: true
  });

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState<string | null>('faq-1');

  // WhatsApp link configuration with pre-filled message
  const whatsappNumber = '5591984214433';
  const whatsappMessage = encodeURIComponent(
    `Olá! Sou o(a) paratleta ${athlete.name} (Reg. FPLP: ${athlete.federationCode}) e gostaria de atendimento junto à Federação Paraense de Lutas.`
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // Voice narration handler
  const handleToggleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      onShowToast('Aviso de Voz', 'Seu navegador não possui suporte nativo à síntese de voz.', 'warning');
      return;
    }

    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      onShowToast('Leitura Pausada', 'A leitura por voz foi interrompida.', 'info');
      return;
    }

    window.speechSynthesis.cancel();
    const textToSpeak = `Painel de Configurações e Acessibilidade da Área do Paratleta FPLP. Paratleta: ${athlete.name}. Status de filiação: Ativo 2026. Aqui você pode alterar o tema para claro, escuro ou alto contraste, ajustar o tamanho da fonte, conversar pelo chat com envio de anexos em PDF ou imagem, acessar o WhatsApp oficial da Federação, gerenciar notificações, tirar dúvidas no FAQ e ler os termos de uso e privacidade.`;
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;

    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    utterance.onerror = () => setIsReading(false);

    window.speechSynthesis.speak(utterance);
    onShowToast('Lendo em Voz Alta', 'A síntese de voz está reproduzindo o resumo das configurações.', 'info');
  };

  const handleZoomIn = () => {
    setFontSizeLevel(prev => Math.min(prev + 1, 2));
    onShowToast('Tamanho da Fonte', 'Fonte aumentada com sucesso.', 'info');
  };

  const handleZoomOut = () => {
    setFontSizeLevel(prev => Math.max(prev - 1, -1));
    onShowToast('Tamanho da Fonte', 'Fonte reduzida com sucesso.', 'info');
  };

  const handleResetVisual = () => {
    setFontSizeLevel(0);
    setTheme('light');
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsReading(false);
    onShowToast('Padrão Restaurado', 'Configurações visuais retornaram ao Modo Claro padrão.', 'success');
  };

  // Attachment Handler
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      onShowToast('Arquivo Muito Grande', 'O tamanho máximo permitido para envio é de 10MB.', 'warning');
      return;
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isImg = file.type.startsWith('image/');

    if (!isPdf && !isImg) {
      onShowToast('Formato Inválido', 'Por favor, selecione apenas arquivos PDF ou imagens (PNG, JPG, WEBP).', 'warning');
      return;
    }

    const formattedSize = file.size > 1024 * 1024 
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
      : `${Math.round(file.size / 1024)} KB`;

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedAttachment({
        name: file.name,
        size: formattedSize,
        type: isPdf ? 'pdf' : 'image',
        url: reader.result as string
      });
      onShowToast('Arquivo Anexado', `Arquivo "${file.name}" pronto para envio.`, 'info');
    };
    reader.readAsDataURL(file);
    // Reset file input value to allow selecting same file again if removed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveAttachment = () => {
    setSelectedAttachment(null);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedAttachment) return;

    const newMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: inputText.trim() || (selectedAttachment ? `[Arquivo Anexo: ${selectedAttachment.name}]` : ''),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: selectedAttachment || undefined
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setSelectedAttachment(null);

    // Simulated Intelligent Assistant Response
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'support',
        text: 'Protocolo de atendimento FPLP-#2026 registrado com sucesso. Sua mensagem e anexos foram recebidos pela equipe técnica de Paradesporto e responderemos em até 15 minutos.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyMsg]);
    }, 1200);
  };

  const handleClearNotification = (id: string) => {
    setNotificationsList(prev => prev.filter(n => n.id !== id));
    onShowToast('Notificação Removida', 'Item arquivado.', 'info');
  };

  const handleMarkAllRead = () => {
    setNotificationsList(prev => prev.map(n => ({ ...n, read: true })));
    onShowToast('Tudo Lido', 'Todas as notificações foram marcadas como lidas.', 'success');
  };

  const toggleNotifPref = (key: keyof typeof notifPreferences) => {
    setNotifPreferences(prev => {
      const next = { ...prev, [key]: !prev[key] };
      onShowToast('Preferência Salva', `Aviso ${next[key] ? 'ativado' : 'desativado'}.`, 'success');
      return next;
    });
  };

  const toggleFaq = (id: string) => {
    setExpandedFaq(prev => prev === id ? null : id);
  };

  const FAQS = [
    {
      id: 'faq-1',
      question: 'Como funciona a renovação anual da filiação de paratleta?',
      answer: 'A anuidade de paratleta na FPLP é válida pelo ano corrente (1º de janeiro a 31 de dezembro). A renovação pode ser feita diretamente na aba Financeiro via PIX com baixa automática e emissão imediata da Carteirinha Digital 2026 com QR Code autenticado.'
    },
    {
      id: 'faq-2',
      question: 'Qual a validade do laudo médico e da Classificação Funcional (PJ2 / K30)?',
      answer: 'O atestado cardiológico e dermatológico possui validade legal de 12 meses. Já a Classificação Funcional Paradesportiva homologada pela junta médica é permanente para deficiências estáveis e deve ser reavaliada apenas em caso de mudanças clínicas ou transição de classe internacional.'
    },
    {
      id: 'faq-3',
      question: 'Como emitir a Declaração de Filiação e Histórico para o Bolsa Atleta?',
      answer: 'Você pode emitir a declaração oficial com selo digital e hash de autenticidade instantaneamente no botão "Emitir Declaração" na tela inicial ou na aba Financeiro & Bolsas. O documento é aceito pela SEEL/PA e pelo Ministério do Esporte.'
    },
    {
      id: 'faq-4',
      question: 'Como realizar a inscrição em campeonatos e como funciona a pesagem?',
      answer: 'Acesse a aba "Lutas", selecione o campeonato desejado e clique em "Inscrever-se com 1 Clique". A pesagem oficial para paratletas ocorre no dia anterior ou na manhã do evento, com tolerância e adaptação conforme a classe funcional.'
    },
    {
      id: 'faq-5',
      question: 'Onde validar a autenticidade da Carteirinha Digital da FPLP?',
      answer: 'Qualquer árbitro, mesário, organizador ou autoridade pode escanear o QR Code impresso ou na tela do celular para ser redirecionado à página de validação pública da FPLP, que confirma a foto, classe e status ativo do paratleta.'
    }
  ];

  const SETTINGS_SECTIONS = [
    {
      id: 'accessibility' as const,
      label: 'Acessibilidade & WCAG',
      shortDesc: 'Tema, Voz e Fontes',
      icon: Zap,
      badge: 'WCAG 2.1'
    },
    {
      id: 'account' as const,
      label: 'Conta & Senha',
      shortDesc: 'Segurança do login',
      icon: Lock,
      badge: 'Auth'
    },
    {
      id: 'chat' as const,
      label: 'Chat & Anexos',
      shortDesc: 'PDFs e Imagens',
      icon: MessageSquare,
      isOnline: true
    },
    {
      id: 'channels' as const,
      label: 'WhatsApp & Contatos',
      shortDesc: 'Canais Oficiais FPLP',
      icon: Phone,
      badge: 'Oficial'
    },
    {
      id: 'notifications' as const,
      label: 'Notificações',
      shortDesc: 'Avisos e Pesagens',
      icon: Bell,
      unreadCount: notificationsList.filter(n => !n.read).length
    },
    {
      id: 'faq' as const,
      label: 'FAQ & Dúvidas',
      shortDesc: 'Perguntas Frequentes',
      icon: HelpCircle
    },
    {
      id: 'terms' as const,
      label: 'Termos & LGPD',
      shortDesc: 'Regulamentos Oficiais',
      icon: FileText
    }
  ];

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      onShowToast('Senha fraca', 'Use no mínimo 8 caracteres.', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      onShowToast('Senhas diferentes', 'A confirmação não confere com a nova senha.', 'warning');
      return;
    }
    setIsChangingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setNewPassword('');
      setConfirmPassword('');
      onShowToast('Senha atualizada', 'Sua senha de acesso foi alterada com sucesso.', 'success');
    } catch (err: any) {
      onShowToast('Erro', err?.message || 'Não foi possível alterar a senha.', 'warning');
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-7 animate-in fade-in duration-300">
      
      {/* Top Header Card */}
      <div className={`p-4 sm:p-6 md:p-7 rounded-3xl border ${
        theme === 'contrast'
          ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-gradient-to-br from-[#0B1020] to-[#060913] border-white/15 text-white shadow-xl'
            : 'bg-white border-slate-200 text-slate-900 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 sm:gap-4 pb-4 sm:pb-5 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center space-x-3 sm:space-x-3.5">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-fplp-red text-white shadow-md shadow-red-950/20 shrink-0">
              <Settings size={22} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-oswald font-black uppercase tracking-wide leading-tight">
                Configurações &amp; Suporte
              </h1>
              <p className={`text-xs sm:text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
                Acessibilidade, mensagens com anexos, canais e documentação.
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto flex items-center justify-end">
            <button
              onClick={handleToggleSpeak}
              className={`w-full sm:w-auto flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs ${
                isReading 
                  ? 'bg-emerald-600 text-white animate-pulse' 
                  : theme === 'contrast'
                    ? 'bg-yellow-400 text-black font-black'
                    : theme === 'dark'
                      ? 'bg-white/10 hover:bg-white/20 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title="Ouvir resumo em áudio"
            >
              {isReading ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isReading ? 'Pausar Áudio' : 'Ouvir Página'}</span>
            </button>
          </div>
        </div>

        {/* Section Options Cards Grid (Replaced horizontal scrollbar with responsive button cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 pt-4 sm:pt-5">
          {SETTINGS_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const isActive = activeSubTab === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSubTab(sec.id)}
                className={`p-3 sm:p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between relative group ${
                  isActive
                    ? theme === 'contrast'
                      ? 'border-yellow-400 bg-yellow-400 text-black font-black ring-2 ring-yellow-400/40 shadow-md'
                      : theme === 'dark'
                        ? 'border-fplp-red bg-white/15 text-white ring-2 ring-red-500/30 shadow-lg'
                        : 'border-fplp-red bg-red-50/80 text-fplp-red ring-2 ring-red-500/20 shadow-md'
                    : theme === 'contrast'
                      ? 'border-yellow-400/30 bg-black/60 text-yellow-300/80 hover:border-yellow-400 hover:text-yellow-300'
                      : theme === 'dark'
                        ? 'border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-white/20 hover:text-white'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100/90 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div className={`p-2 rounded-xl transition-colors ${
                    isActive
                      ? theme === 'contrast'
                        ? 'bg-black text-yellow-400'
                        : 'bg-fplp-red text-white'
                      : theme === 'contrast'
                        ? 'bg-yellow-400/10 text-yellow-400'
                        : theme === 'dark'
                          ? 'bg-white/10 text-gray-300 group-hover:text-white'
                          : 'bg-white text-slate-600 shadow-2xs group-hover:text-slate-900'
                  }`}>
                    <Icon size={18} />
                  </div>

                  {sec.isOnline && (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Chat
                    </span>
                  )}

                  {sec.unreadCount !== undefined && sec.unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-fplp-red text-white text-[10px] font-mono font-black">
                      {sec.unreadCount}
                    </span>
                  )}

                  {sec.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive
                        ? theme === 'contrast'
                          ? 'bg-black text-yellow-300'
                          : 'bg-fplp-red/20 text-fplp-red dark:text-white'
                        : 'bg-slate-200/60 dark:bg-white/10 text-slate-500 dark:text-slate-400'
                    }`}>
                      {sec.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={`text-xs font-bold leading-tight block ${
                    isActive && theme !== 'contrast' ? (theme === 'dark' ? 'text-white' : 'text-fplp-red') : ''
                  }`}>
                    {sec.label}
                  </h3>
                  <p className={`text-[10px] sm:text-[11px] mt-0.5 line-clamp-1 ${
                    isActive 
                      ? theme === 'contrast' ? 'text-black/80 font-medium' : theme === 'dark' ? 'text-gray-300' : 'text-red-700/80'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}>
                    {sec.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: ACESSIBILIDADE E WCAG 2.1 */}
      {activeSubTab === 'accessibility' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 animate-in fade-in">
          
          {/* Card: Tema e Visual */}
          <div className={`p-5 sm:p-6 rounded-3xl border ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                <Sun size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold">Esquema de Cores &amp; Contraste</h3>
                <p className="text-xs text-slate-400">Em conformidade com critérios de contraste WCAG 2.1 AA/AAA.</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-5">
              <button
                onClick={() => {
                  setTheme('light');
                  onShowToast('Tema Claro', 'Tema alterado para Modo Claro.', 'info');
                }}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  theme === 'light'
                    ? 'border-fplp-red bg-red-50 text-fplp-red font-bold ring-2 ring-red-500/20'
                    : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <Sun size={20} className="mx-auto mb-1 text-amber-500" />
                <span className="text-xs block">Claro</span>
              </button>

              <button
                onClick={() => {
                  setTheme('dark');
                  onShowToast('Tema Escuro', 'Tema alterado para Modo Escuro.', 'info');
                }}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  theme === 'dark'
                    ? 'border-fplp-red bg-white/10 text-white font-bold ring-2 ring-red-500/20'
                    : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <Moon size={20} className="mx-auto mb-1 text-blue-400" />
                <span className="text-xs block">Escuro</span>
              </button>

              <button
                onClick={() => {
                  setTheme('contrast');
                  onShowToast('Alto Contraste', 'Modo Alto Contraste ativado (Preto e Amarelo).', 'info');
                }}
                className={`p-3 rounded-2xl border text-center transition-all ${
                  theme === 'contrast'
                    ? 'border-yellow-400 bg-yellow-400 text-black font-black ring-2 ring-yellow-400/40'
                    : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <Zap size={20} className="mx-auto mb-1 text-yellow-400" />
                <span className="text-xs block">Alto Contraste</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/10">
              <span className="text-xs text-slate-400">Restaurar definições de fábrica</span>
              <button
                onClick={handleResetVisual}
                className="text-xs font-bold text-fplp-red hover:underline flex items-center space-x-1"
              >
                <RotateCcw size={13} />
                <span>Resetar Tema</span>
              </button>
            </div>
          </div>

          {/* Card: Tipografia e Zoom */}
          <div className={`p-5 sm:p-6 rounded-3xl border ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                <ZoomIn size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold">Escala Tipográfica &amp; Legibilidade</h3>
                <p className="text-xs text-slate-400">Ampliação adaptativa de textos e cards informativos.</p>
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-4">
              <span className="text-xs font-bold">Tamanho Atual da Fonte:</span>
              <span className="px-3 py-1 rounded-lg bg-fplp-red text-white text-xs font-mono font-black">
                {fontSizeLevel === 0 ? 'Padrão (100%)' : fontSizeLevel === 1 ? 'Ampliado (+10%)' : fontSizeLevel === 2 ? 'Máximo (+20%)' : 'Reduzido (-10%)'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleZoomIn}
                disabled={fontSizeLevel >= 2}
                className="py-3 rounded-2xl bg-fplp-red hover:bg-fplp-red-600 disabled:opacity-40 text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95"
              >
                <ZoomIn size={16} />
                <span>Aumentar Fonte (A+)</span>
              </button>

              <button
                onClick={handleZoomOut}
                disabled={fontSizeLevel <= -1}
                className="py-3 rounded-2xl border border-slate-300 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-40 text-xs font-bold flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <ZoomOut size={16} />
                <span>Reduzir Fonte (A-)</span>
              </button>
            </div>
          </div>

          {/* Card: Leitor de Voz */}
          <div className={`p-5 sm:p-6 rounded-3xl border md:col-span-2 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
                    <Volume2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold">Narração de Texto por Voz (TTS)</h3>
                    <p className="text-xs text-slate-400">Síntese vocal assistiva para baixa visão e atletas cegos.</p>
                  </div>
                </div>
                <p className={`text-xs leading-relaxed max-w-2xl ${theme === 'dark' ? 'text-gray-300' : 'text-slate-600'}`}>
                  Desenvolvido para atletas com deficiência visual ou que preferem assimilar os avisos e laudos por comando de áudio em tempo real.
                </p>
              </div>

              <div className="sm:shrink-0 sm:min-w-[240px]">
                <button
                  onClick={handleToggleSpeak}
                  className={`w-full py-3.5 px-5 rounded-2xl flex items-center justify-center space-x-2 text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95 ${
                    isReading
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white animate-pulse'
                      : 'bg-purple-600 hover:bg-purple-500 text-white'
                  }`}
                >
                  {isReading ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  <span>{isReading ? 'Pausar Reprodução de Voz' : 'Iniciar Leitura em Voz Alta'}</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB: CONTA & SENHA */}
      {activeSubTab === 'account' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 animate-in fade-in">
          <div className={`p-5 sm:p-6 rounded-3xl border ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2.5 rounded-xl bg-fplp-red/10 text-fplp-red">
                <KeyRound size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold">Alterar senha de acesso</h3>
                <p className="text-xs text-slate-400">Atualize a senha da conta vinculada ao e-mail do atleta.</p>
              </div>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-3.5">
              <div>
                <label className="text-[10px] font-black uppercase tracking-wider block mb-1.5 text-slate-500">Nova senha</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={8}
                  required
                  autoComplete="new-password"
                  className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none border ${
                    theme === 'contrast'
                      ? 'bg-black border-yellow-400 text-yellow-300'
                      : theme === 'dark'
                        ? 'bg-white/5 border-white/15 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                  }`}
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-wider block mb-1.5 text-slate-500">Confirmar nova senha</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                  autoComplete="new-password"
                  className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none border ${
                    theme === 'contrast'
                      ? 'bg-black border-yellow-400 text-yellow-300'
                      : theme === 'dark'
                        ? 'bg-white/5 border-white/15 text-white'
                        : 'bg-white border-slate-300 text-slate-900'
                  }`}
                  placeholder="Repita a nova senha"
                />
              </div>
              <button
                type="submit"
                disabled={isChangingPassword}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 disabled:opacity-60 text-white text-xs font-black uppercase tracking-wider"
              >
                {isChangingPassword ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />}
                {isChangingPassword ? 'Salvando…' : 'Atualizar senha'}
              </button>
            </form>
          </div>

          <div className={`p-5 sm:p-6 rounded-3xl border ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="text-base font-bold">Dados da conta</h3>
                <p className="text-xs text-slate-400">Informações usadas no login e na carteira digital.</p>
              </div>
            </div>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">Nome</dt>
                <dd className="font-semibold">{athlete.name || '—'}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">E-mail</dt>
                <dd className="font-semibold break-all">{athlete.email || '—'}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-wider text-slate-500">Código FPLP</dt>
                <dd className="font-semibold">{athlete.federationCode || '—'}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* TAB 2: CHAT COM ATENDIMENTO E ANEXOS DE PDF E IMAGENS */}
      {activeSubTab === 'chat' && (
        <div className={`rounded-3xl border flex flex-col justify-between overflow-hidden animate-in fade-in shadow-xl ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white'
              : 'bg-white border-slate-200 text-slate-900'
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
                  Atendimento Online • Suporta envio de Laudos PDF e Imagens
                </span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className={`p-2 rounded-lg border ${
                theme === 'dark' ? 'bg-white/10 border-white/10 hover:bg-white/20' : 'bg-white border-slate-200 hover:bg-slate-100'
              }`}
              title="Imprimir histórico de mensagens"
            >
              <Printer size={14} />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="p-4 sm:p-5 space-y-4 max-h-[440px] overflow-y-auto min-h-[320px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-fplp-red text-white rounded-tr-xs shadow-md'
                      : theme === 'dark'
                        ? 'bg-white/10 text-gray-200 rounded-tl-xs border border-white/5'
                        : 'bg-slate-100 text-slate-800 rounded-tl-xs border border-slate-200'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  
                  {/* Render Message Attachment if present */}
                  {m.attachment && (
                    <div className="mt-2.5 pt-2.5 border-t border-white/20 dark:border-white/10">
                      {m.attachment.type === 'image' ? (
                        <div className="space-y-1.5">
                          <img
                            src={m.attachment.url}
                            alt={m.attachment.name}
                            onClick={() => setPreviewImageModal(m.attachment?.url || null)}
                            className="max-h-48 rounded-xl object-cover cursor-pointer hover:opacity-90 border border-white/20 shadow-xs"
                          />
                          <div className="flex items-center justify-between text-[10px] opacity-80">
                            <span className="truncate max-w-[160px]">{m.attachment.name}</span>
                            <span>{m.attachment.size}</span>
                          </div>
                        </div>
                      ) : (
                        <div className={`p-2.5 rounded-xl flex items-center justify-between gap-2.5 ${
                          m.sender === 'user' ? 'bg-black/20 text-white' : 'bg-white dark:bg-white/5 text-slate-800 dark:text-white'
                        }`}>
                          <div className="flex items-center space-x-2 truncate">
                            <File className="text-red-400 shrink-0" size={18} />
                            <div className="truncate">
                              <span className="font-bold block truncate text-[11px]">{m.attachment.name}</span>
                              <span className="text-[9px] opacity-75 font-mono">{m.attachment.size} • Documento PDF</span>
                            </div>
                          </div>
                          <a
                            href={m.attachment.url}
                            download={m.attachment.name}
                            className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white shrink-0"
                            title="Baixar arquivo PDF"
                          >
                            <Download size={14} />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  <span className={`text-[9px] block text-right mt-1.5 font-mono ${
                    m.sender === 'user' ? 'text-white/80' : 'text-slate-400'
                  }`}>
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Attachment Preview Box above Input */}
          {selectedAttachment && (
            <div className={`px-4 py-2.5 border-t flex items-center justify-between ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-red-50/70 border-red-100 text-slate-800'
            }`}>
              <div className="flex items-center space-x-2.5 truncate">
                {selectedAttachment.type === 'image' ? (
                  <ImageIcon size={18} className="text-fplp-red shrink-0" />
                ) : (
                  <File size={18} className="text-red-500 shrink-0" />
                )}
                <div className="truncate">
                  <span className="text-xs font-bold block truncate">{selectedAttachment.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono">{selectedAttachment.size} • Pronto para envio</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemoveAttachment}
                className="p-1 rounded-lg hover:bg-red-500/20 text-fplp-red transition-colors"
                title="Remover anexo"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Hidden File Input for PDF and Images */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,image/png,image/jpeg,image/webp"
            className="hidden"
          />

          {/* Chat Input Footer */}
          <form onSubmit={handleSendMessage} className={`p-4 border-t flex items-center space-x-2.5 ${
            theme === 'dark' ? 'border-white/10 bg-black/40' : 'border-slate-200 bg-slate-50'
          }`}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`p-2.5 rounded-xl border transition-all ${
                selectedAttachment 
                  ? 'bg-fplp-red text-white border-fplp-red' 
                  : theme === 'dark' 
                    ? 'bg-white/5 border-white/15 text-gray-300 hover:text-white hover:bg-white/10' 
                    : 'bg-white border-slate-300 text-slate-600 hover:text-slate-900 shadow-xs'
              }`}
              title="Anexar Laudo PDF ou Imagem"
              aria-label="Anexar arquivo"
            >
              <Paperclip size={18} />
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite sua dúvida sobre filiação, laudos ou competições..."
              className={`flex-1 rounded-xl px-4 py-2.5 text-xs outline-none transition-all ${
                theme === 'contrast'
                  ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
                  : theme === 'dark'
                    ? 'bg-white/5 border border-white/15 text-white focus:border-fplp-red focus:bg-white/10'
                    : 'bg-white border border-slate-300 text-slate-900 focus:border-fplp-red focus:ring-1 focus:ring-fplp-red shadow-xs'
              }`}
            />

            <button
              type="submit"
              disabled={!inputText.trim() && !selectedAttachment}
              className="p-2.5 rounded-xl bg-fplp-red hover:bg-fplp-red-600 disabled:opacity-40 text-white transition-all shadow-md active:scale-95"
              title="Enviar mensagem"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: CANAIS OFICIAIS E WHATSAPP */}
      {activeSubTab === 'channels' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* WhatsApp Direct Highlight Card */}
          <div className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden ${
            theme === 'contrast'
              ? 'bg-black border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-gradient-to-r from-emerald-950/60 to-slate-900 border-emerald-500/30 text-white'
                : 'bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Canal Prioritário Paradesporto
                </span>
                <h2 className="text-2xl sm:text-3xl font-oswald font-black uppercase tracking-wide">
                  WhatsApp Oficial da FPLP
                </h2>
                <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  Fale diretamente com os diretores de arbitragem, secretaria geral e comissão médica de classificação funcional via mensagem instantânea.
                </p>
                <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 pt-1">
                  Atendimento de Segunda a Sexta das 08h às 18h • Sábados de Competição: 24h
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2.5 transition-all shadow-lg shadow-emerald-950/20 hover:scale-105 active:scale-95 shrink-0"
              >
                <Phone size={18} />
                <span>Conversar no WhatsApp Oficial</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Other Contacts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            
            <div className={`p-5 rounded-2xl border ${
              theme === 'contrast' ? 'border-yellow-400 bg-neutral-950' : theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 w-fit mb-3">
                <Mail size={20} />
              </div>
              <h4 className="text-xs font-bold uppercase text-slate-400">E-mail Institucional</h4>
              <strong className="text-sm font-bold block mt-1">paradesporto@fplp.com.br</strong>
              <span className="text-[11px] text-slate-400 mt-1 block">Para envio formal de ofícios e laudos</span>
            </div>

            <div className={`p-5 rounded-2xl border ${
              theme === 'contrast' ? 'border-yellow-400 bg-neutral-950' : theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-fplp-red/10 text-fplp-red w-fit mb-3">
                <Phone size={20} />
              </div>
              <h4 className="text-xs font-bold uppercase text-slate-400">Secretaria Geral</h4>
              <strong className="text-sm font-bold block mt-1">(91) 3224-8890</strong>
              <span className="text-[11px] text-slate-400 mt-1 block">Telefone fixo da sede da federação</span>
            </div>

            <div className={`p-5 rounded-2xl border ${
              theme === 'contrast' ? 'border-yellow-400 bg-neutral-950' : theme === 'dark' ? 'bg-[#0B1020] border-white/10' : 'bg-white border-slate-200'
            }`}>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 w-fit mb-3">
                <MapPin size={20} />
              </div>
              <h4 className="text-xs font-bold uppercase text-slate-400">Sede Administrativa</h4>
              <strong className="text-sm font-bold block mt-1">Belém / Pará • Brasil</strong>
              <span className="text-[11px] text-slate-400 mt-1 block">Complexo Esportivo da UEPA / SEEL</span>
            </div>

          </div>

        </div>
      )}

      {/* TAB 4: NOTIFICAÇÕES & PREFERÊNCIAS */}
      {activeSubTab === 'notifications' && (
        <div className="space-y-6 animate-in fade-in">
          
          {/* Notification Preferences Card */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-4 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-100 dark:border-white/10">
              <Sliders size={20} className="text-fplp-red" />
              <div>
                <h3 className="text-base font-bold">Canais &amp; Alertas de Notificação</h3>
                <p className="text-xs text-slate-400">Configure como e quando deseja receber avisos de pesagem, laudos e renovações.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div 
                onClick={() => toggleNotifPref('push')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  notifPreferences.push 
                    ? 'border-emerald-500/50 bg-emerald-500/5' 
                    : 'border-slate-200 dark:border-white/10 opacity-70'
                }`}
              >
                <div>
                  <strong className="text-xs font-bold block">Alertas no Navegador (Push)</strong>
                  <span className="text-[11px] text-slate-400">Notificações em tempo real na tela</span>
                </div>
                {notifPreferences.push ? (
                  <ToggleRight size={28} className="text-emerald-500" />
                ) : (
                  <ToggleLeft size={28} className="text-slate-400" />
                )}
              </div>

              <div 
                onClick={() => toggleNotifPref('whatsapp')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  notifPreferences.whatsapp 
                    ? 'border-emerald-500/50 bg-emerald-500/5' 
                    : 'border-slate-200 dark:border-white/10 opacity-70'
                }`}
              >
                <div>
                  <strong className="text-xs font-bold block">Avisos via WhatsApp</strong>
                  <span className="text-[11px] text-slate-400">Lembrete de pesagem e chaves</span>
                </div>
                {notifPreferences.whatsapp ? (
                  <ToggleRight size={28} className="text-emerald-500" />
                ) : (
                  <ToggleLeft size={28} className="text-slate-400" />
                )}
              </div>

              <div 
                onClick={() => toggleNotifPref('email')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  notifPreferences.email 
                    ? 'border-emerald-500/50 bg-emerald-500/5' 
                    : 'border-slate-200 dark:border-white/10 opacity-70'
                }`}
              >
                <div>
                  <strong className="text-xs font-bold block">E-mails de Homologação</strong>
                  <span className="text-[11px] text-slate-400">Certificados e notas oficiais</span>
                </div>
                {notifPreferences.email ? (
                  <ToggleRight size={28} className="text-emerald-500" />
                ) : (
                  <ToggleLeft size={28} className="text-slate-400" />
                )}
              </div>

              <div 
                onClick={() => toggleNotifPref('annuityReminder')}
                className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                  notifPreferences.annuityReminder 
                    ? 'border-emerald-500/50 bg-emerald-500/5' 
                    : 'border-slate-200 dark:border-white/10 opacity-70'
                }`}
              >
                <div>
                  <strong className="text-xs font-bold block">Lembrete de Anuidade FPLP</strong>
                  <span className="text-[11px] text-slate-400">Aviso 30 dias antes do vencimento</span>
                </div>
                {notifPreferences.annuityReminder ? (
                  <ToggleRight size={28} className="text-emerald-500" />
                ) : (
                  <ToggleLeft size={28} className="text-slate-400" />
                )}
              </div>
            </div>
          </div>

          {/* Notifications History List */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-4 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center space-x-2.5">
                <Bell size={20} className="text-fplp-red" />
                <h3 className="text-base font-bold">Histórico de Avisos &amp; Notificações</h3>
              </div>
              
              {notificationsList.length > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
                >
                  <CheckCheck size={14} />
                  <span>Marcar todas como lidas</span>
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {notificationsList.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 rounded-2xl border flex items-start justify-between gap-3 transition-all ${
                    notif.read
                      ? theme === 'dark' ? 'bg-white/5 border-white/5 opacity-75' : 'bg-slate-50 border-slate-100 opacity-80'
                      : theme === 'dark' ? 'bg-blue-950/30 border-blue-500/30' : 'bg-blue-50/60 border-blue-100'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold">{notif.title}</span>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-fplp-red"></span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{notif.message || notif.description}</p>
                    <span className="text-[10px] text-slate-400 font-mono block mt-1">{notif.timestamp}</span>
                  </div>

                  <button
                    onClick={() => handleClearNotification(notif.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-fplp-red transition-colors"
                    title="Excluir notificação"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}

              {notificationsList.length === 0 && (
                <div className="py-10 text-center text-slate-400 text-xs">
                  Nenhuma notificação pendente no momento.
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 5: FAQ */}
      {activeSubTab === 'faq' && (
        <div className={`p-5 sm:p-7 rounded-3xl border space-y-4 animate-in fade-in ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-100 dark:border-white/10">
            <HelpCircle size={20} className="text-fplp-red" />
            <div>
              <h3 className="text-base font-bold">Perguntas Frequentes (FAQ)</h3>
              <p className="text-xs text-slate-400">Respostas rápidas sobre regras, prazos, pesagens e homologações.</p>
            </div>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => {
              const isOpen = expandedFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? theme === 'dark' ? 'bg-white/5 border-fplp-red/50' : 'bg-slate-50 border-fplp-red/40 shadow-xs'
                      : theme === 'dark' ? 'bg-white/5 border-white/5' : 'bg-white border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 text-left flex items-center justify-between font-bold text-xs sm:text-sm gap-3"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={16} className="text-fplp-red shrink-0" /> : <ChevronDown size={16} className="text-slate-400 shrink-0" />}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs leading-relaxed text-slate-600 dark:text-gray-300 border-t border-slate-100 dark:border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 6: TERMOS DE USO E PRIVACIDADE */}
      {activeSubTab === 'terms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 animate-in fade-in">
          
          {/* Termos de Uso */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-3 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-100 dark:border-white/10">
              <FileText size={18} className="text-fplp-red" />
              <h3 className="text-sm font-bold uppercase tracking-wider">Termos de Uso &amp; Filiação FPLP</h3>
            </div>
            
            <div className="text-xs leading-relaxed text-slate-500 dark:text-gray-300 space-y-2.5 max-h-[360px] overflow-y-auto pr-2">
              <p><strong>1. Objeto e Filiação:</strong> O presente termo regulamenta os direitos e deveres dos paratletas filiados à Federação Paraense de Lutas e Paradesportos (FPLP), com vigência anual para a temporada 2026.</p>
              <p><strong>2. Carteira Digital:</strong> A Carteira Digital de Paratleta gerada na plataforma é pessoal e intransferível, contendo código criptografado QR Code de autenticação estadual.</p>
              <p><strong>3. Conduta Esportiva:</strong> O atleta filiado compromete-se a zelar pelos princípios do Fair Play, respeito aos adversários, comissão médica e equipe de arbitragem em todas as etapas de competição oficial.</p>
              <p><strong>4. Homologação de Resultados:</strong> Apenas lutas realizadas em eventos oficiais ou chancelados pela FPLP computam pontos para o Ranking Estadual Paradesportivo.</p>
              <p><strong>5. Penalidades:</strong> A inobservância das normas estatutárias da FPLP e do Código de Justiça Desportiva sujeita o infrator às sanções disciplinares vigentes.</p>
            </div>
          </div>

          {/* Políticas de Privacidade e LGPD */}
          <div className={`p-5 sm:p-7 rounded-3xl border space-y-3 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className="flex items-center space-x-2.5 pb-2 border-b border-slate-100 dark:border-white/10">
              <ShieldCheck size={18} className="text-emerald-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider">Privacidade &amp; Proteção de Dados (LGPD)</h3>
            </div>
            
            <div className="text-xs leading-relaxed text-slate-500 dark:text-gray-300 space-y-2.5 max-h-[360px] overflow-y-auto pr-2">
              <p><strong>1. Dados Sensíveis de Saúde:</strong> Laudos médicos, atestados cardiológicos e prontuários de classificação funcional são tratados sob estrito sigilo médico, em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
              <p><strong>2. Finalidade de Uso:</strong> Os dados biomédicos são utilizados exclusivamente pela Junta Médica da FPLP para garantir a segurança física do atleta e definir sua respectiva classe competitiva.</p>
              <p><strong>3. Armazenamento Seguro:</strong> Todos os arquivos submetidos ao Vault Médico são criptografados e acessíveis apenas mediante credenciais seguras do atleta e médicos peritos da federação.</p>
              <p><strong>4. Direitos do Titular:</strong> O atleta tem o direito de solicitar retificação, histórico de acesso e exclusão de dados não obrigatórios para fins estatutários.</p>
              <p><strong>5. Compartilhamento:</strong> Sob nenhuma hipótese dados de saúde ou pessoais são vendidos ou compartilhados com terceiros comerciais.</p>
            </div>
          </div>

        </div>
      )}

      {/* Image Attachment Preview Modal */}
      {previewImageModal && (
        <div 
          onClick={() => setPreviewImageModal(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <div className="relative max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-black border border-white/20 p-2">
            <button
              onClick={() => setPreviewImageModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X size={20} />
            </button>
            <img
              src={previewImageModal}
              alt="Visualização ampliada do anexo"
              className="max-h-[80vh] w-auto rounded-xl object-contain mx-auto"
            />
          </div>
        </div>
      )}

    </div>
  );
};
