
import React, { useState } from 'react';
import { useAdminData } from '../context/AdminDataContext';
import { Camera, Video, Play, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery: React.FC = () => {
  const { galleryItems } = useAdminData();
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const filteredMedia = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(m => m.type === filter);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
    document.body.style.overflow = 'auto';
  };
  
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredMedia.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredMedia.length) % filteredMedia.length);
    }
  };

  return (
    <div className="pb-20 bg-white min-h-screen">
      {/* Header */}
      <div className="bg-[#0D47A1] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 z-0"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-oswald font-bold uppercase mb-6 tracking-tight">Galeria Oficial FPLP</h1>
          <p className="text-lg opacity-80 max-w-2xl mx-auto uppercase tracking-widest font-semibold">Memória Visual do Esporte de Luta Paraense</p>
        </div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
      </div>

      {/* Media Filter */}
      <div className="bg-gray-50 border-b py-8 sticky top-16 md:top-32 z-10 shadow-sm">
         <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { id: 'all', label: 'Todos', icon: null },
              { id: 'photo', label: 'Fotografias', icon: <Camera size={18} /> },
              { id: 'video', label: 'Vídeos', icon: <Video size={18} /> }
            ].map(btn => (
              <button 
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                // Fix: Added type assertion to btn.id to prevent unintentional comparison errors in TypeScript
                className={`flex items-center space-x-2 font-bold uppercase text-[10px] tracking-widest border-b-2 px-4 pb-3 transition-all ${filter === (btn.id as any) ? 'border-[#D32F2F] text-[#D32F2F]' : 'border-transparent text-gray-500 hover:text-[#D32F2F]'}`}
              >
                 {btn.icon}
                 <span>{btn.label}</span>
              </button>
            ))}
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
         {/* 3x3 Grid centered */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {filteredMedia.map((item, index) => (
              <div 
                key={item.id} 
                onClick={() => openLightbox(index)}
                className="group relative aspect-square bg-gray-100 overflow-hidden cursor-pointer shadow-sm"
              >
                 <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                 />
                 <div className="absolute inset-0 bg-[#D32F2F]/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-white p-8 text-center backdrop-blur-[2px]">
                    <Maximize2 size={32} className="mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                    <h4 className="font-oswald font-bold uppercase tracking-tight text-xl leading-tight">{item.title}</h4>
                    <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.3em] opacity-60">FPLP Media Center</p>
                 </div>
                 {item.type === 'video' && (
                   <div className="absolute top-4 right-4 bg-white/20 p-2 rounded-full backdrop-blur-sm text-white group-hover:opacity-0 transition-opacity">
                     <Play size={16} fill="white" />
                   </div>
                 )}
              </div>
            ))}
         </div>
         {filteredMedia.length === 0 && (
           <div className="text-center py-24 text-gray-400 font-bold uppercase tracking-widest">Nenhuma mídia encontrada para este filtro.</div>
         )}
      </div>

      {/* Lightbox */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300" onClick={closeLightbox}>
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]" onClick={closeLightbox}>
            <X size={48} />
          </button>
          
          <button className="absolute left-8 top-1/2 -translate-y-1/2 text-white/20 hover:text-white z-[110] hidden md:block" onClick={prevImage}>
            <ChevronLeft size={80} strokeWidth={1} />
          </button>
          
          <div className="max-w-7xl w-full h-full flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            <img 
              src={filteredMedia[selectedImageIndex].url} 
              alt={filteredMedia[selectedImageIndex].title} 
              className="max-w-full max-h-[75vh] object-contain shadow-2xl animate-in zoom-in duration-500"
            />
            <div className="mt-12 text-center text-white space-y-2 max-w-2xl">
              <h3 className="text-3xl md:text-4xl font-oswald font-bold uppercase tracking-tight leading-tight">{filteredMedia[selectedImageIndex].title}</h3>
              <p className="text-[#D32F2F] font-bold text-xs uppercase tracking-[0.3em]">Galeria Oficial FPLP | {new Date().getFullYear()}</p>
            </div>
          </div>

          <button className="absolute right-8 top-1/2 -translate-y-1/2 text-white/20 hover:text-white z-[110] hidden md:block" onClick={nextImage}>
            <ChevronRight size={80} strokeWidth={1} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
