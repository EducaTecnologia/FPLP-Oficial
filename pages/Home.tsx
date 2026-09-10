
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MOCK_NEWS, LOGO_URL, HERO_SLIDES, MOCK_VIDEOS, TAB_COMPETITIONS, PARTNER_LOGOS, USEFUL_LINKS_LOGOS } from '../constants';
import { ChevronRight, Play, ChevronLeft, User, Filter, Search } from 'lucide-react';
import ModalitiesShowcase from '../components/ModalitiesShowcase';
import { useAdminData } from '../context/AdminDataContext';

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ dias: 6, horas: 9, minutos: 9, segundos: 56 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.segundos > 0) return { ...prev, segundos: prev.segundos - 1 };
        if (prev.minutos > 0) return { ...prev, minutos: prev.minutos - 1, segundos: 59 };
        if (prev.horas > 0) return { ...prev, horas: prev.horas - 1, minutos: 59, segundos: 59 };
        if (prev.dias > 0) return { ...prev, dias: prev.dias - 1, horas: 23, minutos: 59, segundos: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Dias', value: timeLeft.dias },
    { label: 'Horas', value: timeLeft.horas },
    { label: 'Minutos', value: timeLeft.minutos },
    { label: 'Segundos', value: timeLeft.segundos },
  ];

  return (
    <div className="flex items-center space-x-2 md:space-x-3 text-white font-oswald select-none">
      {timeUnits.map((unit, index) => (
        <React.Fragment key={unit.label}>
          <div className="flex flex-col items-center min-w-[24px] md:min-w-[30px]">
            <span className="text-xs md:text-base font-bold leading-none tabular-nums">
              {unit.value.toString().padStart(2, '0')}
            </span>
            <span className="text-[6px] md:text-[7px] uppercase tracking-widest mt-0.5 opacity-80 font-normal">
              {unit.label}
            </span>
          </div>
          {index < timeUnits.length - 1 && (
            <div className="text-[8px] md:text-[10px] font-light text-white/50 pb-1.5 md:pb-2">:</div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Mock Data for Rankings with more attributes for filtering
const RANKING_DATA = [
  // Feminino
  { id: 1, name: 'ANA SOUZA', club: 'BELÉM DO PARÁ', modality: 'Karatê', category: 'Sênior', sex: 'Feminino', points: 1500 },
  { id: 2, name: 'MARIA SILVA', club: 'ANANINDEUA', modality: 'Karatê', category: 'Sub-21', sex: 'Feminino', points: 1200 },
  { id: 3, name: 'JULIA COSTA', club: 'CASTANHAL', modality: 'Judô', category: 'Sênior', sex: 'Feminino', points: 1100 },
  { id: 4, name: 'BEATRIZ REIS', club: 'MARABÁ', modality: 'Jiu-Jitsu', category: 'Master', sex: 'Feminino', points: 950 },
  { id: 5, name: 'CARLA GOMES', club: 'PARAGOMINAS', modality: 'Karatê', category: 'Cadete', sex: 'Feminino', points: 800 },
  { id: 6, name: 'FERNANDA LIMA', club: 'SANTARÉM', modality: 'Wrestling', category: 'Sênior', sex: 'Feminino', points: 1300 },
  
  // Masculino
  { id: 7, name: 'JOÃO PEDRO', club: 'SANTARÉM', modality: 'Karatê', category: 'Sênior', sex: 'Masculino', points: 1600 },
  { id: 8, name: 'FELIPE DUARTE', club: 'BELÉM', modality: 'Judô', category: 'Sênior', sex: 'Masculino', points: 1450 },
  { id: 9, name: 'GABRIEL LIMA', club: 'TUCURUÍ', modality: 'Jiu-Jitsu', category: 'Sub-21', sex: 'Masculino', points: 1100 },
  { id: 10, name: 'RODRIGO PAIVA', club: 'ABAETETUBA', modality: 'Karatê', category: 'Master', sex: 'Masculino', points: 1050 },
  { id: 11, name: 'LUCAS MATOS', club: 'ALTAMIRA', modality: 'Wrestling', category: 'Sênior', sex: 'Masculino', points: 900 },
  { id: 12, name: 'PEDRO ALVES', club: 'MARITUBA', modality: 'Judô', category: 'Cadete', sex: 'Masculino', points: 850 },
];

const Home: React.FC = () => {
  const { newsList } = useAdminData();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('Ao Vivo e Próximos');
  const navigate = useNavigate();

  // Ranking Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModality, setSelectedModality] = useState('Todas');
  const [selectedSex, setSelectedSex] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  // Filter Ranking Logic
  const filteredRanking = RANKING_DATA.filter(athlete => {
    const matchSearch = athlete.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        athlete.club.toLowerCase().includes(searchTerm.toLowerCase());
    const matchModality = selectedModality === 'Todas' || athlete.modality === selectedModality;
    const matchSex = selectedSex === 'Todos' || athlete.sex === selectedSex;
    const matchCategory = selectedCategory === 'Todas' || athlete.category === selectedCategory;

    return matchSearch && matchModality && matchSex && matchCategory;
  });

  const femaleRankings = filteredRanking.filter(r => r.sex === 'Feminino').sort((a,b) => b.points - a.points);
  const maleRankings = filteredRanking.filter(r => r.sex === 'Masculino').sort((a,b) => b.points - a.points);

  return (
    <div className="animate-in fade-in duration-700 bg-white relative">
      
      {/* Top Countdown Banner - Optimized Height and Layout */}
      <div className="bg-[#5A0B0B] text-white py-3 md:py-6 border-b border-black/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-12 flex items-center justify-between gap-4">
          
          {/* Main Info Group: Clock + Text side-by-side */}
          <div className="flex items-center gap-4 md:gap-8 overflow-hidden">
             <Countdown />
             
             {/* Divider */}
             <div className="h-6 w-px bg-white/20 hidden sm:block shrink-0"></div>
             
             {/* Event and Location Text - Compact Layout */}
             <div className="flex flex-col md:flex-row md:items-center gap-0 md:gap-4 overflow-hidden">
               <h2 className="text-[8px] md:text-xs font-bold uppercase tracking-tight leading-tight truncate">
                 Karatê One-Premier League Belém 2026
               </h2>
               {/* Dot separator for desktop */}
               <span className="hidden md:inline text-white/30">•</span>
               <div className="text-[7px] md:text-[9px] uppercase opacity-70 tracking-widest font-bold truncate">
                 Belém, Brasil
               </div>
             </div>
          </div>

          {/* Right Label - Fixed alignment to right margin */}
          <div className="hidden lg:block shrink-0">
            <div className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30">
              Portal Oficial
            </div>
          </div>

        </div>
      </div>

      {/* Hero Slider Section */}
      <section className="relative h-[450px] md:h-[650px] bg-black overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            {/* Background Action Image */}
            <div className="absolute inset-0">
                <img 
                  src={slide.image} 
                  alt={slide.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>

            {/* Content Box Overlapping */}
            <div className="max-w-7xl mx-auto px-6 md:px-16 h-full flex items-center relative z-20">
               <div className="w-full md:w-[500px] bg-[#A10B0B]/20 backdrop-blur-sm p-8 md:p-12 text-white shadow-2xl animate-in slide-in-from-left duration-700 border border-white/10 mt-10 md:mt-0 rounded-sm">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
                  <div className="relative z-10">
                      <h1 className="text-2xl md:text-4xl font-oswald font-bold leading-tight mb-4 uppercase tracking-tight">
                        {slide.title}
                      </h1>
                      <p className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] mb-8 md:mb-10 opacity-90">
                        {slide.sport}
                      </p>
                      <button 
                        onClick={() => navigate('/cadastro')}
                        className="bg-white text-fplp-red px-8 md:px-10 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-gray-100 transition-all self-start inline-block shadow-lg"
                      >
                        {slide.cta}
                      </button>
                  </div>
               </div>
            </div>
          </div>
        ))}
        
        {/* Carousel Controls */}
        <div className="absolute bottom-6 md:bottom-10 right-6 md:right-10 z-30 flex space-x-2">
          <button onClick={() => setCurrentSlide((currentSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)} className="w-10 h-10 rounded-full bg-black/40 border border-white/20 text-white flex items-center justify-center hover:bg-fplp-red transition-all">
            <ChevronLeft size={18} />
          </button>
          <button onClick={() => setCurrentSlide((currentSlide + 1) % HERO_SLIDES.length)} className="w-10 h-10 rounded-full bg-black/40 border border-white/20 text-white flex items-center justify-center hover:bg-fplp-red transition-all">
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Events Tab Bar */}
      <div className="bg-[#6B0B0B] text-white border-b border-white/5 sticky top-16 md:top-24 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-16">
           <div className="flex overflow-x-auto whitespace-nowrap space-x-6 md:space-x-10 py-4 text-[9px] md:text-[10px] font-bold uppercase tracking-widest no-scrollbar">
              {Object.keys(TAB_COMPETITIONS).map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 pb-1 shrink-0 transition-all ${activeTab === tab ? 'border-white opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  {tab}
                </button>
              ))}
           </div>
        </div>
      </div>

      {/* Competitions Grid - With Images */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative min-h-[400px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500" key={activeTab}>
             {TAB_COMPETITIONS[activeTab]?.map(comp => (
               <div key={comp.id} className="bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all p-8 text-center flex flex-col items-center">
                  <div className="mb-8 p-4 w-full aspect-square flex items-center justify-center relative group">
                      <img 
                        src={comp.image || LOGO_URL} 
                        className={`max-h-full max-w-full object-contain ${!comp.image ? 'grayscale opacity-40' : ''} group-hover:scale-105 transition-transform duration-300`} 
                        alt={comp.title} 
                      />
                  </div>
                  <h3 className="text-lg font-bold uppercase text-gray-800 mb-6 px-4 leading-tight min-h-[3rem] flex items-center justify-center">{comp.title}</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-10">{comp.date}</p>
                  <button className="bg-fplp-red text-white px-8 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-red-800 transition-colors mt-auto shadow-md">
                    VER EVENTO
                  </button>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Latest News Grid - With Specific Images */}
      <section className="max-w-7xl mx-auto px-6 md:px-16 py-20">
         <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-oswald font-bold uppercase text-[#800] tracking-tight">ÚLTIMAS NOTÍCIAS</h2>
              <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Acompanhe as reportagens e comunicados oficiais da FPLP</p>
            </div>
            <button 
              onClick={() => navigate('/noticias')}
              className="text-xs font-bold uppercase tracking-wider text-fplp-blue hover:text-fplp-red flex items-center gap-1 transition-colors"
            >
              Ver Todas as Notícias <ChevronRight size={14} />
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(newsList || MOCK_NEWS).slice(0, 4).map(news => (
              <article 
                key={news.id} 
                onClick={() => navigate(`/noticias/${news.id}`)}
                className="group cursor-pointer flex flex-col justify-between h-full bg-white rounded-sm overflow-hidden border border-gray-100/60 p-3 hover:shadow-lg transition-all"
              >
                 <div>
                   <div className="aspect-[16/10] overflow-hidden mb-4 relative rounded-sm shadow-xs bg-gray-100">
                      <img 
                        src={news.imageUrl} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        alt={news.title} 
                      />
                      <span className="absolute top-2 left-2 bg-fplp-red text-white text-[9px] font-bold px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-xs">
                        {news.category}
                      </span>
                   </div>
                   <h3 className="text-base font-bold text-gray-800 leading-tight mb-2 group-hover:text-fplp-red transition-colors uppercase font-oswald line-clamp-2">
                     {news.title}
                   </h3>
                   <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                     {news.excerpt}
                   </p>
                 </div>
                 <div>
                   <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-wider">
                     {news.date}
                   </p>
                   <button 
                     onClick={(e) => {
                       e.stopPropagation();
                       navigate(`/noticias/${news.id}`);
                     }}
                     className="w-full bg-fplp-red text-white py-2 px-4 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-red-800 transition-colors flex items-center justify-between shadow-xs"
                   >
                     <span>LEIA MAIS</span>
                     <ChevronRight size={12} />
                   </button>
                 </div>
              </article>
            ))}
         </div>
      </section>

      {/* Seção Modalidades (Inspirada no Capcom Fighting / Street Fighter Style com Microinterações) */}
      <ModalitiesShowcase />

      {/* Ranking Section */}
      <section className="bg-gray-50 py-24">
         <div className="max-w-7xl mx-auto px-6 md:px-16">
            <h2 className="text-3xl font-oswald font-bold uppercase text-[#800] mb-8 tracking-tight" id="rankings">RANKING ESTADUAL OFICIAL 2026</h2>
            
            {/* Filters Bar */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-12 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                 <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Buscar atleta ou clube..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-sm p-3 pl-10 rounded focus:outline-none focus:border-fplp-red"
                    />
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 </div>
                 
                 <div className="relative">
                   <select 
                      value={selectedModality}
                      onChange={(e) => setSelectedModality(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-sm p-3 rounded appearance-none focus:outline-none focus:border-fplp-red font-bold text-gray-600 uppercase"
                   >
                     <option value="Todas">Todas Modalidades</option>
                     <option value="Karatê">Karatê</option>
                     <option value="Judô">Judô</option>
                     <option value="Jiu-Jitsu">Jiu-Jitsu</option>
                     <option value="Wrestling">Wrestling</option>
                   </select>
                   <Filter size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                 </div>

                 <div className="relative">
                   <select 
                      value={selectedSex}
                      onChange={(e) => setSelectedSex(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-sm p-3 rounded appearance-none focus:outline-none focus:border-fplp-red font-bold text-gray-600 uppercase"
                   >
                     <option value="Todos">Todos os Sexos</option>
                     <option value="Feminino">Feminino</option>
                     <option value="Masculino">Masculino</option>
                   </select>
                   <Filter size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                 </div>

                 <div className="relative">
                   <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 text-sm p-3 rounded appearance-none focus:outline-none focus:border-fplp-red font-bold text-gray-600 uppercase"
                   >
                     <option value="Todas">Todas Categorias</option>
                     <option value="Sênior">Sênior</option>
                     <option value="Sub-21">Sub-21</option>
                     <option value="Cadete">Cadete</option>
                     <option value="Master">Master</option>
                   </select>
                   <Filter size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                 </div>
              </div>
            </div>

            <div className={`grid grid-cols-1 ${selectedSex === 'Todos' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'} gap-8`}>
               {/* Female Ranking */}
               {selectedSex !== 'Masculino' && (
                 <div className="bg-white shadow-sm overflow-hidden border-t-4 border-fplp-blue">
                    <div className="bg-fplp-blue text-white p-6 flex justify-between items-center">
                       <h3 className="text-lg font-bold uppercase tracking-widest">RANKING FEMININO</h3>
                       <span className="text-[10px] bg-white/20 px-2 py-1 rounded font-bold">{femaleRankings.length} Atletas</span>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                       {femaleRankings.length > 0 ? femaleRankings.map((item, i) => (
                         <div key={item.id} className="p-4 flex items-center justify-between group hover:bg-gray-50 cursor-pointer transition-colors">
                            <div className="flex items-center gap-4">
                               <span className="font-oswald font-bold text-xl text-gray-300 w-6">{i+1}</span>
                               <div>
                                 <div className="text-[9px] text-fplp-blue font-bold uppercase mb-0.5 tracking-wider bg-blue-50 inline-block px-1 rounded">{item.modality} • {item.category}</div>
                                 <div className="text-xs font-bold text-gray-800 uppercase flex items-center">
                                    {item.name} <User size={12} className="ml-2 opacity-50" />
                                 </div>
                               </div>
                            </div>
                            <div className="flex flex-col items-end">
                               <span className="text-[10px] font-bold text-gray-400 uppercase">{item.club}</span>
                               <span className="text-[10px] font-bold text-fplp-blue">{item.points} pts</span>
                            </div>
                         </div>
                       )) : (
                         <div className="p-8 text-center text-gray-400 text-xs font-bold uppercase">Nenhum atleta encontrado</div>
                       )}
                    </div>
                 </div>
               )}

               {/* Male Ranking */}
               {selectedSex !== 'Feminino' && (
                 <div className="bg-white shadow-sm overflow-hidden border-t-4 border-fplp-red">
                    <div className="bg-fplp-red text-white p-6 flex justify-between items-center">
                       <h3 className="text-lg font-bold uppercase tracking-widest">RANKING MASCULINO</h3>
                       <span className="text-[10px] bg-white/20 px-2 py-1 rounded font-bold">{maleRankings.length} Atletas</span>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                       {maleRankings.length > 0 ? maleRankings.map((item, i) => (
                         <div key={item.id} className="p-4 flex items-center justify-between group hover:bg-gray-50 cursor-pointer transition-colors">
                            <div className="flex items-center gap-4">
                               <span className="font-oswald font-bold text-xl text-gray-300 w-6">{i+1}</span>
                               <div>
                                 <div className="text-[9px] text-fplp-red font-bold uppercase mb-0.5 tracking-wider bg-red-50 inline-block px-1 rounded">{item.modality} • {item.category}</div>
                                 <div className="text-xs font-bold text-gray-800 uppercase flex items-center">
                                    {item.name} <User size={12} className="ml-2 opacity-50" />
                                 </div>
                               </div>
                            </div>
                            <div className="flex flex-col items-end">
                               <span className="text-[10px] font-bold text-gray-400 uppercase">{item.club}</span>
                               <span className="text-[10px] font-bold text-fplp-red">{item.points} pts</span>
                            </div>
                         </div>
                       )) : (
                         <div className="p-8 text-center text-gray-400 text-xs font-bold uppercase">Nenhum atleta encontrado</div>
                       )}
                    </div>
                 </div>
               )}
            </div>
         </div>
      </section>

      {/* YouTube Section */}
      <section className="bg-gradient-to-r from-[#0D47A1] to-[#D32F2F] py-24 text-white">
         <div className="max-w-7xl mx-auto px-6 md:px-16">
            <h2 className="text-4xl font-oswald font-bold uppercase mb-12 tracking-tight">FPLP YOUTUBE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {MOCK_VIDEOS.map(vid => (
                    <div key={vid.id} className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer shadow-2xl">
                       <img src={vid.thumb} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={vid.title} />
                       <div className="absolute inset-0 bg-black/40 group-hover:bg-fplp-red/60 transition-all flex flex-col justify-end p-8">
                          <div className="text-7xl font-oswald font-bold opacity-30 mb-2 leading-none">{vid.num}</div>
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 p-5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                             <Play fill="white" size={48} />
                          </div>
                          <h4 className="text-xl font-bold uppercase leading-tight font-oswald">{vid.title}</h4>
                       </div>
                    </div>
                  ))}
            </div>
         </div>
      </section>

      {/* Partners Section - Clickable Logos */}
      <section className="py-24 bg-white border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="text-center mb-16">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.4em] mb-4">PARCEIROS OFICIAIS</h3>
               <div className="h-px bg-gray-100 w-full"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center">
               {PARTNER_LOGOS.map((partner, i) => (
                 <a 
                   key={i} 
                   href={partner.link} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="flex items-center justify-center p-4 group"
                 >
                    <img src={partner.url} className="max-h-16 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" alt={partner.name} title={partner.name} />
                 </a>
               ))}
            </div>

            <div className="text-center mt-24 mb-16">
               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-[0.4em] mb-4">LINKS ÚTEIS</h3>
               <div className="h-px bg-gray-100 w-full"></div>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-16">
               {USEFUL_LINKS_LOGOS.map((link, i) => (
                  <a key={i} href={link.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                    <img src={link.url} className="h-12 md:h-16 w-auto mb-3 grayscale group-hover:grayscale-0 transition-all object-contain" alt={link.name} />
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{link.name}</span>
                  </a>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
