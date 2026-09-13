import React from 'react';
import { 
  LayoutDashboard, 
  Trophy, 
  Stethoscope, 
  CalendarDays, 
  CreditCard, 
  Settings, 
  QrCode, 
  ExternalLink, 
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LOGO_URL } from '../../constants';

interface DashboardSidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenCardModal: () => void;
  onOpenVLibras: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  unreadCount: number;
  theme: 'light' | 'dark' | 'contrast';
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpenMobile,
  onCloseMobile,
  onOpenCardModal,
  isCollapsed = false,
  onToggleCollapse,
  unreadCount,
  theme
}) => {
  const MENU_ITEMS = [
    { id: 'visao-geral', label: 'Visão Geral', icon: LayoutDashboard, desc: 'Resumo e atalhos' },
    { id: 'perfil', label: 'Perfil & Rankings', icon: Trophy, desc: 'Pontuação e medalhas' },
    { id: 'medico', label: 'Médico & Laudos', icon: Stethoscope, desc: 'Classificação Funcional' },
    { id: 'eventos', label: 'Competições', icon: CalendarDays, desc: 'Inscrições em 1 clique' },
    { id: 'financeiro', label: 'Financeiro & Bolsas', icon: CreditCard, desc: 'Anuidade e PIX' },
    { id: 'configuracoes', label: 'Configurações & Suporte', icon: Settings, desc: 'Acessibilidade, temas e FAQ', badge: unreadCount > 0 ? unreadCount : undefined },
  ];

  const handleItemClick = (id: string) => {
    onSelectTab(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden animate-in fade-in"
        />
      )}

      {/* Sidebar Content */}
      <aside className={`fixed top-0 bottom-0 left-0 z-40 transition-all duration-300 flex flex-col justify-between border-r ${
        isOpenMobile 
          ? 'translate-x-0 w-72' 
          : `-translate-x-full lg:translate-x-0 ${isCollapsed ? 'lg:w-20' : 'lg:w-72'}`
      } ${
        theme === 'contrast' 
          ? 'bg-black border-yellow-400 text-yellow-300' 
          : theme === 'dark'
            ? 'bg-[#060a14] border-white/10 text-white'
            : 'bg-white border-slate-200 text-slate-900 shadow-xs'
      }`}>
        
        {/* Top Info */}
        <div className={`p-4 sm:p-5 space-y-4 ${isCollapsed ? 'lg:px-2.5' : ''}`}>
          <div className={`flex items-center ${isCollapsed ? 'lg:justify-center' : 'justify-between'}`}>
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-2.5 min-w-0'}`}>
              <img 
                src={LOGO_URL} 
                alt="Logo FPLP" 
                className="h-7 sm:h-8 w-auto max-w-[32px] sm:max-w-[36px] object-contain shrink-0 drop-shadow-xs" 
                referrerPolicy="no-referrer"
              />
              {!isCollapsed && (
                <span className={`font-oswald font-black text-xs sm:text-sm uppercase tracking-widest truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}>
                  FPLP • PARADESPORTO
                </span>
              )}
            </div>
            <button 
              onClick={onCloseMobile}
              className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              aria-label="Fechar menu lateral"
            >
              ✕
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2" role="navigation" aria-label="Menu Principal do Paratleta">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full rounded-2xl text-left transition-all flex items-center relative group ${
                    isCollapsed ? 'lg:justify-center lg:p-2.5' : 'p-3 justify-between'
                  } ${
                    isActive
                      ? 'bg-fplp-red text-white font-bold shadow-md shadow-red-950/20'
                      : theme === 'contrast'
                        ? 'text-yellow-300 hover:bg-neutral-900'
                        : theme === 'dark'
                          ? 'text-gray-400 hover:text-white hover:bg-white/5'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                  title={isCollapsed ? `${item.label} - ${item.desc}` : undefined}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <div className={`flex items-center ${isCollapsed ? 'lg:justify-center' : 'space-x-3'}`}>
                    <div className={`p-2 rounded-xl transition-colors relative ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : theme === 'dark'
                          ? 'bg-white/5 text-gray-400 group-hover:text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:text-slate-900'
                    }`}>
                      <Icon size={19} />
                      {isCollapsed && item.badge && (
                        <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full bg-fplp-red text-white text-[9px] font-black ring-2 ring-white">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    
                    {!isCollapsed && (
                      <div className="min-w-0">
                        <span className="text-xs font-bold block leading-none truncate">{item.label}</span>
                        <span className={`text-[10px] block mt-0.5 truncate ${
                          isActive ? 'text-white/80' : theme === 'dark' ? 'text-gray-500' : 'text-slate-400'
                        }`}>
                          {item.desc}
                        </span>
                      </div>
                    )}
                  </div>

                  {!isCollapsed && item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-fplp-blue text-white text-[10px] font-black shrink-0">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className={`p-4 border-t space-y-2.5 ${
          theme === 'dark' ? 'border-white/10 bg-black/40' : 'border-slate-200 bg-slate-50'
        } ${isCollapsed ? 'lg:px-2.5' : ''}`}>
          
          <button
            onClick={() => {
              onOpenCardModal();
              onCloseMobile();
            }}
            className={`w-full rounded-2xl border flex items-center text-xs font-bold transition-all ${
              isCollapsed ? 'lg:justify-center lg:p-2.5' : 'p-3 justify-between'
            } ${
              theme === 'contrast'
                ? 'bg-black text-yellow-300 border-yellow-400 hover:bg-neutral-900'
                : theme === 'dark'
                  ? 'bg-blue-950/40 border-blue-500/30 text-blue-300 hover:bg-blue-900/40'
                  : 'bg-blue-50 border-blue-200 text-blue-800 hover:bg-blue-100'
            }`}
            title="Carteira Digital 2026"
            aria-label="Abrir Carteira Digital 2026"
          >
            <div className={`flex items-center ${isCollapsed ? 'lg:justify-center' : 'space-x-2.5'}`}>
              <QrCode size={18} className="text-blue-500 shrink-0" />
              {!isCollapsed && <span>Carteira Digital</span>}
            </div>
            {!isCollapsed && <ChevronRight size={14} className="opacity-60" />}
          </button>

          {/* Desktop Collapse / Expand Button - Icon Only */}
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className={`hidden lg:flex w-full items-center justify-center p-2.5 rounded-xl text-xs font-bold transition-all ${
                theme === 'contrast'
                  ? 'text-yellow-300 hover:bg-neutral-900 border border-yellow-400/40'
                  : theme === 'dark'
                    ? 'hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                    : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200/80 shadow-2xs'
              }`}
              title={isCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
              aria-label={isCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
            >
              {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          )}

          <Link
            to="/"
            className={`w-full rounded-xl flex items-center text-xs transition-colors ${
              isCollapsed ? 'lg:justify-center lg:p-2.5' : 'p-2 justify-between'
            } ${
              theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Voltar ao Portal Principal"
          >
            <span className="flex items-center space-x-2">
              <ExternalLink size={14} className="shrink-0" />
              {!isCollapsed && <span className="truncate">Portal Principal</span>}
            </span>
          </Link>

        </div>

      </aside>
    </>
  );
};
