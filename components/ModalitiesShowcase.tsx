import React, { useState, useRef, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Shield, Award, Flame, ArrowUpRight, Zap, Trophy } from 'lucide-react';
import { useAdminData } from '../context/AdminDataContext';
import type { Modality } from '../types';

interface ModalityShowcaseItem {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  tagline: string;
  category: string;
  dateBadge: string;
  tourBadge: string;
  location: string;
  image: string;
  bottomStripTitle: string;
  bottomStripSub: string;
  accentColor: string;
  description: string;
  athletesCount: string;
  championships: string;
  isPara: boolean;
  edition: string;
}

const ACCENT_COLORS = ['#D32F2F', '#0D47A1', '#E65100', '#C2185B', '#F57C00', '#2E7D32', '#6A1B9A'];

const mapModalityToShowcase = (m: Modality, index: number): ModalityShowcaseItem => ({
  id: m.id,
  name: m.name.toUpperCase(),
  shortName: m.name,
  subtitle: m.isPara ? 'Modalidade oficial e paradesporto' : 'Modalidade oficial FPLP',
  tagline: `Circuito estadual ${m.name}`,
  category: m.isPara ? 'Inclusão • Alto Rendimento' : 'Alto Rendimento',
  dateBadge: 'Temporada 2026',
  tourBadge: 'FPLP PRO TOUR',
  edition: 'OFICIAL',
  location: 'Pará, Brasil',
  image: m.imageUrl || 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200',
  bottomStripTitle: `CIRCUITO ${m.name.toUpperCase()}`,
  bottomStripSub: m.description?.slice(0, 80) || 'Calendário oficial da federação',
  accentColor: ACCENT_COLORS[index % ACCENT_COLORS.length],
  description: m.description || `Modalidade ${m.name} administrada pela FPLP.`,
  athletesCount: m.isPara ? 'Paradesporto ativo' : 'Filiados FPLP',
  championships: 'Temporada oficial',
  isPara: m.isPara,
});

const ModalitiesShowcase: React.FC = () => {
  const { modalities, cmsLoading } = useAdminData();
  const modalityData = useMemo(
    () => modalities.map((m, i) => mapModalityToShowcase(m, i)),
    [modalities]
  );

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const filteredItems = activeFilter === 'all'
    ? modalityData
    : modalityData.filter(item => item.id === activeFilter);

  const handleFilterChange = (filterId: string) => {
    if (filterId === activeFilter) return;
    setIsLoading(true);
    setActiveFilter(filterId);
    setCurrentIndex(0);
    setTimeout(() => {
      setIsLoading(false);
    }, 250);
  };

  const handleNext = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 380, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -380, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#E8EBF2] text-gray-900 pt-14 pb-8 md:pt-16 md:pb-10 overflow-hidden border-t-2 border-gray-200">
      
      {/* High-Tech Slanted Background Patterns (Street Fighter / Capcom Style) */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#e1e6f0_25%,transparent_25%),linear-gradient(295deg,#e1e6f0_25%,transparent_25%)] bg-[size:3rem_3rem] opacity-40 pointer-events-none"></div>
      
      {/* Dynamic angled polygon stripes in background */}
      <div className="absolute -top-12 -left-20 w-[600px] h-64 bg-white/70 transform -skew-x-12 pointer-events-none shadow-sm"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 relative z-10">
        
        {/* Header Section with Fighting Game UI Aesthetics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 border-b-2 border-gray-300/80 pb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-red-600 to-orange-600 text-white font-extrabold text-[10px] uppercase tracking-widest shadow-md transform -skew-x-12">
                <span className="transform skew-x-12 flex items-center">
                  <Flame size={12} className="mr-1 animate-pulse text-yellow-300" /> CIRCUITO FPLP 2026
                </span>
              </span>
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-500">
                MODALIDADES OFICIAIS
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-black uppercase tracking-tight text-gray-900 flex items-center">
              MODALIDADES <span className="text-fplp-red ml-3 font-bold drop-shadow-sm">FPLP</span>
            </h2>
            <p className="text-xs md:text-sm text-gray-600 font-bold uppercase tracking-wider mt-1.5 max-w-2xl">
              Karatê, Judô, Jiu-Jitsu, Boxe e Wrestling em formato de alta performance e paradesporto.
            </p>
          </div>

          {/* Interactive Modality Filter Buttons (Slanted Pills with Micro-interactions) */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 items-center bg-white/90 p-1.5 rounded shadow-md border border-gray-300 backdrop-blur-md">
            <button
              onClick={() => handleFilterChange('all')}
              className={`px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-200 transform -skew-x-6 ${
                activeFilter === 'all'
                  ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-md scale-105'
                  : 'text-gray-700 hover:text-red-600 hover:bg-gray-100'
              }`}
            >
              <span className="inline-block transform skew-x-6">TODAS</span>
            </button>
            {modalityData.map((item) => (
              <button
                key={item.id}
                onClick={() => handleFilterChange(item.id)}
                className={`px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-200 transform -skew-x-6 ${
                  activeFilter === item.id
                    ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-md scale-105'
                    : 'text-gray-700 hover:text-red-600 hover:bg-gray-100'
                }`}
              >
                <span className="inline-block transform skew-x-6">{item.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Carousel / Showcase Container with Angled Parallelogram Tabs & Inclined Skewed Cards */}
        <div className="relative py-4">
          
          {/* Mechanical / Angled Slanted Navigation Tab: ANTERIOR (Left Tab from screenshot) */}
          <button
            onClick={handlePrev}
            aria-label="Modalidade Anterior"
            className="absolute -left-2 md:-left-5 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center justify-center bg-[#D9DDE6] hover:bg-red-600 text-gray-800 hover:text-white border-2 border-white/80 hover:border-red-600 px-3.5 py-8 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{
              clipPath: 'polygon(0 0, 100% 10%, 100% 90%, 0 100%)'
            }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180 mb-2">
              ANTERIOR
            </span>
            <div className="w-5 h-0.5 bg-current mb-1"></div>
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          </button>

          {/* Mechanical / Angled Slanted Navigation Tab: PRÓXIMO (Right Tab from screenshot) */}
          <button
            onClick={handleNext}
            aria-label="Próxima Modalidade"
            className="absolute -right-2 md:-right-5 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center justify-center bg-white hover:bg-red-600 text-gray-900 hover:text-white border-2 border-white hover:border-red-600 px-3.5 py-8 shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-105 cursor-pointer"
            style={{
              clipPath: 'polygon(0 10%, 100% 0, 100% 100%, 0 90%)'
            }}
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] [writing-mode:vertical-rl] mb-2">
              PRÓXIMO
            </span>
            <div className="w-5 h-0.5 bg-current mb-1"></div>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Cards Showcase Grid - Inclined / Skewed Parallelogram Cards */}
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-8 md:gap-10 pb-10 pt-4 px-6 md:px-10 scroll-smooth no-scrollbar"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {isLoading || cmsLoading ? (
              // Loading Skeleton State with Shimmer
              Array.from({ length: 3 }).map((_, i) => (
                <div 
                  key={i} 
                  className="min-w-[300px] md:min-w-[360px] lg:min-w-[380px] h-[540px] bg-white/70 border-2 border-gray-300 rounded shadow-md animate-pulse transform -skew-x-6 flex flex-col justify-between p-6"
                >
                  <div className="flex justify-between transform skew-x-6">
                    <div className="h-6 w-28 bg-gray-300 rounded"></div>
                    <div className="h-6 w-20 bg-gray-300 rounded"></div>
                  </div>
                  <div className="space-y-4 transform skew-x-6">
                    <div className="h-10 w-3/4 bg-gray-300 rounded"></div>
                    <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
                    <div className="h-16 w-full bg-gray-300 rounded"></div>
                  </div>
                  <div className="h-14 w-full bg-gray-300 rounded transform skew-x-6"></div>
                </div>
              ))
            ) : filteredItems.length === 0 ? (
              <div className="w-full py-20 text-center text-gray-500 text-xs font-bold uppercase tracking-widest">
                Nenhuma modalidade cadastrada. Cadastre em Admin → Modalidades.
              </div>
            ) : (
              filteredItems.map((item) => {
                const isHovered = hoveredCard === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{ scrollSnapAlign: 'start' }}
                    className="min-w-[300px] md:min-w-[360px] lg:min-w-[385px] flex-shrink-0 group relative cursor-pointer select-none transition-all duration-500 hover:-translate-y-3"
                  >
                    {/* Skewed Parallelogram Outer Container with Orange Glowing Underline Frame */}
                    <div className="relative h-[550px] overflow-hidden bg-black border-2 border-white/90 group-hover:border-orange-500 shadow-2xl group-hover:shadow-[0_20px_45px_rgba(230,81,0,0.4)] transition-all duration-300 flex flex-col justify-between transform -skew-x-6">
                      
                      {/* Background Action Fight Image (Counter-skewed slightly to fit perfectly with high impact) */}
                      <div className="absolute inset-0 z-0 overflow-hidden transform scale-110">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transform scale-105 group-hover:scale-115 transition-transform duration-700 filter brightness-[0.92] contrast-[1.12]"
                        />
                        
                        {/* High Contrast Gradients for Street Fighter / Capcom Poster Feel */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/70"></div>
                        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black"></div>
                        
                        {/* Light sweep beam on hover */}
                        <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-shine transition-all duration-1000"></div>
                      </div>

                      {/* Top Badges & Tour Indicator Area (Counter-skewed for readability) */}
                      <div className="relative z-10 p-5 flex items-start justify-between transform skew-x-6">
                        
                        {/* Event Tour Emblem (Like Capcom Pro Tour 2026 stamp in reference image) */}
                        <div className="flex flex-col items-start space-y-1">
                          <div className="bg-black/85 backdrop-blur-md text-white font-black text-[9px] uppercase tracking-widest px-3 py-1.5 border border-orange-500/80 shadow-[0_0_12px_rgba(230,81,0,0.5)] flex items-center">
                            <span className="w-2 h-2 rounded-full bg-orange-500 mr-2 animate-pulse"></span>
                            {item.tourBadge}
                          </div>
                          
                          <div className="bg-orange-600/90 text-white font-black text-[8px] uppercase tracking-wider px-2 py-0.5 shadow">
                            {item.edition}
                          </div>
                        </div>

                        {/* Date & Paradesporto Stamp */}
                        <div className="flex flex-col items-end space-y-1">
                          <span className="text-[11px] font-black text-yellow-400 uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] bg-black/70 px-2 py-0.5 border border-yellow-500/30">
                            {item.dateBadge}
                          </span>
                          {item.isPara && (
                            <span className="bg-fplp-blue text-white font-black text-[8.5px] uppercase tracking-wider px-2 py-0.5 shadow border border-blue-400">
                              PARADESPORTO
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Middle Typography Area: Big Bold Fighting Title (Counter-skewed for crisp text) */}
                      <div className="relative z-10 p-6 flex flex-col justify-end transform skew-x-6">
                        
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.25em] text-orange-400 drop-shadow">
                            {item.category}
                          </span>
                        </div>

                        {/* Big Modality Title */}
                        <h3 className="text-4xl md:text-5xl font-oswald font-black uppercase text-white tracking-tight leading-none mb-1.5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] group-hover:text-orange-300 transition-colors">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-200 font-semibold leading-snug drop-shadow mb-3 line-clamp-2">
                          {item.subtitle}
                        </p>

                        {/* Badges / Stats */}
                        <div className="flex items-center gap-2">
                          <span className="bg-black/80 backdrop-blur-sm text-[9.5px] font-bold text-gray-200 px-2.5 py-1 border border-white/20">
                            {item.athletesCount}
                          </span>
                          <span className="bg-black/80 backdrop-blur-sm text-[9.5px] font-bold text-gray-200 px-2.5 py-1 border border-white/20">
                            {item.championships}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Banner Strip (Buckler's Boot Camp Style from screenshot) */}
                      <div className="relative z-10 bg-[#0E0E12] border-t-2 border-orange-500 p-4 transition-colors duration-300 group-hover:bg-[#1A0C0C]">
                        <div className="flex items-center justify-between transform skew-x-6">
                          <div>
                            <div className="flex items-center space-x-1.5">
                              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping"></span>
                              <h4 className="text-[11px] font-black uppercase tracking-wider text-white group-hover:text-orange-400 transition-colors">
                                {item.bottomStripTitle}
                              </h4>
                            </div>
                            <p className="text-[9px] text-gray-400 uppercase font-bold tracking-wider mt-0.5 pl-3">
                              {item.bottomStripSub}
                            </p>
                          </div>
                          
                          <div className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-fplp-red flex items-center justify-center text-white transition-colors shrink-0 ml-2 shadow">
                            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>

                      {/* Glowing orange neon line at bottom of each card */}
                      <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 shadow-[0_0_12px_rgba(255,100,0,0.8)]"></div>
                    </div>

                    {/* Outer Underline Slanted Shadow Strip (as seen in screenshot below cards) */}
                    <div className="h-2 w-full mt-2 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 transform -skew-x-12 opacity-80 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(230,81,0,0.8)] transition-all"></div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Action Button: Ver Todas as Modalidades (sem faixa sem funcionalidade) */}
        <div className="mt-8 flex justify-center">
          <Link 
            to="/modalidades" 
            className="inline-flex items-center bg-gray-900 hover:bg-fplp-red text-white px-8 py-3.5 rounded text-[11px] font-black uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-md transform -skew-x-6"
          >
            <span className="inline-block transform skew-x-6 flex items-center">
              VER TODAS AS MODALIDADES DA FPLP
              <ChevronRight size={15} className="ml-1.5" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ModalitiesShowcase;

