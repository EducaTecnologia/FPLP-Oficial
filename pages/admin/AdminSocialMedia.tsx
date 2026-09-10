import React, { useState } from 'react';
import { useAdminData, SocialMediaSetting } from '../../context/AdminDataContext';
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
    updatePlatformSettings 
  } = useAdminData();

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
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-fplp-red/20 text-rose-400 border border-fplp-red/30">
              Gestão do Portal FPLP
            </span>
            <span className="text-xs text-slate-400">• Presença Digital & Conexões</span>
          </div>
          <h1 className="text-2xl font-oswald font-bold uppercase text-white tracking-tight flex items-center gap-2.5">
            <Share2 className="text-fplp-red" size={26} />
            Redes Sociais do Portal FPLP
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Insira, edite e gerencie os canais oficiais da Federação no Portal. As redes configuradas aqui são exibidas em tempo real no topo do cabeçalho, no rodapé e nos botões de atendimento da federação.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={openNewModal}
            className="px-4 py-2.5 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus size={16} />
            <span>Inserir Nova Rede Social</span>
          </button>
        </div>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <Share2 size={20} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Total de Redes</p>
            <p className="text-xl font-oswald font-bold text-white">{socialLinks.length} Canais</p>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Canais Ativos</p>
            <p className="text-xl font-oswald font-bold text-emerald-400">{socialLinks.filter(s => s.isActive).length} Ativos</p>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
            <Eye size={20} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">No Topo (Header)</p>
            <p className="text-xl font-oswald font-bold text-white">{activeHeaderCount} Exibidos</p>
          </div>
        </div>

        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Globe size={20} />
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">No Rodapé (Footer)</p>
            <p className="text-xl font-oswald font-bold text-white">{activeFooterCount} Exibidos</p>
          </div>
        </div>
      </div>

      {/* Live Preview of Portal Integration */}
      <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-400" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
              Pré-Visualização ao Vivo da Barra Social no Portal FPLP
            </h2>
          </div>
          <span className="text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Sincronizado com o site
          </span>
        </div>

        {/* Mock Top Header Bar as seen on portal */}
        <div className="bg-black/90 border border-slate-800 p-3 rounded-xl flex items-center justify-between text-xs">
          <span className="text-[11px] text-slate-400 uppercase font-semibold">Barra Superior do Portal FPLP:</span>
          <div className="flex items-center gap-2">
            {socialLinks.filter(s => s.isActive && s.showInHeader).map(s => (
              <a 
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 hover:bg-fplp-red p-1.5 rounded-full text-white transition-all flex items-center justify-center"
                title={`${s.label}: ${s.handle}`}
              >
                {getPlatformIcon(s.platform, 13)}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Table of Social Media Networks */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div>
            <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
              Canais & Redes Sociais Cadastradas
            </h2>
            <p className="text-xs text-slate-400">
              Habilite ou desabilite canais com 1 clique e defina onde cada rede deve ser exibida no portal.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-[10px] uppercase font-bold text-slate-400 tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-5 py-3.5">Rede Social / Plataforma</th>
                <th className="px-5 py-3.5">Nome de Exibição / @Handle</th>
                <th className="px-5 py-3.5">URL de Destino</th>
                <th className="px-5 py-3.5 text-center">Exibição no Portal</th>
                <th className="px-5 py-3.5 text-center">Status</th>
                <th className="px-5 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium">
              {socialLinks.map(item => (
                <tr key={item.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md"
                        style={{ backgroundColor: item.color || '#e11d48' }}
                      >
                        {getPlatformIcon(item.platform, 18)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">{item.label}</p>
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          {item.platform.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="font-mono text-xs text-slate-200 font-bold bg-slate-900 px-2 py-1 rounded inline-block border border-slate-800">
                      {item.handle}
                    </div>
                    {item.followersCount && (
                      <p className="text-[10px] text-slate-400 mt-1">
                        Alcance: <strong className="text-slate-300">{item.followersCount}</strong>
                      </p>
                    )}
                  </td>

                  <td className="px-5 py-4 max-w-xs">
                    <div className="flex items-center gap-1.5 truncate">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-400 hover:text-blue-300 hover:underline truncate text-xs flex items-center gap-1"
                      >
                        <span>{item.url}</span>
                        <ExternalLink size={12} className="shrink-0" />
                      </a>
                      <button
                        onClick={() => copyLink(item.url, item.id)}
                        className="text-slate-500 hover:text-slate-300 p-1 rounded"
                        title="Copiar link"
                      >
                        {copiedId === item.id ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                      </button>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <span 
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          item.showInHeader 
                            ? 'bg-blue-500/10 text-blue-300 border-blue-500/30' 
                            : 'bg-slate-800 text-slate-500 border-slate-700'
                        }`}
                        title="Exibir no cabeçalho"
                      >
                        Topo {item.showInHeader ? '✓' : '✗'}
                      </span>
                      <span 
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          item.showInFooter 
                            ? 'bg-purple-500/10 text-purple-300 border-purple-500/30' 
                            : 'bg-slate-800 text-slate-500 border-slate-700'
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
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {item.isActive ? '● Ativo no Site' : '○ Inativo'}
                    </button>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg transition-colors"
                        title="Editar Rede Social"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="p-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 hover:text-rose-200 rounded-lg transition-colors"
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
                  <td colSpan={6} className="text-center py-12 text-slate-400">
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
      <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <MessageCircle size={22} />
            </div>
            <div>
              <h2 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                Botão Flutuante de WhatsApp no Portal FPLP
              </h2>
              <p className="text-xs text-slate-400">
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
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
            <span className="ml-3 text-xs font-bold text-slate-300">
              {platformSettings.enableFloatingWhatsApp ? 'Habilitado' : 'Desabilitado'}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Número de WhatsApp (com DDI e DDD)
            </label>
            <input
              type="text"
              value={platformSettings.floatingWhatsAppNumber}
              onChange={(e) => updatePlatformSettings({ floatingWhatsAppNumber: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              placeholder="5591981234567"
            />
            <p className="text-[11px] text-slate-500 mt-1">Exemplo: 5591981234567 (55 = Brasil, 91 = Pará)</p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Mensagem Pré-Definida de Abertura
            </label>
            <input
              type="text"
              value={platformSettings.floatingWhatsAppDefaultMessage}
              onChange={(e) => updatePlatformSettings({ floatingWhatsAppDefaultMessage: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              placeholder="Olá! Gostaria de informações sobre o Paradesporto..."
            />
            <p className="text-[11px] text-slate-500 mt-1">Mensagem que será preenchida automaticamente quando o usuário clicar.</p>
          </div>
        </div>
      </div>

      {/* Modal: Insert / Edit Social Network */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center gap-2.5">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: color }}
                >
                  {getPlatformIcon(platform, 16)}
                </div>
                <h3 className="font-oswald font-bold text-lg uppercase text-white tracking-wide">
                  {editingId ? 'Editar Rede Social' : 'Inserir Nova Rede Social'}
                </h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Plataforma
                </label>
                <select
                  value={platform}
                  onChange={(e) => handlePlatformChange(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-fplp-red"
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
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Título / Nome de Exibição
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="Ex: Instagram Oficial da FPLP"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-fplp-red"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    @Handle / Usuário
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    placeholder="@fplp_para"
                    required
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-fplp-red"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Seguidores / Badge (Opcional)
                  </label>
                  <input
                    type="text"
                    value={followersCount}
                    onChange={(e) => setFollowersCount(e.target.value)}
                    placeholder="Ex: 14.8k"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-fplp-red"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Link / URL Completa
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://instagram.com/fplp_para"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-fplp-red"
                />
              </div>

              {/* Toggles */}
              <div className="pt-2 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Rede Ativa no Portal</span>
                    <span className="text-[11px] text-slate-500">Se desmarcado, não aparecerá para os visitantes.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-800 border-slate-700 focus:ring-0"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Exibir na Barra Superior (Topo)</span>
                    <span className="text-[11px] text-slate-500">Aparece na barra preta do topo do portal.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showInHeader}
                    onChange={(e) => setShowInHeader(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-800 border-slate-700 focus:ring-0"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-200 block">Exibir no Rodapé (Footer)</span>
                    <span className="text-[11px] text-slate-500">Aparece na seção institucional no rodapé do portal.</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={showInFooter}
                    onChange={(e) => setShowInFooter(e.target.checked)}
                    className="w-4 h-4 rounded text-fplp-red bg-slate-800 border-slate-700 focus:ring-0"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-red hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-fplp-red/25 flex items-center gap-1.5"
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
