import React, { useState } from 'react';
import { useAdminData, SocialMediaSetting } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { 
  Share2, Plus, Edit2, Trash2, ExternalLink, Check, Eye, EyeOff, 
  Instagram, Facebook, Youtube, MessageCircle, Twitter, Linkedin, 
  Globe, Shield, Sparkles, CheckCircle2, Copy
} from 'lucide-react';

interface AdminSocialMediaProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminSocialMedia: React.FC<AdminSocialMediaProps> = ({ onShowToast }) => {
  const { 
    socialLinks, 
    addSocialLink, 
    updateSocialLink, 
    deleteSocialLink, 
    toggleSocialLinkActive,
    platformSettings,
    updatePlatformSettings,
    theme
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form State
  const [platform, setPlatform] = useState<SocialMediaSetting['platform']>('instagram');
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [handle, setHandle] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [showInHeader, setShowInHeader] = useState(true);
  const [showInFooter, setShowInFooter] = useState(true);
  const [followersCount, setFollowersCount] = useState('');
  const [color, setColor] = useState('#E1306C');

  const openNewModal = () => {
    setEditingId(null);
    setPlatform('instagram');
    setLabel('Instagram Oficial');
    setUrl('https://instagram.com/fplp_para');
    setHandle('@fplp_para');
    setIsActive(true);
    setShowInHeader(true);
    setShowInFooter(true);
    setFollowersCount('15k');
    setColor('#E1306C');
    setModalOpen(true);
  };

  const openEditModal = (item: SocialMediaSetting) => {
    setEditingId(item.id);
    setPlatform(item.platform);
    setLabel(item.label);
    setUrl(item.url);
    setHandle(item.handle);
    setIsActive(item.isActive);
    setShowInHeader(item.showInHeader);
    setShowInFooter(item.showInFooter);
    setFollowersCount(item.followersCount || '');
    setColor(item.color || '#E1306C');
    setModalOpen(true);
  };

  const handlePlatformChange = (p: SocialMediaSetting['platform']) => {
    setPlatform(p);
    switch (p) {
      case 'instagram':
        setColor('#E1306C');
        if (!editingId) {
          setLabel('Instagram Oficial');
          setUrl('https://instagram.com/fplp_para');
          setHandle('@fplp_para');
        }
        break;
      case 'facebook':
        setColor('#1877F2');
        if (!editingId) {
          setLabel('Facebook Fanpage');
          setUrl('https://facebook.com/fplppara');
          setHandle('FPLP - Federação Paraense');
        }
        break;
      case 'youtube':
        setColor('#FF0000');
        if (!editingId) {
          setLabel('Canal TV FPLP');
          setUrl('https://youtube.com/@fplppara');
          setHandle('TV FPLP Paradesporto');
        }
        break;
      case 'whatsapp':
        setColor('#25D366');
        if (!editingId) {
          setLabel('WhatsApp Oficial');
          setUrl('https://wa.me/5591981234567');
          setHandle('(91) 98123-4567');
        }
        break;
      case 'tiktok':
        setColor('#00F2FE');
        if (!editingId) {
          setLabel('TikTok Oficial');
          setUrl('https://tiktok.com/@fplppara');
          setHandle('@fplppara');
        }
        break;
      case 'twitter':
        setColor('#1DA1F2');
        if (!editingId) {
          setLabel('X (antigo Twitter)');
          setUrl('https://x.com/fplppara');
          setHandle('@fplppara');
        }
        break;
      case 'linkedin':
        setColor('#0A66C2');
        if (!editingId) {
          setLabel('LinkedIn Institucional');
          setUrl('https://linkedin.com/company/fplp-para');
          setHandle('FPLP Pará');
        }
        break;
      case 'threads':
        setColor('#000000');
        if (!editingId) {
          setLabel('Threads');
          setUrl('https://threads.net/@fplp_para');
          setHandle('@fplp_para');
        }
        break;
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !url.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Informe o nome e a URL da rede social.');
      return;
    }

    if (editingId) {
      updateSocialLink(editingId, {
        platform,
        label,
        url,
        handle,
        isActive,
        showInHeader,
        showInFooter,
        followersCount,
        color
      });
      onShowToast('success', 'Rede Atualizada', `As alterações em "${label}" foram salvas e já refletem no Portal FPLP.`);
    } else {
      addSocialLink({
        platform,
        label,
        url,
        handle,
        isActive,
        showInHeader,
        showInFooter,
        followersCount,
        color
      });
      onShowToast('success', 'Rede Inserida', `A rede "${label}" foi inserida e publicada no Portal FPLP.`);
    }
    setModalOpen(false);
  };

  const handleDelete = (item: SocialMediaSetting) => {
    if (confirm(`Tem certeza que deseja remover "${item.label}" do Portal FPLP?`)) {
      deleteSocialLink(item.id);
      onShowToast('info', 'Rede Removida', `A rede social ${item.label} foi removida da plataforma.`);
    }
  };

  const copyLink = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    onShowToast('info', 'Link Copiado', 'Link copiado para a área de transferência.');
  };

  const getPlatformIcon = (plat: SocialMediaSetting['platform'], size = 18) => {
    switch (plat) {
      case 'instagram': return <Instagram size={size} />;
      case 'facebook': return <Facebook size={size} fill="currentColor" />;
      case 'youtube': return <Youtube size={size} />;
      case 'whatsapp': return <MessageCircle size={size} />;
      case 'twitter': return <Twitter size={size} fill="currentColor" />;
      case 'tiktok': return <span className="font-black text-xs">TIK</span>;
      case 'linkedin': return <Linkedin size={size} fill="currentColor" />;
      default: return <Globe size={size} />;
    }
  };

  const activeHeaderCount = socialLinks.filter(s => s.isActive && s.showInHeader).length;
  const activeFooterCount = socialLinks.filter(s => s.isActive && s.showInFooter).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`${themeConfig.cardBg} border ${themeConfig.border} p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm`}>
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
              themeConfig.isContrast ? 'bg-yellow-400 text-black border border-white' : 'bg-fplp-red/10 text-rose-500 border border-fplp-red/30'
            }`}>
              Gestão do Portal FPLP
            </span>
            <span className={`text-xs ${themeConfig.textMuted}`}>• Presença Digital & Conexões</span>
          </div>
          <h1 className={`text-2xl font-oswald font-bold uppercase tracking-tight flex items-center gap-2.5 ${themeConfig.textPrimary}`}>
            <Share2 className="text-fplp-red" size={26} />
            Redes Sociais do Portal FPLP
          </h1>
          <p className={`text-sm mt-1 max-w-2xl ${themeConfig.textSecondary}`}>
            Insira, edite e gerencie os canais oficiais da Federação no Portal. As redes configuradas aqui são exibidas em tempo real no topo do cabeçalho, no rodapé e nos botões de atendimento da federação.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={openNewModal}
            className={`px-4 py-2.5 ${themeConfig.btnPrimary} text-xs font-bold rounded-xl transition-all shadow-lg flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]`}
          >
            <Plus size={16} />
            <span>Inserir Nova Rede Social</span>
          </button>
        </div>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`p-4 rounded-xl flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardBg} shadow-sm`}>
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold ${
            themeConfig.isContrast ? 'bg-blue-500 text-white' : 'bg-blue-500/10 border border-blue-500/20 text-blue-500'
          }`}>
            <Share2 size={20} />
          </div>
          <div>
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${themeConfig.textMuted}`}>Total de Redes</p>
            <p className={`text-xl font-oswald font-bold ${themeConfig.textPrimary}`}>{socialLinks.length} Canais</p>
          </div>
        </div>

        <div className={`p-4 rounded-xl flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardBg} shadow-sm`}>
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold ${
            themeConfig.isContrast ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500'
          }`}>
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${themeConfig.textMuted}`}>Canais Ativos</p>
            <p className="text-xl font-oswald font-bold text-emerald-500">{socialLinks.filter(s => s.isActive).length} Ativos</p>
          </div>
        </div>

        <div className={`p-4 rounded-xl flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardBg} shadow-sm`}>
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold ${
            themeConfig.isContrast ? 'bg-rose-500 text-white' : 'bg-rose-500/10 border border-rose-500/20 text-rose-500'
          }`}>
            <Eye size={20} />
          </div>
          <div>
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${themeConfig.textMuted}`}>No Topo (Header)</p>
            <p className={`text-xl font-oswald font-bold ${themeConfig.textPrimary}`}>{activeHeaderCount} Exibidos</p>
          </div>
        </div>

        <div className={`p-4 rounded-xl flex items-center gap-3 border ${themeConfig.border} ${themeConfig.cardBg} shadow-sm`}>
          <div className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold ${
            themeConfig.isContrast ? 'bg-amber-500 text-white' : 'bg-amber-500/10 border border-amber-500/20 text-amber-500'
          }`}>
            <Globe size={20} />
          </div>
          <div>
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${themeConfig.textMuted}`}>No Rodapé (Footer)</p>
            <p className={`text-xl font-oswald font-bold ${themeConfig.textPrimary}`}>{activeFooterCount} Exibidos</p>
          </div>
        </div>
      </div>

      {/* Live Preview of Portal Integration */}
      <div className={`${themeConfig.cardBg} border ${themeConfig.border} rounded-2xl p-5 shadow-sm space-y-4`}>
        <div className={`flex items-center justify-between border-b ${themeConfig.border} pb-3`}>
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            <h2 className={`text-sm font-bold uppercase tracking-wider ${themeConfig.textPrimary}`}>
              Pré-Visualização ao Vivo da Barra Social no Portal FPLP
            </h2>
          </div>
          <span className="text-xs text-emerald-500 flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Sincronizado com o site
          </span>
        </div>

        {/* Mock Top Header Bar as seen on portal */}
        <div className={`border ${themeConfig.border} ${themeConfig.cardSubtleBg} p-3 rounded-xl flex items-center justify-between text-xs`}>
          <span className={`text-[11px] uppercase font-semibold ${themeConfig.textMuted}`}>Barra Superior do Portal FPLP:</span>
          <div className="flex items-center gap-2">
            {socialLinks.filter(s => s.isActive && s.showInHeader).map(s => (
              <a 
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-700/70 hover:bg-fplp-red p-1.5 rounded-full text-white transition-all flex items-center justify-center"
                title={`${s.label}: ${s.handle}`}
              >
                {getPlatformIcon(s.platform, 13)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Table of Social Media Networks */}
      <div className={`${themeConfig.cardBg} border ${themeConfig.border} rounded-2xl overflow-hidden shadow-sm`}>
        <div className={`p-4 sm:p-5 border-b ${themeConfig.border} flex items-center justify-between ${
          themeConfig.isContrast ? 'bg-black' : themeConfig.isDark ? 'bg-slate-900/50' : 'bg-slate-50'
        }`}>
          <div>
            <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
              Canais & Redes Sociais Cadastradas
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Habilite ou desabilite canais com 1 clique e defina onde cada rede deve ser exibida no portal.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className={`w-full text-left text-xs ${themeConfig.textPrimary}`}>
            <thead className={`${themeConfig.tableHeader} text-[10px] uppercase font-bold tracking-wider border-b ${themeConfig.border}`}>
              <tr>
                <th className="px-5 py-3.5">Rede Social / Plataforma</th>
                <th className="px-5 py-3.5">Nome de Exibição / @Handle</th>
                <th className="px-5 py-3.5">URL de Destino</th>
                <th className="px-5 py-3.5 text-center">Exibição no Portal</th>
                <th className="px-5 py-3.5 text-center">Status</th>
                <th className="px-5 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${themeConfig.border} font-medium`}>
              {socialLinks.map(item => (
                <tr key={item.id} className={`${themeConfig.tableRow} ${themeConfig.tableRowHover} transition-colors`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md"
                        style={{ backgroundColor: item.color || '#e11d48' }}
                      >
                        {getPlatformIcon(item.platform, 18)}
                      </div>
                      <div>
                        <p className={`font-bold text-sm ${themeConfig.textPrimary}`}>{item.label}</p>
                        <span className={`text-[10px] uppercase tracking-wider font-semibold ${themeConfig.textMuted}`}>
                          {item.platform.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className={`font-mono text-xs font-bold px-2 py-1 rounded inline-block border ${themeConfig.border} ${themeConfig.cardSubtleBg} ${themeConfig.textPrimary}`}>
                      {item.handle}
                    </div>
                    {item.followersCount && (
                      <p className={`text-[10px] mt-1 ${themeConfig.textMuted}`}>
                        Alcance: <strong className={themeConfig.textPrimary}>{item.followersCount}</strong>
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 max-w-xs">
                    <div className="flex items-center gap-1.5 truncate">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-500 hover:text-blue-600 hover:underline truncate text-xs flex items-center gap-1 font-medium"
                      >
                        <span>{item.url}</span>
                        <ExternalLink size={12} className="shrink-0" />
                      </a>
                      <button
                        onClick={() => copyLink(item.url, item.id)}
                        className={`${themeConfig.textMuted} hover:${themeConfig.textPrimary} p-1 rounded`}
                        title="Copiar link"
                      >
                        {copiedId === item.id ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <span 
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          item.showInHeader 
                            ? (themeConfig.isContrast ? 'bg-fplp-blue text-white' : 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30') 
                            : (themeConfig.isContrast ? 'bg-black text-slate-400 border-slate-700' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700')
                        }`}
                        title="Exibir no cabeçalho"
                      >
                        Topo {item.showInHeader ? '✓' : '✗'}
                      </span>
                      <span 
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          item.showInFooter 
                            ? (themeConfig.isContrast ? 'bg-purple-600 text-white' : 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30') 
                            : (themeConfig.isContrast ? 'bg-black text-slate-400 border-slate-700' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 border-slate-300 dark:border-slate-700')
                        }`}
                        title="Exibir no rodapé"
                      >
                        Rodapé {item.showInFooter ? '✓' : '✗'}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => {
                        toggleSocialLinkActive(item.id);
                        onShowToast('info', 'Status Alterado', `${item.label} agora está ${!item.isActive ? 'ativa' : 'inativa'}.`);
                      }}
                      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider transition-all border ${
                        item.isActive
                          ? (themeConfig.isContrast ? 'bg-emerald-600 text-white border-white' : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25')
                          : (themeConfig.isContrast ? 'bg-black text-slate-400 border-slate-700' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-300 dark:border-slate-700 hover:opacity-80')
                      }`}
                    >
                      {item.isActive ? '● Ativo no Site' : '○ Inativo'}
                    </button>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className={`p-1.5 rounded-lg transition-colors border ${themeConfig.border} ${themeConfig.cardSubtleBg} ${themeConfig.textSecondary} hover:${themeConfig.textPrimary}`}
                        title="Editar Rede Social"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="p-1.5 rounded-lg transition-colors border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                        title="Excluir"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {socialLinks.length === 0 && (
                <tr>
                  <td colSpan={6} className={`text-center py-12 ${themeConfig.textMuted}`}>
                    <Share2 size={32} className="mx-auto mb-2 opacity-40" />
                    Nenhuma rede social cadastrada. Clique em "Inserir Nova Rede Social" para começar.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating WhatsApp on Portal Configuration Card */}
      <div className={`${themeConfig.cardBg} border ${themeConfig.border} p-6 rounded-2xl shadow-sm space-y-4`}>
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b ${themeConfig.border} pb-4`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
              themeConfig.isContrast ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-500'
            }`}>
              <MessageCircle size={22} />
            </div>
            <div>
              <h2 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                Botão Flutuante de WhatsApp no Portal FPLP
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Ative o botão direto no canto inferior do portal para atendimento imediato de filiação e paratletas.
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={platformSettings.enableFloatingWhatsApp} 
              onChange={(e) => {
                updatePlatformSettings({ enableFloatingWhatsApp: e.target.checked });
                onShowToast('info', 'WhatsApp no Portal', e.target.checked ? 'Botão flutuante ativado no Portal!' : 'Botão flutuante desativado.');
              }}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            <span className={`ml-3 text-xs font-bold ${themeConfig.textPrimary}`}>
              {platformSettings.enableFloatingWhatsApp ? 'Habilitado' : 'Desabilitado'}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
              Número de WhatsApp (com DDI e DDD)
            </label>
            <input
              type="text"
              value={platformSettings.floatingWhatsAppNumber}
              onChange={(e) => updatePlatformSettings({ floatingWhatsAppNumber: e.target.value })}
              className={`w-full rounded-xl px-4 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
              placeholder="5591981234567"
            />
            <p className={`text-[11px] mt-1 ${themeConfig.textMuted}`}>Exemplo: 5591981234567 (55 = Brasil, 91 = Pará)</p>
          </div>

          <div>
            <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
              Mensagem Pré-Definida de Abertura
            </label>
            <input
              type="text"
              value={platformSettings.floatingWhatsAppDefaultMessage}
              onChange={(e) => updatePlatformSettings({ floatingWhatsAppDefaultMessage: e.target.value })}
              className={`w-full rounded-xl px-4 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
              placeholder="Olá! Gostaria de informações sobre o Paradesporto..."
            />
            <p className={`text-[11px] mt-1 ${themeConfig.textMuted}`}>Mensagem que será preenchida automaticamente quando o usuário clicar.</p>
          </div>
        </div>
      </div>

      {/* Modal: Insert / Edit Social Network */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className={`rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border ${themeConfig.modalBg} animate-in zoom-in-95 duration-200`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between ${
              themeConfig.isContrast ? 'bg-black' : themeConfig.isDark ? 'bg-slate-900/60' : 'bg-slate-50'
            }`}>
              <div className="flex items-center gap-2.5">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: color }}
                >
                  {getPlatformIcon(platform, 16)}
                </div>
                <h3 className={`font-oswald font-bold text-lg uppercase tracking-wide ${themeConfig.textPrimary}`}>
                  {editingId ? 'Editar Rede Social' : 'Inserir Nova Rede Social'}
                </h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className={`${themeConfig.textMuted} hover:${themeConfig.textPrimary} p-1 rounded-lg`}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Plataforma
                </label>
                <select
                  value={platform}
                  onChange={(e) => handlePlatformChange(e.target.value as any)}
                  className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${themeConfig.selectBg}`}
                >
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="youtube">YouTube</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="tiktok">TikTok</option>
                  <option value="twitter">X (Twitter)</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="threads">Threads</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Título / Nome de Exibição
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Ex: Instagram Oficial da FPLP"
                  required
                  className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                    @Handle / Usuário
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@fplp_para"
                    required
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                    Seguidores / Badge (Opcional)
                  </label>
                  <input
                    type="text"
                    value={followersCount}
                    onChange={(e) => setFollowersCount(e.target.value)}
                    placeholder="Ex: 14.8k"
                    className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-1.5 ${themeConfig.textSecondary}`}>
                  Link / URL Completa
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://instagram.com/fplp_para"
                  required
                  className={`w-full rounded-xl px-3.5 py-2.5 text-sm transition-colors ${themeConfig.inputBg}`}
                />
              </div>

              {/* Toggles */}
              <div className={`pt-2 border-t ${themeConfig.border} space-y-3`}>
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-xs font-bold block ${themeConfig.textPrimary}`}>Rede Ativa no Portal</span>
                    <span className={`text-[11px] ${themeConfig.textMuted}`}>Se desmarcado, não aparecerá para os visitantes.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 focus:ring-0"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-xs font-bold block ${themeConfig.textPrimary}`}>Exibir na Barra Superior (Topo)</span>
                    <span className={`text-[11px] ${themeConfig.textMuted}`}>Aparece na barra preta do topo do portal.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showInHeader}
                    onChange={(e) => setShowInHeader(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 focus:ring-0"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className={`text-xs font-bold block ${themeConfig.textPrimary}`}>Exibir no Rodapé (Footer)</span>
                    <span className={`text-[11px] ${themeConfig.textMuted}`}>Aparece na seção institucional no rodapé do portal.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showInFooter}
                    onChange={(e) => setShowInFooter(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 focus:ring-0"
                  />
                </div>
              </div>

              <div className={`pt-4 border-t ${themeConfig.border} flex items-center justify-end gap-3`}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 text-xs font-bold rounded-xl transition-all shadow-lg flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
                >
                  <Check size={16} />
                  <span>{editingId ? 'Salvar Alterações' : 'Inserir Rede Social'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
