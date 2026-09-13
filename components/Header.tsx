
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, LOGO_URL } from '../constants';
import { Menu, X, ChevronDown, Search, BarChart2, Calendar, Facebook, Instagram, Twitter, Youtube, Linkedin, ArrowRight, Shield, Award, Flame, MessageCircle, Globe } from 'lucide-react';
import { useAdminData } from '../context/AdminDataContext';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const [showSearch, setShowSearch] = useState(false);
  const navigate = useNavigate();
  const { socialLinks } = useAdminData();

  const getSocialIcon = (platform: string, size = 12) => {
    switch (platform) {
      case 'instagram': return <Instagram size={size} />;
      case 'facebook': return <Facebook size={size} fill="currentColor" />;
      case 'youtube': return <Youtube size={size} />;
      case 'whatsapp': return <MessageCircle size={size} />;
      case 'twitter': return <Twitter size={size} fill="currentColor" />;
      case 'tiktok': return <span className="font-bold text-[9px] tracking-tight">TIK</span>;
      case 'linkedin': return <Linkedin size={size} fill="currentColor" />;
      default: return <Globe size={size} />;
    }
  };

  const headerSocials = socialLinks.filter(s => s.isActive && s.showInHeader);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobileAccordion = (label: string) => {
    setMobileExpanded(prev => ({
      ...prev,
      [label]: !prev[label]
    }));
  };

  const handleSearchClick = () => setShowSearch(true);
  const handleRankingClick = () => navigate({ pathname: '/competicoes', hash: 'rankings' });
  const handleCalendarClick = () => navigate('/competicoes');
  const handleLoginClick = () => {
    setIsMobileMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black text-white border-b border-white/10 shadow-lg">
      {/* Search Modal */}
      {showSearch && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
          <button onClick={() => setShowSearch(false)} className="absolute top-10 right-10 text-white hover:text-fplp-red transition-colors"><X size={40} /></button>
          <div className="w-full max-w-3xl animate-in zoom-in duration-300">
             <h2 className="text-4xl font-oswald font-bold uppercase mb-8 text-center">Pesquisar no Portal</h2>
             <div className="relative">
                <input type="text" placeholder="Competições, Atletas, Modalidades..." className="w-full bg-white/10 border-b-2 border-white py-4 px-2 text-2xl focus:outline-none" autoFocus />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50" size={32} />
             </div>
          </div>
        </div>
      )}

      {/* Social Top Bar */}
      <div className="bg-black/50 py-1 hidden md:block border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-end items-center space-x-2.5">
          {headerSocials.map(social => (
            <a 
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              title={`${social.label} (${social.handle})`}
              className="hover:text-fplp-red transition-colors bg-white/10 hover:bg-fplp-red p-1.5 rounded-full text-white flex items-center justify-center"
            >
              {getSocialIcon(social.platform, 12)}
            </a>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex justify-between items-center h-20 md:h-24">
        <Link to="/" className="flex items-center space-x-3 shrink-0 py-2 group mr-2 xl:mr-4">
          {/* Logo colorida da FPLP - Aumentada em 50% */}
          <img 
            src={LOGO_URL} 
            alt="FPLP Logo" 
            referrerPolicy="no-referrer"
            className="h-14 md:h-20 lg:h-22 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
          />
        </Link>

        {/* Desktop Menu - Street Fighter Inspired with Glowing Pulse Dot, Lift, & Smooth Micro-interactions */}
        <ul className="hidden xl:flex items-center space-x-1.5 2xl:space-x-4 h-full">
          {NAV_ITEMS.map((item) => (
            <li 
              key={item.label} 
              className="relative group h-full flex items-center"
              onMouseEnter={() => setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link 
                to={item.path} 
                className="relative text-[10.5px] 2xl:text-[11.5px] font-extrabold text-white/85 group-hover:text-white transition-all duration-300 flex items-center uppercase tracking-[0.06em] 2xl:tracking-[0.12em] py-2 px-2 2xl:px-3 rounded group-hover:bg-white/[0.04] whitespace-nowrap"
              >
                {/* Glowing neon pulse dot indicator inspired by Street Fighter UI */}
                <span className="relative flex h-1.5 w-1.5 2xl:h-2 2xl:w-2 mr-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 2xl:h-2 2xl:w-2 bg-fplp-red shadow-[0_0_8px_#ff1e1e]"></span>
                </span>

                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.4)] whitespace-nowrap">
                  {item.label}
                </span>

                {item.children && (
                  <ChevronDown 
                    size={11} 
                    className="ml-1 opacity-60 transition-transform duration-300 group-hover:rotate-180 group-hover:text-fplp-red group-hover:opacity-100 shrink-0" 
                  />
                )}

                {/* Bottom Neon Accent Bar */}
                <span className="absolute bottom-0 left-1.5 right-1.5 h-[2px] bg-gradient-to-r from-fplp-red via-red-500 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center shadow-[0_0_8px_rgba(211,47,47,0.8)]"></span>
              </Link>

              {item.children && activeDropdown === item.label && (
                <div className="absolute top-full left-0 w-max min-w-[170px] bg-black/95 backdrop-blur-md border border-white/15 shadow-[0_15px_30px_rgba(0,0,0,0.8)] py-2 border-t-2 border-fplp-red animate-in fade-in slide-in-from-top-2 duration-200 z-50 rounded-b-sm">
                  {item.children.map((child) => (
                    <Link 
                      key={child.label} 
                      to={child.path} 
                      className="block px-5 py-2.5 text-[10px] 2xl:text-[10.5px] font-bold text-white/70 hover:bg-white/10 hover:text-white uppercase tracking-wider flex items-center justify-between group/item whitespace-nowrap transition-all duration-200"
                    >
                      <span className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-fplp-red mr-2 opacity-0 group-hover/item:opacity-100 transition-opacity shadow-[0_0_6px_#ff0033]"></span>
                        {child.label}
                      </span>
                      <ArrowRight size={11} className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all ml-3 text-fplp-red" />
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Icons Area & Auth Buttons - With High-energy Micro-interactions */}
        <div className="flex items-center gap-2 2xl:gap-4 shrink-0">
          
          {/* Auth Buttons - Positioned with comfortable distance */}
          <div className="hidden lg:flex items-center gap-2 2xl:gap-3 border-r border-white/15 pr-3 2xl:pr-4">
            <button 
              onClick={handleLoginClick} 
              className="text-[10px] font-extrabold uppercase text-white/80 hover:text-white transition-all tracking-wider px-2.5 py-1.5 rounded hover:bg-white/5 hover:scale-105 duration-200 whitespace-nowrap"
            >
              Entrar
            </button>
            <button 
              onClick={() => navigate('/cadastro')} 
              className="relative group overflow-hidden bg-fplp-red text-white px-4 2xl:px-5 py-2 rounded text-[9.5px] 2xl:text-[10px] font-black uppercase tracking-wider shadow-md hover:shadow-[0_0_15px_rgba(211,47,47,0.6)] transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              <span className="relative z-10">Cadastre-se</span>
              <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
          </div>
          
          <div className="flex items-center gap-1.5 2xl:gap-2 text-white/80">
            <button 
              onClick={handleRankingClick} 
              title="Rankings" 
              className="p-1.5 2xl:p-2 rounded-full hover:bg-white/10 hover:text-fplp-red hover:scale-110 transition-all duration-200"
            >
              <BarChart2 size={18} />
            </button>
            <button 
              onClick={handleSearchClick} 
              title="Buscar" 
              className="p-1.5 2xl:p-2 rounded-full hover:bg-white/10 hover:text-fplp-red hover:scale-110 transition-all duration-200"
            >
              <Search size={18} />
            </button>
            <button 
              onClick={handleCalendarClick} 
              title="Calendário" 
              className="p-1.5 2xl:p-2 rounded-full hover:bg-white/10 hover:text-fplp-red hover:scale-110 transition-all duration-200"
            >
              <Calendar size={18} />
            </button>
          </div>
          <button className="text-white hover:text-fplp-red xl:hidden p-2" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Fullscreen Overlay (100% viewport, no scrollbars) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 w-full h-full bg-[#0B0C10] text-white z-[100] flex flex-col justify-between overflow-y-auto no-scrollbar animate-in fade-in duration-200">
          
          {/* Mobile Top Header */}
          <div className="px-6 py-4 flex justify-between items-center border-b border-white/10 bg-black/90 backdrop-blur-md shrink-0">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-2">
              <img 
                src={LOGO_URL} 
                className="h-14 w-auto object-contain drop-shadow" 
                alt="FPLP" 
                referrerPolicy="no-referrer" 
              />
              <div className="flex flex-col">
                <span className="font-oswald font-black text-base uppercase leading-none tracking-tight text-white">
                  FPLP <span className="text-fplp-red">PARÁ</span>
                </span>
                <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                  Federação Oficial
                </span>
              </div>
            </Link>

            <div className="flex items-center space-x-3">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); handleRankingClick(); }} 
                className="p-2 rounded-full bg-white/5 text-gray-300 hover:text-white"
                title="Rankings"
              >
                <BarChart2 size={18} />
              </button>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); handleSearchClick(); }} 
                className="p-2 rounded-full bg-white/5 text-gray-300 hover:text-white"
                title="Pesquisar"
              >
                <Search size={18} />
              </button>
              <button 
                onClick={toggleMobileMenu} 
                className="p-2 rounded-full bg-white/10 hover:bg-fplp-red text-white transition-all shadow-md"
                aria-label="Fechar menu"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Navigation Items (Interactive Accordion, zero visible scrollbar) */}
          <div className="flex-grow py-4 px-4 sm:px-6 overflow-y-auto no-scrollbar">
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const isExpanded = Boolean(mobileExpanded[item.label]);

                return (
                  <li key={item.label} className="border-b border-white/5 pb-1">
                    {hasChildren ? (
                      <div>
                        <button
                          onClick={() => toggleMobileAccordion(item.label)}
                          className={`w-full px-4 py-3 text-left font-oswald font-black text-base uppercase tracking-wider flex items-center justify-between rounded transition-all ${
                            isExpanded ? 'bg-white/10 text-fplp-red' : 'text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="flex items-center">
                            <span className={`w-1.5 h-1.5 rounded-full mr-2.5 transition-colors ${
                              isExpanded ? 'bg-fplp-red shadow-[0_0_8px_#ff0033]' : 'bg-white/30'
                            }`}></span>
                            {item.label}
                          </span>
                          <ChevronDown 
                            size={18} 
                            className={`transition-transform duration-300 text-gray-400 ${
                              isExpanded ? 'rotate-180 text-fplp-red' : ''
                            }`} 
                          />
                        </button>

                        {isExpanded && item.children && (
                          <div className="mt-1 ml-4 pl-3 border-l-2 border-fplp-red/50 space-y-1 py-1 bg-white/[0.02] rounded">
                            {item.children.map((child) => (
                              <Link 
                                key={child.label} 
                                to={child.path} 
                                className="block px-3 py-2.5 text-xs font-bold text-gray-300 hover:text-white hover:bg-white/5 rounded uppercase tracking-wider transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link 
                        to={item.path} 
                        className="block px-4 py-3 font-oswald font-black text-base text-white uppercase tracking-wider hover:text-fplp-red hover:bg-white/5 rounded transition-all flex items-center justify-between"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-white/30 mr-2.5"></span>
                          {item.label}
                        </span>
                        <ArrowRight size={14} className="text-gray-500" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Quick Action Buttons */}
            <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
              <button 
                onClick={handleLoginClick} 
                className="w-full text-center py-3 text-xs font-black uppercase tracking-wider text-white border border-white/30 rounded hover:bg-white/10 transition-all shadow-sm"
              >
                Entrar
              </button>
              <button 
                onClick={() => { setIsMobileMenuOpen(false); navigate('/cadastro'); }} 
                className="w-full text-center py-3 text-xs font-black uppercase tracking-wider bg-fplp-red hover:bg-fplp-red-600 text-white rounded transition-all shadow-md"
              >
                Cadastre-se
              </button>
            </div>
          </div>

          {/* Mobile Footer Area with Socials */}
          <div className="p-5 border-t border-white/10 bg-black/90 shrink-0 flex items-center justify-between">
            <div>
              <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Siga a FPLP</h4>
              <p className="text-[8px] text-gray-500 uppercase mt-0.5">Pará em Ação</p>
            </div>
            <div className="flex space-x-2.5 text-white/70">
              {headerSocials.slice(0, 4).map(social => (
                <a 
                  key={social.id} 
                  href={social.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  title={social.label}
                  className="p-2 bg-white/5 rounded-full hover:text-fplp-red transition-colors flex items-center justify-center"
                >
                  {getSocialIcon(social.platform, 15)}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
