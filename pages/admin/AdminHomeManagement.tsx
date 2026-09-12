import React, { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { 
  Home, 
  Layers, 
  Calendar, 
  Newspaper, 
  Flame, 
  Trophy, 
  Youtube, 
  Handshake, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Eye, 
  ExternalLink, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles,
  Play,
  Clock,
  MapPin,
  Image as ImageIcon,
  ChevronRight
} from 'lucide-react';
import { HERO_SLIDES, MOCK_VIDEOS, PARTNER_LOGOS, USEFUL_LINKS_LOGOS, TAB_COMPETITIONS } from '../../constants';
import { Competition, NewsItem } from '../../types';

interface AdminHomeManagementProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const AdminHomeManagement: React.FC<AdminHomeManagementProps> = ({ onShowToast, onNavigateTab }) => {
  const { 
    newsList, 
    updateNews, 
    modalities, 
    rankings, 
    competitions, 
    addCompetition, 
    updateCompetition, 
    deleteCompetition,
    theme
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);

  // Active section tab in Home manager
  const [activeSection, setActiveSection] = useState<
    'banners' | 'eventos' | 'noticias' | 'modalidades' | 'rankings' | 'youtube' | 'parceiros'
  >('banners');

  // 1. Local state for Banners (Hero Slides)
  const [heroSlides, setHeroSlides] = useState(() => {
    const saved = localStorage.getItem('fplp_home_banners');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return HERO_SLIDES.map(s => ({ ...s, isActive: true }));
  });

  // Modal / Editing states for Hero Slide
  const [editingSlide, setEditingSlide] = useState<any | null>(null);
  const [slideModalOpen, setSlideModalOpen] = useState(false);

  // 2. Local state for YouTube videos
  const [youtubeList, setYoutubeList] = useState(() => {
    const saved = localStorage.getItem('fplp_home_youtube');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return MOCK_VIDEOS.map(v => ({ 
      ...v, 
      videoUrl: `https://www.youtube.com/watch?v=mock_${v.id}`, 
      channel: 'FPLP TV Oficial',
      isActive: true 
    }));
  });
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<any | null>(null);

  // 3. Local state for Partners & Useful Links
  const [partnersList, setPartnersList] = useState(() => {
    const saved = localStorage.getItem('fplp_home_partners');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    const combined = [
      ...PARTNER_LOGOS.map((p, idx) => ({ id: `p-${idx}`, name: p.name, url: p.url, category: 'official', link: 'https://www.pa.gov.br', isActive: true })),
      ...USEFUL_LINKS_LOGOS.map((u, idx) => ({ id: `u-${idx}`, name: u.name, url: u.url, category: 'useful', link: 'https://cpb.org.br', isActive: true }))
    ];
    return combined;
  });
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<any | null>(null);

  // 4. State for Home Competitions
  const [activeCompTab, setActiveCompTab] = useState('Ao Vivo e Próximos');
  const [compModalOpen, setCompModalOpen] = useState(false);
  const [editingComp, setEditingComp] = useState<Competition | null>(null);
  const [compForm, setCompForm] = useState({
    title: '',
    date: '',
    location: '',
    modality: 'Karatê',
    status: 'upcoming' as 'upcoming' | 'ongoing' | 'finished',
    image: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'
  });

  // Save changes helper to localStorage
  const saveBanners = (updated: any[]) => {
    setHeroSlides(updated);
    localStorage.setItem('fplp_home_banners', JSON.stringify(updated));
  };

  const saveVideos = (updated: any[]) => {
    setYoutubeList(updated);
    localStorage.setItem('fplp_home_youtube', JSON.stringify(updated));
  };

  const savePartners = (updated: any[]) => {
    setPartnersList(updated);
    localStorage.setItem('fplp_home_partners', JSON.stringify(updated));
  };

  // BANNER HANDLERS
  const handleToggleBanner = (id: number) => {
    const updated = heroSlides.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s);
    saveBanners(updated);
    onShowToast('info', 'Banner Atualizado', 'Status de exibição do slide alterado.');
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide.title || !editingSlide.sport) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o título e esporte.');
      return;
    }

    if (editingSlide.isNew) {
      const newSlide = {
        ...editingSlide,
        id: Date.now(),
        isActive: true,
        isNew: undefined
      };
      saveBanners([...heroSlides, newSlide]);
      onShowToast('success', 'Banner Criado', 'Novo slide adicionado ao carrossel da Home.');
    } else {
      const updated = heroSlides.map(s => s.id === editingSlide.id ? editingSlide : s);
      saveBanners(updated);
      onShowToast('success', 'Banner Atualizado', 'Dados do slide salvos com sucesso.');
    }
    setSlideModalOpen(false);
  };

  const handleDeleteBanner = (id: number) => {
    if (confirm('Tem certeza que deseja remover este slide da Home?')) {
      const updated = heroSlides.filter(s => s.id !== id);
      saveBanners(updated);
      onShowToast('warning', 'Banner Removido', 'Slide excluído do carrossel.');
    }
  };

  // YOUTUBE HANDLERS
  const handleSaveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo.title) return;

    if (editingVideo.isNew) {
      const newV = {
        ...editingVideo,
        id: `v-${Date.now()}`,
        num: (youtubeList.length + 1).toString(),
        isActive: true,
        isNew: undefined
      };
      saveVideos([...youtubeList, newV]);
      onShowToast('success', 'Vídeo Adicionado', 'Novo destaque do YouTube adicionado à Home.');
    } else {
      const updated = youtubeList.map(v => v.id === editingVideo.id ? editingVideo : v);
      saveVideos(updated);
      onShowToast('success', 'Vídeo Atualizado', 'Informações do vídeo salvas.');
    }
    setVideoModalOpen(false);
  };

  const handleDeleteVideo = (id: string) => {
    if (confirm('Excluir este vídeo da Home?')) {
      const updated = youtubeList.filter(v => v.id !== id);
      saveVideos(updated);
      onShowToast('warning', 'Vídeo Removido', 'Vídeo retirado da seção da Home.');
    }
  };

  // PARTNER HANDLERS
  const handleSavePartner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPartner.name || !editingPartner.url) return;

    if (editingPartner.isNew) {
      const newP = {
        ...editingPartner,
        id: `part-${Date.now()}`,
        isActive: true,
        isNew: undefined
      };
      savePartners([...partnersList, newP]);
      onShowToast('success', 'Parceiro Adicionado', 'Logo adicionada com sucesso.');
    } else {
      const updated = partnersList.map(p => p.id === editingPartner.id ? editingPartner : p);
      savePartners(updated);
      onShowToast('success', 'Parceiro Atualizado', 'Dados do parceiro salvos.');
    }
    setPartnerModalOpen(false);
  };

  const handleDeletePartner = (id: string) => {
    if (confirm('Excluir este parceiro/link da Home?')) {
      const updated = partnersList.filter(p => p.id !== id);
      savePartners(updated);
      onShowToast('warning', 'Parceiro Removido', 'Item excluído da seção.');
    }
  };

  // NEWS FEATURED TOGGLE
  const handleToggleNewsFeatured = (item: NewsItem) => {
    updateNews(item.id, { featured: !item.featured });
    onShowToast('info', 'Destaque Atualizado', `Notícia "${item.title.substring(0, 25)}..." ${!item.featured ? 'colocada em destaque' : 'removida dos destaques'}.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Module Title */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <div className="flex items-center gap-2">
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-blue-900/60 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
              <Home size={24} />
            </span>
            <div>
              <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
                Gestão da Tela Inicial (Home Page)
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Configure os blocos visuais, carrossel de abertura, competições em destaque, vídeos, ranking e parceiros.
              </p>
            </div>
          </div>
        </div>

        <a 
          href="#/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition-colors shadow-xs ${
            themeConfig.isContrast 
              ? 'bg-yellow-400 text-black border-2 border-white hover:bg-yellow-300' 
              : themeConfig.isDark 
              ? 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700' 
              : 'bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          <Eye size={15} /> Ver Home ao Vivo <ExternalLink size={12} />
        </a>
      </div>

      {/* Navigation Tabs for Home Sections */}
      <div className={`flex items-center gap-2 overflow-x-auto pb-2 border-b ${themeConfig.borderSubtle}`}>
        {[
          { id: 'banners', label: '1. Banners Hero', icon: Layers, count: heroSlides.length },
          { id: 'eventos', label: '2. Eventos & Calendário', icon: Calendar, count: competitions.length },
          { id: 'noticias', label: '3. Notícias em Destaque', icon: Newspaper, count: newsList.filter(n => n.featured).length },
          { id: 'modalidades', label: '4. Modalidades Showcase', icon: Flame, count: modalities.length },
          { id: 'rankings', label: '5. Rankings Estaduais', icon: Trophy, count: rankings.length },
          { id: 'youtube', label: '6. Vídeos do YouTube', icon: Youtube, count: youtubeList.length },
          { id: 'parceiros', label: '7. Parceiros & Links', icon: Handshake, count: partnersList.length },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          
          let tabClass = '';
          if (isActive) {
            tabClass = themeConfig.isContrast 
              ? 'bg-yellow-400 text-black font-extrabold border-2 border-white' 
              : 'bg-fplp-blue text-white shadow-sm';
          } else {
            tabClass = themeConfig.isContrast
              ? 'bg-black text-yellow-300 border-2 border-yellow-400 hover:bg-yellow-400/20'
              : themeConfig.isDark
              ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50';
          }

          return (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap ${tabClass}`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-extrabold ${
                isActive 
                  ? (themeConfig.isContrast ? 'bg-black text-yellow-300' : 'bg-white/20 text-white') 
                  : (themeConfig.isContrast ? 'bg-black text-yellow-400 border border-yellow-400' : themeConfig.isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600')
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ========================================================= */}
      {/* SECTION 1: BANNERS HERO */}
      {/* ========================================================= */}
      {activeSection === 'banners' && (
        <div className="space-y-6">
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl ${themeConfig.cardBg}`}>
            <div>
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Carrossel de Abertura (Hero Slides)
              </h3>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Personalize os slides rotativos em tela cheia que recebem os visitantes do portal.
              </p>
            </div>
            <button
              onClick={() => {
                setEditingSlide({
                  id: 0,
                  isNew: true,
                  sport: 'Jiu-Jitsu Pará',
                  title: 'CAMPEONATO ESTADUAL 2026',
                  description: 'Abertura das inscrições para o maior circuito de artes marciais da Região Norte.',
                  image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200',
                  link: '/competicoes',
                  cta: 'INSCREVA-SE AGORA',
                  isActive: true
                });
                setSlideModalOpen(true);
              }}
              className="flex items-center gap-1.5 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase hover:bg-blue-800 transition-colors shadow-xs"
            >
              <Plus size={16} /> Novo Slide
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {heroSlides.map((slide, idx) => (
              <div 
                key={slide.id || idx}
                className={`bg-white rounded-2xl border overflow-hidden shadow-xs flex flex-col justify-between transition-all ${
                  slide.isActive ? 'border-slate-200' : 'border-dashed border-slate-300 opacity-60'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
                    <img 
                      src={slide.image} 
                      alt={slide.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-fplp-red text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {slide.sport}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="font-oswald font-black text-sm uppercase leading-tight line-clamp-1">{slide.title}</p>
                      <span className="text-[10px] text-slate-300 mt-1 block">CTA: "{slide.cta}"</span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {slide.description}
                    </p>
                    <div className="text-[11px] text-slate-400 font-mono">
                      Link: {slide.link}
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => handleToggleBanner(slide.id)}
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 ${
                      slide.isActive 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {slide.isActive ? <Check size={13} /> : <X size={13} />}
                    {slide.isActive ? 'Ativo na Home' : 'Pausado'}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingSlide({ ...slide });
                        setSlideModalOpen(true);
                      }}
                      className="p-1.5 text-slate-600 hover:text-fplp-blue rounded-lg hover:bg-blue-50"
                      title="Editar Slide"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDeleteBanner(slide.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                      title="Remover Slide"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 2: EVENTOS & COMPETIÇÕES */}
      {/* ========================================================= */}
      {activeSection === 'eventos' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Competições & Calendário da Home
              </h3>
              <p className="text-xs text-slate-500">
                Gerencie as competições exibidas nas abas interativas da página inicial com contagem regressiva.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingComp(null);
                setCompForm({
                  title: '',
                  date: '',
                  location: 'Belém, PA',
                  modality: 'Karatê',
                  status: 'upcoming',
                  image: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg'
                });
                setCompModalOpen(true);
              }}
              className="flex items-center gap-1.5 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase hover:bg-blue-800 transition-colors shadow-xs"
            >
              <Plus size={16} /> Nova Competição
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitions.map((comp) => (
              <div 
                key={comp.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                    <img src={comp.image || 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800'} alt={comp.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-fplp-red text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {comp.modality}
                    </span>
                    <span className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      {comp.status === 'upcoming' ? 'Próximo' : comp.status === 'ongoing' ? 'Ao Vivo' : 'Encerrado'}
                    </span>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-oswald font-bold text-base text-slate-900 uppercase line-clamp-2">
                      {comp.title}
                    </h4>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={13} className="text-fplp-red" />
                      <span>{comp.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin size={13} className="text-fplp-blue" />
                      <span>{comp.location}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-600 uppercase">Exibição Home</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingComp(comp);
                        setCompForm({
                          title: comp.title,
                          date: comp.date,
                          location: comp.location,
                          modality: comp.modality,
                          status: comp.status,
                          image: comp.image || ''
                        });
                        setCompModalOpen(true);
                      }}
                      className="p-1.5 text-slate-600 hover:text-fplp-blue rounded-lg hover:bg-blue-50"
                      title="Editar"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Excluir ${comp.title}?`)) {
                          deleteCompetition(comp.id);
                          onShowToast('warning', 'Removido', 'Evento excluído.');
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                      title="Excluir"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 3: NOTÍCIAS EM DESTAQUE NA HOME */}
      {/* ========================================================= */}
      {activeSection === 'noticias' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Seletor de Notícias em Destaque na Home
              </h3>
              <p className="text-xs text-slate-500">
                Marque quais reportagens aparecem na grade principal da página inicial com o botão "LEIA MAIS".
              </p>
            </div>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('noticias')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase bg-purple-600 text-white hover:bg-purple-700 transition-colors shadow-xs"
              >
                <Plus size={15} /> Redigir Notícia (Blog)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsList.map(news => (
              <div 
                key={news.id}
                className={`bg-white rounded-2xl border overflow-hidden shadow-xs flex flex-col justify-between transition-all ${
                  news.featured ? 'border-amber-400 ring-2 ring-amber-300/30' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover" />
                    <span className="absolute top-2 left-2 bg-fplp-red text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase">
                      {news.category}
                    </span>
                    {news.featured && (
                      <span className="absolute top-2 right-2 bg-amber-400 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-full uppercase flex items-center gap-1 shadow-xs">
                        <Flame size={10} fill="currentColor" /> Home Destaque
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="text-[10px] text-slate-400 font-semibold">{news.date}</span>
                    <h4 className="font-oswald font-bold text-sm uppercase text-slate-900 line-clamp-2 leading-snug">
                      {news.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {news.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => handleToggleNewsFeatured(news)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                      news.featured 
                        ? 'bg-amber-100 text-amber-900 hover:bg-amber-200' 
                        : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    }`}
                  >
                    <Flame size={13} className={news.featured ? 'text-amber-600' : 'text-slate-500'} />
                    {news.featured ? 'Destacado na Home' : 'Destacar na Home'}
                  </button>

                  <a 
                    href={`#/noticias/${news.id}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs font-bold text-fplp-blue hover:underline flex items-center gap-1"
                  >
                    <Eye size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 4: MODALIDADES NA HOME */}
      {/* ========================================================= */}
      {activeSection === 'modalidades' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Seção Modalidades (Showcase Estilo Arcade da Home)
              </h3>
              <p className="text-xs text-slate-500">
                As artes marciais oficiais reconhecidas pela FPLP em destaque interativo na página inicial.
              </p>
            </div>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('modalidades')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-blue-800 transition-colors shadow-xs"
              >
                Gerenciar Todas as Modalidades <ChevronRight size={14} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modalities.map((mod) => (
              <div 
                key={mod.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img src={mod.imageUrl} alt={mod.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    {mod.isPara && (
                      <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        Paradesporto
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h4 className="font-oswald font-black text-xl uppercase tracking-wider">{mod.name}</h4>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-slate-700 uppercase">Visível no Carrossel Arcade</span>
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 size={14} /> Ativo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 5: RANKINGS NA HOME */}
      {/* ========================================================= */}
      {activeSection === 'rankings' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Seção Rankings Estaduais da Home
              </h3>
              <p className="text-xs text-slate-500">
                Atletas ranqueados no painel com filtros por naipe (Masculino/Feminino), modalidades e pontos.
              </p>
            </div>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('competicoes')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-blue-800 transition-colors shadow-xs"
              >
                Gerenciar Pontuações e Rankings <ChevronRight size={14} />
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-700">
                Atletas em Destaque no Ranking Oficial da Home ({rankings.length})
              </span>
              <span className="text-xs text-slate-500">Atualizado com base nos laudos e súmulas</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3.5">Posição</th>
                    <th className="p-3.5">Atleta</th>
                    <th className="p-3.5">Naipe</th>
                    <th className="p-3.5">Modalidade</th>
                    <th className="p-3.5">Categoria</th>
                    <th className="p-3.5">Clube / Município</th>
                    <th className="p-3.5 text-right">Pontuação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rankings.slice(0, 10).map((r, i) => (
                    <tr key={r.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-bold text-slate-900">
                        <span className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-xs ${
                          i === 0 ? 'bg-amber-400 text-slate-950 font-black' :
                          i === 1 ? 'bg-slate-300 text-slate-800 font-bold' :
                          i === 2 ? 'bg-amber-700 text-white font-bold' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {i + 1}º
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900 uppercase">{r.name}</td>
                      <td className="p-3.5 text-slate-600">{r.sex || (i % 2 === 0 ? 'Feminino' : 'Masculino')}</td>
                      <td className="p-3.5">
                        <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full text-[10px]">
                          {r.modality}
                        </span>
                      </td>
                      <td className="p-3.5 text-slate-600">{r.category}</td>
                      <td className="p-3.5 text-slate-500">{r.club}</td>
                      <td className="p-3.5 text-right font-black font-oswald text-sm text-fplp-red">
                        {r.points} pts
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 6: VÍDEOS DO YOUTUBE */}
      {/* ========================================================= */}
      {activeSection === 'youtube' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900 flex items-center gap-2">
                <Youtube className="text-red-600" size={22} />
                Seção Vídeos FPLP & YouTube
              </h3>
              <p className="text-xs text-slate-500">
                Miniaturas, transmissões ao vivo e melhores momentos exibidos na grade de vídeos da Home.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingVideo({
                  id: '',
                  isNew: true,
                  num: (youtubeList.length + 1).toString(),
                  title: 'Transmissão Ao Vivo: Final do Pará Combat 2026',
                  thumb: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800',
                  videoUrl: 'https://www.youtube.com/watch?v=mock',
                  channel: 'FPLP TV Oficial',
                  isActive: true
                });
                setVideoModalOpen(true);
              }}
              className="flex items-center gap-1.5 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase hover:bg-blue-800 transition-colors shadow-xs"
            >
              <Plus size={16} /> Novo Vídeo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {youtubeList.map((video) => (
              <div 
                key={video.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden group">
                    <img src={video.thumb} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                        <Play size={18} fill="currentColor" className="translate-x-0.5" />
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                      YouTube
                    </span>
                  </div>

                  <div className="p-4 space-y-1">
                    <span className="text-[10px] text-red-600 font-extrabold uppercase tracking-wider block">
                      Vídeo #{video.num}
                    </span>
                    <h4 className="font-oswald font-bold text-sm uppercase text-slate-900 line-clamp-2">
                      {video.title}
                    </h4>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Ativo na Home
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingVideo({ ...video });
                        setVideoModalOpen(true);
                      }}
                      className="p-1.5 text-slate-600 hover:text-fplp-blue rounded-lg hover:bg-blue-50"
                      title="Editar Vídeo"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDeleteVideo(video.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                      title="Remover Vídeo"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* SECTION 7: PARCEIROS & LINKS ÚTEIS */}
      {/* ========================================================= */}
      {activeSection === 'parceiros' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                Parceiros Oficiais & Links Úteis da Home
              </h3>
              <p className="text-xs text-slate-500">
                Gerencie marcas parceiras, órgãos governamentais (SEEL, CPB, Governo do Pará) e links úteis institucionais.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingPartner({
                  id: '',
                  isNew: true,
                  name: 'Novo Patrocinador Oficial',
                  url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=300',
                  category: 'official',
                  link: 'https://www.pa.gov.br',
                  isActive: true
                });
                setPartnerModalOpen(true);
              }}
              className="flex items-center gap-1.5 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase hover:bg-blue-800 transition-colors shadow-xs"
            >
              <Plus size={16} /> Novo Parceiro / Link
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {partnersList.map((partner) => (
              <div 
                key={partner.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-between text-center group"
              >
                <div className="h-16 w-full flex items-center justify-center p-2">
                  <img src={partner.url} alt={partner.name} className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <div className="mt-2 w-full">
                  <p className="text-xs font-bold text-slate-800 truncate">{partner.name}</p>
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block mt-0.5">
                    {partner.category === 'official' ? 'Patrocinador' : 'Link Útil'}
                  </span>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-center gap-2 w-full">
                  <button
                    onClick={() => {
                      setEditingPartner({ ...partner });
                      setPartnerModalOpen(true);
                    }}
                    className="p-1 text-slate-500 hover:text-fplp-blue rounded"
                    title="Editar"
                  >
                    <Edit3 size={13} />
                  </button>
                  <button
                    onClick={() => handleDeletePartner(partner.id)}
                    className="p-1 text-slate-400 hover:text-red-600 rounded"
                    title="Excluir"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 1: EDIT / CREATE HERO BANNER */}
      {/* ========================================================= */}
      {slideModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                {editingSlide.isNew ? 'Novo Slide no Carrossel Hero' : 'Editar Slide do Carrossel Hero'}
              </h3>
              <button onClick={() => setSlideModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveBanner} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Esporte / Modalidade</label>
                <input
                  type="text"
                  required
                  value={editingSlide.sport}
                  onChange={e => setEditingSlide({ ...editingSlide, sport: e.target.value })}
                  placeholder="Ex: Karatê One 2026"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Título do Slide (Display)</label>
                <input
                  type="text"
                  required
                  value={editingSlide.title}
                  onChange={e => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  placeholder="Ex: KARATÊ 1-PREMIER LEAGUE"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Descrição</label>
                <textarea
                  rows={2}
                  value={editingSlide.description}
                  onChange={e => setEditingSlide({ ...editingSlide, description: e.target.value })}
                  placeholder="Texto explicativo para o banner..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Texto do Botão CTA</label>
                  <input
                    type="text"
                    value={editingSlide.cta}
                    onChange={e => setEditingSlide({ ...editingSlide, cta: e.target.value })}
                    placeholder="VER REGULAMENTO"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Link de Destino</label>
                  <input
                    type="text"
                    value={editingSlide.link}
                    onChange={e => setEditingSlide({ ...editingSlide, link: e.target.value })}
                    placeholder="/competicoes"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">URL da Imagem de Fundo</label>
                <input
                  type="text"
                  required
                  value={editingSlide.image}
                  onChange={e => setEditingSlide({ ...editingSlide, image: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 truncate"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSlideModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase border border-slate-200 text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-blue-800"
                >
                  Salvar Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: COMPETIÇÃO NA HOME */}
      {/* ========================================================= */}
      {compModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                {editingComp ? 'Editar Competição' : 'Nova Competição para a Home'}
              </h3>
              <button onClick={() => setCompModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (editingComp) {
                updateCompetition(editingComp.id, compForm);
                onShowToast('success', 'Atualizado', 'Competição salva com sucesso.');
              } else {
                addCompetition(compForm);
                onShowToast('success', 'Criado', 'Competição adicionada.');
              }
              setCompModalOpen(false);
            }} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Título do Evento</label>
                <input
                  type="text"
                  required
                  value={compForm.title}
                  onChange={e => setCompForm({ ...compForm, title: e.target.value })}
                  placeholder="Ex: Karatê One-Premier League Belém 2026"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Data / Período</label>
                  <input
                    type="text"
                    required
                    value={compForm.date}
                    onChange={e => setCompForm({ ...compForm, date: e.target.value })}
                    placeholder="23 - 25 Jan 2026"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Modalidade</label>
                  <select
                    value={compForm.modality}
                    onChange={e => setCompForm({ ...compForm, modality: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Karatê">Karatê</option>
                    <option value="Judô">Judô</option>
                    <option value="Jiu-Jitsu">Jiu-Jitsu</option>
                    <option value="Wrestling">Wrestling</option>
                    <option value="Paradesporto">Paradesporto</option>
                    <option value="Multimodalidades">Multimodalidades</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Local do Evento</label>
                <input
                  type="text"
                  required
                  value={compForm.location}
                  onChange={e => setCompForm({ ...compForm, location: e.target.value })}
                  placeholder="Arena Guilherme Paraense, Belém - PA"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Status</label>
                <select
                  value={compForm.status}
                  onChange={e => setCompForm({ ...compForm, status: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                >
                  <option value="upcoming">Próximo (Inscrições Abertas)</option>
                  <option value="ongoing">Ao Vivo / Em Andamento</option>
                  <option value="finished">Encerrado</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCompModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase border border-slate-200 text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-blue-800"
                >
                  Salvar Competição
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 3: YOUTUBE VIDEO */}
      {/* ========================================================= */}
      {videoModalOpen && editingVideo && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                {editingVideo.isNew ? 'Novo Vídeo do YouTube' : 'Editar Vídeo do YouTube'}
              </h3>
              <button onClick={() => setVideoModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveVideo} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Título do Vídeo</label>
                <input
                  type="text"
                  required
                  value={editingVideo.title}
                  onChange={e => setEditingVideo({ ...editingVideo, title: e.target.value })}
                  placeholder="Ex: Melhores Momentos: Copa Pará de Judô"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">URL da Miniatura (Thumbnail)</label>
                <input
                  type="text"
                  required
                  value={editingVideo.thumb}
                  onChange={e => setEditingVideo({ ...editingVideo, thumb: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 truncate"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Link do Vídeo ou Canal</label>
                <input
                  type="text"
                  value={editingVideo.videoUrl || ''}
                  onChange={e => setEditingVideo({ ...editingVideo, videoUrl: e.target.value })}
                  placeholder="https://youtube.com/watch?v=..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase border border-slate-200 text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-red-600 text-white hover:bg-red-700"
                >
                  Salvar Vídeo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 4: PARCEIRO / LINK ÚTIL */}
      {/* ========================================================= */}
      {partnerModalOpen && editingPartner && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-oswald font-bold uppercase text-slate-900">
                {editingPartner.isNew ? 'Adicionar Parceiro / Link' : 'Editar Parceiro / Link'}
              </h3>
              <button onClick={() => setPartnerModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSavePartner} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Nome da Entidade / Patrocinador</label>
                <input
                  type="text"
                  required
                  value={editingPartner.name}
                  onChange={e => setEditingPartner({ ...editingPartner, name: e.target.value })}
                  placeholder="Governo do Estado do Pará / SEEL"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Categoria de Exibição</label>
                <select
                  value={editingPartner.category}
                  onChange={e => setEditingPartner({ ...editingPartner, category: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                >
                  <option value="official">Patrocinador / Parceiro Oficial</option>
                  <option value="useful">Link Útil Institucional</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">URL do Logotipo</label>
                <input
                  type="text"
                  required
                  value={editingPartner.url}
                  onChange={e => setEditingPartner({ ...editingPartner, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 truncate"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">Link de Redirecionamento</label>
                <input
                  type="text"
                  value={editingPartner.link || ''}
                  onChange={e => setEditingPartner({ ...editingPartner, link: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase border border-slate-200 text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold uppercase bg-fplp-blue text-white hover:bg-blue-800"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
