import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Home,
  Building2, 
  Flame, 
  Trophy, 
  Newspaper, 
  Image as ImageIcon, 
  Mail, 
  Users, 
  ChevronRight, 
  LogOut, 
  ExternalLink, 
  Menu, 
  X, 
  ShieldCheck,
  Bell,
  Search,
  UserCheck,
  Share2,
  Accessibility,
  Settings,
  Sparkles,
  CreditCard,
  Stethoscope,
  CalendarDays,
  Sun,
  Moon,
  Zap,
  UserPlus,
  FileEdit
} from 'lucide-react';
import { LOGO_URL } from '../../constants';
import { useAdminData } from '../../context/AdminDataContext';
import { useAuth } from '../../context/AuthContext';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  children,
  activeTab,
  setActiveTab
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { athletes, contactMessages, socialLinks, theme, setTheme, cmsReady, cmsLoading } = useAdminData();
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const unreadMessagesCount = contactMessages.filter(m => m.status === 'unread').length;
  const pendingAthletesCount = athletes.filter(a => a.affiliationStatus === 'pending').length;
  const pendingMedicalCount = athletes.filter(a => 
    a.medicalDocuments && a.medicalDocuments.some((d: any) => d.status === 'under_review' || d.status === 'pending')
  ).length;
  const activeSocialCount = socialLinks.filter(s => s.isActive).length;

  const navigationSections = [
    {
      title: 'Principal',
      items: [
        { id: 'overview', label: 'Visão Geral', sublabel: 'Dashboard FPLP', icon: LayoutDashboard, badge: null }
      ]
    },
    {
      title: 'Gestão da Tela Inicial',
      items: [
        { 
          id: 'home-management', 
          label: 'Tela Inicial (Home)', 
          sublabel: 'Banners, vídeos, parceiros',
          icon: Home, 
          badge: '7 seções', 
          badgeColor: 'bg-blue-600' 
        }
      ]
    },
    {
      title: 'Gestão do Portal FPLP',
      items: [
        { 
          id: 'portal-redes-sociais', 
          label: 'Redes Sociais do Portal', 
          sublabel: 'Instagram, YouTube, etc.',
          icon: Share2, 
          badge: `${activeSocialCount} canais`, 
          badgeColor: 'bg-rose-600' 
        },
        { id: 'noticias', label: 'Notícias & Blog', sublabel: 'Cadastrar notícia', icon: Newspaper, badge: null },
        { id: 'modalidades', label: 'Modalidades', sublabel: 'Artes marciais', icon: Flame, badge: null },
        { id: 'competicoes', label: 'Competições & Regulamentos', sublabel: 'Calendário oficial', icon: Trophy, badge: null },
        { id: 'federacao', label: 'A Federação', sublabel: 'Diretoria e estatuto', icon: Building2, badge: null },
        { id: 'galeria', label: 'Galeria & Fotos', sublabel: 'Álbuns de fotos', icon: ImageIcon, badge: null },
        { 
          id: 'contato', 
          label: 'Contato & Ouvidoria', 
          sublabel: 'Mensagens de atletas',
          icon: Mail, 
          badge: unreadMessagesCount > 0 ? unreadMessagesCount : null, 
          badgeColor: 'bg-fplp-red' 
        },
        {
          id: 'filiacoes',
          label: 'Filiações',
          sublabel: 'Solicitações do site',
          icon: UserPlus,
          badge: null,
        },
        {
          id: 'conteudo-paginas',
          label: 'Páginas CMS',
          sublabel: 'Filiação & Paradesporto',
          icon: FileEdit,
          badge: null,
        }
      ]
    },
    {
      title: 'Gestão do Atleta & Paratleta',
      items: [
        { 
          id: 'atleta-visao-geral', 
          label: 'Visão Geral', 
          sublabel: 'Resumo e atalhos', 
          icon: LayoutDashboard, 
          badge: null 
        },
        { 
          id: 'atleta-perfil-rankings', 
          label: 'Perfil & Rankings', 
          sublabel: 'Pontuação e medalhas', 
          icon: Trophy, 
          badge: `${athletes.length}`, 
          badgeColor: 'bg-slate-700' 
        },
        { 
          id: 'atleta-medico-laudos', 
          label: 'Médico & Laudos', 
          sublabel: 'Classificação Funcional', 
          icon: Stethoscope, 
          badge: pendingMedicalCount > 0 ? `${pendingMedicalCount}` : null, 
          badgeColor: 'bg-amber-500' 
        },
        { 
          id: 'atleta-competicoes', 
          label: 'Competições', 
          sublabel: 'Inscrições em 1 clique', 
          icon: CalendarDays, 
          badge: null 
        },
        { 
          id: 'atleta-financeiro', 
          label: 'Financeiro & Bolsas', 
          sublabel: 'Anuidade e PIX', 
          icon: CreditCard, 
          badge: 'PIX', 
          badgeColor: 'bg-emerald-600' 
        },
        { 
          id: 'atleta-suporte', 
          label: 'Configurações & Suporte', 
          sublabel: 'Acessibilidade, temas e FAQ', 
          icon: Settings, 
          badge: null 
        }
      ]
    },
    {
      title: 'Configurações da Plataforma',
      items: [
        { id: 'configuracoes', label: 'Configurações Gerais', sublabel: 'Equipe, backup, logs', icon: Settings, badge: null }
      ]
    }
  ];

  const allMenuItems = navigationSections.flatMap(s => s.items);

  const isLight = theme === 'light';
  const isContrast = theme === 'contrast';

  const containerBg = isContrast ? 'bg-black text-yellow-300' : isLight ? 'bg-slate-100 text-slate-900' : 'bg-slate-900 text-slate-100';
  const headerBg = isContrast ? 'bg-black border-b-2 border-yellow-400' : isLight ? 'bg-white border-b border-slate-200 shadow-xs' : 'bg-slate-950/90 border-b border-slate-800/90 backdrop-blur-md';
  const sidebarBg = isContrast ? 'bg-black border-r-2 border-yellow-400' : isLight ? 'bg-white border-r border-slate-200 shadow-sm' : 'bg-slate-950 border-r border-slate-800/90';
  const sidebarProfileBg = isContrast ? 'bg-black border-2 border-yellow-400' : isLight ? 'bg-slate-50 border border-slate-200' : 'bg-slate-900/90 border border-slate-800';
  const mainBg = isContrast ? 'bg-black' : isLight ? 'bg-slate-50' : 'bg-slate-900';

  return (
    <div className={`min-h-screen ${containerBg} theme-${theme} flex flex-col antialiased selection:bg-fplp-red selection:text-white transition-colors duration-200`}>
      {/* Top Bar for Mobile and Tablet */}
      <header className={`lg:hidden ${headerBg} px-4 py-3 flex items-center justify-between sticky top-0 z-40`}>
        <div className="flex items-center gap-3">
          <img src={LOGO_URL} alt="FPLP" className="h-9 w-auto object-contain" />
          <div>
            <h1 className={`text-sm font-oswald font-bold uppercase tracking-wider ${isContrast ? 'text-yellow-300' : isLight ? 'text-slate-900' : 'text-white'}`}>
              Painel FPLP
            </h1>
            <p className="text-[10px] text-fplp-red font-bold uppercase">Gestão Administrativa</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Quick mobile theme toggle */}
          <div className={`flex items-center p-0.5 rounded-lg border text-[11px] font-bold ${
            isContrast ? 'bg-black border-yellow-400' : isLight ? 'bg-slate-100 border-slate-200' : 'bg-slate-900 border-slate-800'
          }`}>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded-md transition-colors ${theme === 'light' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-400'}`}
              title="Claro"
            >
              <Sun size={14} className={theme === 'light' ? 'text-amber-500' : ''} />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded-md transition-colors ${theme === 'dark' ? 'bg-slate-800 text-white shadow-xs' : 'text-slate-400'}`}
              title="Escuro"
            >
              <Moon size={14} className={theme === 'dark' ? 'text-blue-400' : ''} />
            </button>
            <button
              onClick={() => setTheme('contrast')}
              className={`p-1.5 rounded-md transition-colors ${theme === 'contrast' ? 'bg-yellow-400 text-black font-extrabold' : 'text-yellow-400'}`}
              title="Alto Contraste"
            >
              <Zap size={14} />
            </button>
          </div>

          <Link 
            to="/" 
            target="_blank" 
            className={`p-2 rounded-lg text-xs flex items-center gap-1 ${
              isContrast ? 'text-yellow-300 bg-black border border-yellow-400' : isLight ? 'text-slate-600 bg-slate-100 hover:bg-slate-200' : 'text-slate-400 hover:text-white bg-slate-800/80'
            }`}
            title="Ver Site"
          >
            <ExternalLink size={16} />
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg transition-colors ${
              isContrast ? 'bg-yellow-400 text-black' : isLight ? 'bg-slate-900 text-white' : 'bg-slate-800 text-white'
            }`}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-row relative">
        {/* Sidebar Desktop & Mobile Offcanvas */}
        <aside className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 ${sidebarBg}
          flex flex-col justify-between
          transition-transform duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div>
            {/* Sidebar Brand Header */}
            <div className={`p-6 border-b flex items-center justify-between ${
              isContrast ? 'border-yellow-400' : isLight ? 'border-slate-200' : 'border-slate-800/80'
            }`}>
              <div className="flex items-center gap-3">
                <img src={LOGO_URL} alt="FPLP Logo" className="h-12 w-auto object-contain drop-shadow" />
                <div>
                  <div className={`font-oswald font-bold text-lg uppercase tracking-tight flex items-center gap-1.5 ${
                    isContrast ? 'text-yellow-300' : isLight ? 'text-slate-900' : 'text-white'
                  }`}>
                    FPLP <span className={isContrast ? 'text-white' : 'text-fplp-red'}>ADMIN</span>
                  </div>
                  <p className={`text-[10px] uppercase tracking-widest font-semibold ${
                    isContrast ? 'text-yellow-400' : isLight ? 'text-slate-400' : 'text-slate-400'
                  }`}>
                    Sistema de Gestão
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)} 
                className="lg:hidden p-1 text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick Admin Profile Card */}
            <div className={`p-4 mx-4 my-4 ${sidebarProfileBg} rounded-xl flex items-center gap-3 shadow-inner`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-md ${
                isContrast ? 'bg-yellow-400 text-black border-2 border-white' : 'bg-gradient-to-tr from-fplp-red to-rose-600 text-white'
              }`}>
                AD
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-bold truncate ${isContrast ? 'text-yellow-300' : isLight ? 'text-slate-800' : 'text-white'}`}>
                  Administrador Geral
                </p>
                <p className={`text-[10px] font-medium flex items-center gap-1 ${
                  isContrast ? 'text-white' : 'text-emerald-500'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isContrast ? 'bg-yellow-400' : 'bg-emerald-400'}`}></span>
                  Online • FPLP Pará
                </p>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="px-3 py-2 space-y-4 overflow-y-auto max-h-[calc(100vh-280px)]">
              {navigationSections.map(section => (
                <div key={section.title} className="space-y-1">
                  <p className={`px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                    isContrast ? 'text-yellow-400' : isLight ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    {section.title}
                  </p>
                  {section.items.map(item => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    
                    let btnStyle = '';
                    if (isContrast) {
                      btnStyle = isActive 
                        ? 'bg-yellow-400 text-black font-extrabold border-2 border-white shadow-md' 
                        : 'text-yellow-300 hover:bg-yellow-400/20 hover:text-white border border-transparent';
                    } else if (isLight) {
                      btnStyle = isActive
                        ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900';
                    } else {
                      btnStyle = isActive 
                        ? 'bg-fplp-red text-white shadow-md shadow-fplp-red/20' 
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white';
                    }

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${btnStyle}`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon size={16} className={`shrink-0 ${
                            isActive 
                              ? (isContrast ? 'text-black' : 'text-white') 
                              : (isContrast ? 'text-yellow-400' : isLight ? 'text-slate-400' : 'text-slate-400')
                          }`} />
                          <div className="flex flex-col text-left min-w-0">
                            <span className="truncate leading-tight">{item.label}</span>
                            {(item as any).sublabel && (
                              <span className={`text-[10px] font-normal leading-tight truncate ${
                                isActive 
                                  ? (isContrast ? 'text-black/80 font-semibold' : 'text-white/80') 
                                  : (isContrast ? 'text-yellow-200' : isLight ? 'text-slate-400' : 'text-slate-400')
                              }`}>
                                {(item as any).sublabel}
                              </span>
                            )}
                          </div>
                        </div>
                        {item.badge && (
                          <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full shrink-0 ${
                            isContrast 
                              ? (isActive ? 'bg-black text-yellow-300' : 'bg-yellow-400 text-black')
                              : `text-white ${item.badgeColor || 'bg-fplp-red'}`
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

          {/* Sidebar Footer */}
          <div className={`p-4 border-t space-y-2 ${
            isContrast ? 'border-yellow-400' : isLight ? 'border-slate-200' : 'border-slate-800/80'
          }`}>
            <Link
              to="/"
              target="_blank"
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isContrast ? 'text-yellow-300 hover:bg-yellow-400 hover:text-black' : isLight ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <ExternalLink size={15} />
                <span>Visualizar Site</span>
              </div>
              <ChevronRight size={14} />
            </Link>

            <Link
              to="/dashboard"
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isContrast ? 'text-yellow-300 hover:bg-yellow-400 hover:text-black' : isLight ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <UserCheck size={15} />
                <span>Área do Paratleta</span>
              </div>
              <ChevronRight size={14} />
            </Link>

            <button
              onClick={async () => {
                await signOut();
                navigate('/admin/login', { replace: true });
              }}
              className={`w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                isContrast ? 'text-white hover:bg-red-600 hover:text-white' : isLight ? 'text-rose-600 hover:bg-rose-50' : 'text-rose-400 hover:bg-rose-950/40 hover:text-rose-300'
              }`}
            >
              <LogOut size={15} />
              <span>Sair da Plataforma</span>
            </button>
          </div>
        </aside>

        {/* Mobile Backdrop */}
        {mobileMenuOpen && (
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main className={`flex-1 min-w-0 ${mainBg} min-h-screen flex flex-col transition-colors duration-200`}>
          {/* Desktop Top Header Bar */}
          <header className={`hidden lg:flex ${headerBg} px-8 py-3.5 items-center justify-between sticky top-0 z-30`}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className={`font-semibold ${isContrast ? 'text-yellow-400' : isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  Administração
                </span>
                <ChevronRight size={14} className={isContrast ? 'text-yellow-400' : isLight ? 'text-slate-400' : 'text-slate-500'} />
                <span className={`capitalize font-bold ${isContrast ? 'text-white' : isLight ? 'text-slate-900' : 'text-white'}`}>
                  {allMenuItems.find(m => m.id === activeTab)?.label || 'Painel'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Theme Switcher (Claro, Escuro, Alto Contraste) */}
              <div className={`flex items-center p-1 rounded-xl border text-xs font-bold transition-colors ${
                isContrast
                  ? 'bg-black border-2 border-yellow-400 shadow-sm'
                  : isLight
                  ? 'bg-slate-100 border-slate-200 shadow-inner'
                  : 'bg-slate-900 border-slate-800 shadow-inner'
              }`}>
                <button
                  onClick={() => setTheme('light')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                    theme === 'light'
                      ? 'bg-white text-slate-900 shadow-xs font-extrabold'
                      : isContrast
                      ? 'text-yellow-300 hover:bg-yellow-400 hover:text-black'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Tema Claro"
                >
                  <Sun size={14} className={theme === 'light' ? 'text-amber-500' : ''} />
                  <span>Claro</span>
                </button>

                <button
                  onClick={() => setTheme('dark')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                    theme === 'dark'
                      ? 'bg-slate-800 text-white shadow-xs font-extrabold'
                      : isContrast
                      ? 'text-yellow-300 hover:bg-yellow-400 hover:text-black'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                  title="Tema Escuro"
                >
                  <Moon size={14} className={theme === 'dark' ? 'text-blue-400' : ''} />
                  <span>Escuro</span>
                </button>

                <button
                  onClick={() => setTheme('contrast')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                    theme === 'contrast'
                      ? 'bg-yellow-400 text-black font-extrabold shadow-sm'
                      : isLight
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-yellow-400 hover:text-yellow-300'
                  }`}
                  title="Alto Contraste (Acessibilidade)"
                >
                  <Zap size={14} className={theme === 'contrast' ? 'text-black' : 'text-yellow-400'} />
                  <span>Alto Contraste</span>
                </button>
              </div>

              <div className={`h-5 w-px ${isContrast ? 'bg-yellow-400' : isLight ? 'bg-slate-200' : 'bg-slate-800'}`}></div>

              <Link
                to="/"
                target="_blank"
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 border ${
                  isContrast 
                    ? 'bg-black text-yellow-300 border-yellow-400 hover:bg-yellow-400 hover:text-black' 
                    : isLight 
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700'
                }`}
              >
                <ExternalLink size={14} />
                <span>Abrir Portal FPLP</span>
              </Link>
              
              <Link
                to="/dashboard"
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 border ${
                  isContrast 
                    ? 'bg-yellow-400 text-black font-extrabold border-white hover:bg-yellow-300' 
                    : 'bg-fplp-blue/20 hover:bg-fplp-blue/30 text-blue-400 hover:text-blue-300 border-blue-500/30'
                }`}
              >
                <UserCheck size={14} />
                <span>Painel Paratleta</span>
              </Link>

              <button
                onClick={() => setActiveTab('contato')}
                className={`relative p-2 rounded-lg transition-colors ${
                  isContrast 
                    ? 'bg-black text-yellow-300 border border-yellow-400 hover:bg-yellow-400 hover:text-black' 
                    : isLight 
                    ? 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200' 
                    : 'text-slate-400 hover:text-white bg-slate-800 rounded-lg hover:bg-slate-700'
                }`}
                title="Mensagens & Ouvidoria"
              >
                <Bell size={16} />
                {unreadMessagesCount > 0 && (
                  <span className={`absolute -top-1 -right-1 w-4 h-4 text-white font-extrabold text-[9px] rounded-full flex items-center justify-center ${
                    isContrast ? 'bg-yellow-400 text-black border border-black' : 'bg-fplp-red'
                  }`}>
                    {unreadMessagesCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Page Content Body */}
          <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
            {!cmsLoading && !cmsReady && (
              <div className={`mb-4 rounded-xl border px-4 py-3 text-sm ${
                isContrast
                  ? 'border-yellow-400 bg-black text-yellow-300'
                  : isLight
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
              }`}>
                Não foi possível sincronizar o CMS com o Supabase. Alterações podem não persistir até a conexão ser restabelecida.
              </div>
            )}
            {user?.email && (
              <div className={`mb-4 text-xs ${isContrast ? 'text-yellow-300/80' : isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                Sessão admin: <span className="font-semibold">{user.email}</span>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
