export type AdminThemeMode = 'light' | 'dark' | 'contrast';

export interface AdminThemeConfig {
  isLight: boolean;
  isDark: boolean;
  isContrast: boolean;
  
  // Containers & Cards
  pageBg: string;
  cardBg: string;
  cardSubtleBg: string;
  modalBg: string;
  
  // Borders
  border: string;
  borderSubtle: string;
  
  // Typography
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textAccent: string;
  
  // Inputs & Controls
  inputBg: string;
  selectBg: string;
  
  // Tables
  tableHeader: string;
  tableRow: string;
  tableRowHover: string;
  
  // Buttons
  btnPrimary: string;
  btnSecondary: string;
  btnDanger: string;
  btnOutline: string;
  
  // Badges
  badgeNeutral: string;
  badgeSuccess: string;
  badgeWarning: string;
  badgeInfo: string;
}

export const getAdminTheme = (theme: AdminThemeMode = 'light'): AdminThemeConfig => {
  const isLight = theme === 'light';
  const isContrast = theme === 'contrast';
  const isDark = theme === 'dark';

  if (isContrast) {
    return {
      isLight: false,
      isDark: false,
      isContrast: true,
      pageBg: 'bg-black text-yellow-300',
      cardBg: 'bg-black border-2 border-yellow-400 text-yellow-300',
      cardSubtleBg: 'bg-black border border-yellow-400/80 text-yellow-300',
      modalBg: 'bg-black border-2 border-yellow-400 text-yellow-300',
      border: 'border-yellow-400',
      borderSubtle: 'border-yellow-400/60',
      textPrimary: 'text-yellow-300 font-bold',
      textSecondary: 'text-white',
      textMuted: 'text-yellow-400/90 font-medium',
      textAccent: 'text-yellow-300',
      inputBg: 'bg-black border-2 border-yellow-400 text-yellow-300 placeholder:text-yellow-500 focus:ring-2 focus:ring-yellow-400',
      selectBg: 'bg-black border-2 border-yellow-400 text-yellow-300',
      tableHeader: 'bg-black text-yellow-300 border-b-2 border-yellow-400 font-bold',
      tableRow: 'bg-black text-yellow-300 border-b border-yellow-400/40',
      tableRowHover: 'hover:bg-yellow-400/20',
      btnPrimary: 'bg-yellow-400 text-black font-extrabold border-2 border-white hover:bg-yellow-300',
      btnSecondary: 'bg-black text-yellow-300 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black font-bold',
      btnDanger: 'bg-red-600 text-white font-extrabold border-2 border-white hover:bg-red-700',
      btnOutline: 'bg-transparent text-yellow-300 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black',
      badgeNeutral: 'bg-black text-yellow-300 border border-yellow-400',
      badgeSuccess: 'bg-black text-yellow-400 border border-yellow-400 font-bold',
      badgeWarning: 'bg-black text-white border border-white font-bold',
      badgeInfo: 'bg-black text-yellow-300 border border-yellow-400 font-bold',
    };
  }

  if (isDark) {
    return {
      isLight: false,
      isDark: true,
      isContrast: false,
      pageBg: 'bg-slate-950 text-slate-100',
      cardBg: 'bg-slate-900 border border-slate-800 text-slate-100 shadow-md',
      cardSubtleBg: 'bg-slate-800/60 border border-slate-700/60 text-slate-200',
      modalBg: 'bg-slate-900 border border-slate-700 text-white shadow-2xl',
      border: 'border-slate-800',
      borderSubtle: 'border-slate-800/80',
      textPrimary: 'text-white font-bold',
      textSecondary: 'text-slate-300',
      textMuted: 'text-slate-400',
      textAccent: 'text-red-400',
      inputBg: 'bg-slate-950 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-red-500/30 focus:border-red-500',
      selectBg: 'bg-slate-950 border border-slate-700 text-white',
      tableHeader: 'bg-slate-950 text-slate-200 border-b border-slate-800 font-semibold',
      tableRow: 'bg-slate-900/80 text-slate-200 border-b border-slate-800/60',
      tableRowHover: 'hover:bg-slate-800/60',
      btnPrimary: 'bg-fplp-red text-white hover:bg-fplp-red-600 shadow-sm shadow-red-900/30 font-bold',
      btnSecondary: 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 font-semibold',
      btnDanger: 'bg-rose-950/60 text-rose-300 hover:bg-rose-900/80 border border-rose-800/60 font-semibold',
      btnOutline: 'bg-transparent text-slate-300 border border-slate-700 hover:bg-slate-800 hover:text-white',
      badgeNeutral: 'bg-slate-800 text-slate-300 border border-slate-700',
      badgeSuccess: 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/60',
      badgeWarning: 'bg-amber-950/60 text-amber-300 border border-amber-800/60',
      badgeInfo: 'bg-fplp-blue/20 text-blue-300 border border-fplp-blue/40',
    };
  }

  // Light Mode (Default)
  return {
    isLight: true,
    isDark: false,
    isContrast: false,
    pageBg: 'bg-slate-50 text-slate-900',
    cardBg: 'bg-white border border-slate-200 text-slate-900 shadow-xs',
    cardSubtleBg: 'bg-slate-50 border border-slate-200/80 text-slate-800',
    modalBg: 'bg-white border border-slate-200 text-slate-900 shadow-xl',
    border: 'border-slate-200',
    borderSubtle: 'border-slate-100',
    textPrimary: 'text-slate-900 font-bold',
    textSecondary: 'text-slate-600',
    textMuted: 'text-slate-400',
    textAccent: 'text-fplp-red',
    inputBg: 'bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-fplp-red/20 focus:border-fplp-red',
    selectBg: 'bg-white border border-slate-300 text-slate-900',
    tableHeader: 'bg-slate-50 text-slate-700 border-b border-slate-200 font-semibold',
    tableRow: 'bg-white text-slate-900 border-b border-slate-100',
    tableRowHover: 'hover:bg-slate-50/80',
    btnPrimary: 'bg-fplp-red text-white hover:bg-fplp-red-600 shadow-xs font-bold',
    btnSecondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300 font-semibold',
    btnDanger: 'bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 font-semibold',
    btnOutline: 'bg-transparent text-slate-700 border border-slate-300 hover:bg-slate-50',
    badgeNeutral: 'bg-slate-100 text-slate-700 border border-slate-200',
    badgeSuccess: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    badgeWarning: 'bg-amber-50 text-amber-700 border border-amber-200',
    badgeInfo: 'bg-fplp-blue/10 text-fplp-blue border border-fplp-blue/20',
  };
};
