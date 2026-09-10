
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../context/AdminDataContext';
import { Search, Calendar, Tag, ArrowRight } from 'lucide-react';

const NewsListing: React.FC = () => {
  const { newsList } = useAdminData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tudo');

  const categories = ['Tudo', 'Competição', 'Evento', 'Resultados', 'Institucional'];

  const filteredNews = newsList.filter(item => {
    const matchesCategory = selectedCategory === 'Tudo' || item.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-5xl font-oswald font-bold uppercase mb-4">Central de Notícias</h1>
          <p className="text-gray-400">Acompanhe as últimas atualizações, editais e resultados da FPLP.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b sticky top-16 md:top-32 z-10 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-wrap gap-4 items-center justify-between">
           <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full flex-grow md:max-w-md">
              <Search size={18} className="text-gray-400" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar notícias..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full" 
              />
           </div>
           <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${
                    selectedCategory === cat 
                      ? 'bg-fplp-blue text-white shadow-xs' 
                      : 'border border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">
        {filteredNews.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
            <p className="text-gray-500 font-medium">Nenhuma notícia encontrada com os filtros aplicados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <article 
                key={news.id} 
                onClick={() => navigate(`/noticias/${news.id}`)}
                className="group flex flex-col h-full bg-white border border-gray-100 rounded-xl shadow-xs hover:shadow-lg transition-all overflow-hidden cursor-pointer"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 bg-fplp-red text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">{news.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center text-xs text-gray-400 mb-3 space-x-2 font-semibold">
                    <Calendar size={14} className="text-fplp-red" />
                    <span>{news.date}</span>
                  </div>
                  <h3 className="text-xl font-oswald font-bold leading-tight mb-3 text-gray-900 group-hover:text-fplp-blue transition-colors">{news.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-6 leading-relaxed">{news.excerpt}</p>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-fplp-blue font-bold text-xs uppercase tracking-wider group-hover:text-fplp-red transition-colors">
                    <span>Ler Comunicado Completo</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsListing;
