import React, { useState } from 'react';
import { 
  Bell, 
  Menu, 
  QrCode, 
  LogOut, 
  ChevronDown, 
  User, 
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AthleteData } from '../../data/mockAthleteData';

interface DashboardHeaderProps {
  athlete: AthleteData;
  onOpenCardModal: () => void;
  onOpenVLibras: () => void;
  onToggleSidebarMobile: () => void;
  isSidebarCollapsed?: boolean;
  onToggleCollapseSidebar?: () => void;
  unreadNotificationsCount: number;
  onNavigateTab: (tabId: string) => void;
  theme: 'light' | 'dark' | 'contrast';
  setTheme: (t: 'light' | 'dark' | 'contrast') => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  athlete,
  onOpenCardModal,
  onOpenVLibras,
  onToggleSidebarMobile,
  isSidebarCollapsed = false,
  onToggleCollapseSidebar,
  unreadNotificationsCount,
  onNavigateTab,
  theme,
  setTheme
}) => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <header className={`sticky top-0 z-30 w-full border-b transition-colors ${
      theme === 'contrast' 
        ? 'bg-black border-yellow-400 text-yellow-300' 
        : theme === 'dark'
          ? 'bg-[#080d1a]/95 backdrop-blur-md border-white/10 text-white'
          : 'bg-white/95 backdrop-blur-md border-slate-200 text-slate-900 shadow-xs'
    }`}>
      <div className="px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
        
        {/* Left Side: Desktop Collapse Toggle + Mobile Menu + Title (No Logo) */}
        <div className="flex items-center space-x-2 sm:space-x-3.5">
          {/* Mobile Sidebar Menu Button */}
          <button
            onClick={onToggleSidebarMobile}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              theme === 'contrast'
                ? 'text-yellow-400 hover:bg-neutral-900'
                : theme === 'dark'
                  ? 'text-gray-300 hover:bg-white/10'
                  : 'text-slate-700 hover:bg-slate-100'
            }`}
            title="Abrir Menu Lateral"
            aria-label="Abrir Menu Lateral"
          >
            <Menu size={20} />
          </button>

          {/* Desktop Sidebar Collapse / Expand Toggle Button */}
          {onToggleCollapseSidebar && (
            <button
              onClick={onToggleCollapseSidebar}
              className={`hidden lg:flex items-center justify-center p-2 rounded-xl transition-all ${
                theme === 'contrast'
                  ? 'bg-yellow-400 text-black hover:bg-yellow-300 font-black'
                  : theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white border border-white/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 shadow-2xs'
              }`}
              title={isSidebarCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
              aria-label={isSidebarCollapsed ? 'Expandir menu lateral' : 'Recolher menu lateral'}
            >
              {isSidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
          )}

          <div className="flex flex-col">
            <span className={`font-oswald font-black text-xs sm:text-sm uppercase tracking-wider block leading-tight ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}>
              Área do Paratleta
            </span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">
              Temporada Oficial 2026
            </span>
          </div>
        </div>

        {/* Right Side Tools: QR Code Digital Card + Notifications Bell + Profile */}
        <div className="flex items-center space-x-1.5 sm:space-x-2.5">
          
          {/* Quick Digital Card Trigger beside Notification Bell */}
          <button
            onClick={onOpenCardModal}
            className={`flex items-center space-x-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
              theme === 'contrast'
                ? 'bg-yellow-400 text-black font-black'
                : theme === 'dark'
                  ? 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30'
                  : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
            }`}
            title="Abrir Carteira Digital de Paratleta (QR Code)"
            aria-label="Abrir Carteira Digital de Paratleta"
          >
            <QrCode size={18} className={theme === 'light' ? 'text-blue-600' : 'text-blue-400'} />
            <span className="hidden sm:inline">Carteirinha</span>
          </button>

          {/* Notifications Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              className={`p-2 rounded-xl relative transition-colors ${
                theme === 'contrast'
                  ? 'text-yellow-300 hover:bg-neutral-900'
                  : theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              aria-label="Ver Notificações"
            >
              <Bell size={18} />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-fplp-red rounded-full ring-2 ring-white dark:ring-[#080d1a] animate-pulse"></span>
              )}
            </button>

            {showNotifDropdown && (
              <div className={`absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 ${
                theme === 'contrast'
                  ? 'bg-black border-yellow-400 text-yellow-300'
                  : theme === 'dark'
                    ? 'bg-[#090e1c] border-white/15 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div className={`flex items-center justify-between pb-2.5 border-b mb-3 ${
                  theme === 'dark' ? 'border-white/10' : 'border-slate-200'
                }`}>
                  <h4 className="text-xs font-black uppercase tracking-wider">Notificações</h4>
                  <button 
                    onClick={() => {
                      setShowNotifDropdown(false);
                      onNavigateTab('configuracoes');
                    }}
                    className="text-[10px] text-fplp-red hover:underline font-bold uppercase"
                  >
                    Ver Todas
                  </button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {athlete.notifications.slice(0, 3).map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => {
                        setShowNotifDropdown(false);
                        onNavigateTab('configuracoes');
                      }}
                      className={`p-2.5 rounded-xl cursor-pointer transition-colors text-xs ${
                        theme === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      <strong className="block text-[11px] leading-tight font-bold">{n.title}</strong>
                      <span className="text-[9px] text-slate-400 mt-1 block">{n.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className={`flex items-center space-x-2 p-1.5 rounded-xl border transition-all text-left ${
                theme === 'contrast'
                  ? 'border-yellow-400 text-yellow-300'
                  : theme === 'dark'
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
              }`}
              aria-expanded={showProfileMenu}
            >
              <img 
                src={athlete.photoUrl} 
                alt={athlete.name} 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover border border-fplp-red"
              />
              <div className="hidden lg:block text-left">
                <span className="text-xs font-bold block leading-tight truncate max-w-[120px]">
                  {athlete.name.split(' ')[0]}
                </span>
                <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 font-bold block">
                  Ativo 2026
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            {showProfileMenu && (
              <div className={`absolute right-0 mt-2 w-56 rounded-2xl border shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 text-xs ${
                theme === 'contrast'
                  ? 'bg-black border-yellow-400 text-yellow-300'
                  : theme === 'dark'
                    ? 'bg-[#090e1c] border-white/15 text-white'
                    : 'bg-white border-slate-200 text-slate-900'
              }`}>
                <div className={`p-3 border-b mb-1 ${theme === 'dark' ? 'border-white/10' : 'border-slate-100'}`}>
                  <strong className="block text-xs truncate font-bold">{athlete.name}</strong>
                  <span className="text-[10px] font-mono text-slate-400">{athlete.federationCode}</span>
                </div>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigateTab('perfil');
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-left flex items-center space-x-2 transition-colors ${
                    theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <User size={14} />
                  <span>Meu Perfil &amp; Rankings</span>
                </button>

                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onOpenCardModal();
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-left flex items-center space-x-2 transition-colors ${
                    theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <QrCode size={14} />
                  <span>Carteira Digital</span>
                </button>

                <Link
                  to="/"
                  className={`w-full px-3 py-2 rounded-xl text-left flex items-center space-x-2 transition-colors ${
                    theme === 'dark' ? 'hover:bg-white/10 text-gray-300' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <ExternalLink size={14} />
                  <span>Site Institucional FPLP</span>
                </Link>

                <div className={`my-1 border-t ${theme === 'dark' ? 'border-white/10' : 'border-slate-100'}`}></div>

                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 rounded-xl text-left hover:bg-red-500/10 text-fplp-red flex items-center space-x-2 font-bold transition-colors"
                >
                  <LogOut size={14} />
                  <span>Sair da Conta</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
