import React from 'react';
import { 
  LayoutDashboard, 
  Stethoscope, 
  CalendarDays, 
  CreditCard, 
  Settings
} from 'lucide-react';

interface DashboardBottomNavProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  unreadCount: number;
  theme: 'light' | 'dark' | 'contrast';
}

export const DashboardBottomNav: React.FC<DashboardBottomNavProps> = ({
  activeTab,
  onSelectTab,
  unreadCount,
  theme
}) => {
  const NAV_ITEMS = [
    { id: 'visao-geral', label: 'Início', icon: LayoutDashboard },
    { id: 'medico', label: 'Médico', icon: Stethoscope },
    { id: 'eventos', label: 'Lutas', icon: CalendarDays },
    { id: 'financeiro', label: 'Financeiro', icon: CreditCard },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: unreadCount > 0 ? unreadCount : undefined },
  ];

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t backdrop-blur-lg transition-all duration-200 ${
        theme === 'contrast'
          ? 'bg-black border-yellow-400 text-yellow-300'
          : theme === 'dark'
            ? 'bg-[#080d1a]/95 border-white/10 text-white'
            : 'bg-white/95 border-slate-200 text-slate-700 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]'
      }`}
      role="navigation"
      aria-label="Navegação Inferior Mobile e Tablet"
    >
      <div className="max-w-xl mx-auto px-2 py-1.5 flex items-center justify-around relative">
        
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex-1 min-w-0 flex items-center justify-center py-2.5 px-2 rounded-2xl transition-all relative ${
                isActive
                  ? theme === 'contrast'
                    ? 'bg-yellow-400 text-black font-black'
                    : theme === 'dark'
                      ? 'bg-fplp-red text-white shadow-md'
                      : 'bg-fplp-red/10 text-fplp-red'
                  : theme === 'contrast'
                    ? 'text-yellow-400/70 hover:text-yellow-300'
                    : theme === 'dark'
                      ? 'text-gray-400 hover:text-white hover:bg-white/5'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active Indicator Top Pill */}
              {isActive && (
                <span className={`absolute top-0 w-8 h-1 rounded-full ${
                  theme === 'contrast'
                    ? 'bg-black'
                    : 'bg-fplp-red'
                }`} />
              )}

              <div className="relative flex items-center justify-center">
                <div className={`p-1 rounded-lg transition-transform ${
                  isActive ? 'scale-115' : ''
                }`}>
                  <Icon size={22} className={isActive && theme === 'light' ? 'text-fplp-red' : ''} />
                </div>

                {item.badge && (
                  <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 rounded-full bg-fplp-red text-white text-[9px] font-black leading-none animate-pulse ring-2 ring-white">
                    {item.badge}
                  </span>
                )}
              </div>
            </button>
          );
        })}

      </div>
    </div>
  );
};
