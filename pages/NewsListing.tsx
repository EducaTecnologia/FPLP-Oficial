
import React from 'react';
import { MOCK_NEWS } from '../constants';
import { Search, Filter, Calendar } from 'lucide-react';

const NewsListing: React.FC = () => {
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
      <div className="bg-white border-b sticky top-16 md:top-32 z-10 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-wrap gap-4 items-center">
           <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full flex-grow md:max-w-md">
              <Search size={18} className="text-gray-400" />
              <input type="text" placeholder="Pesquisar notícias..." className="bg-transparent border-none focus:outline-none text-sm w-full" />
           </div>
           <div className="flex space-x-2">
              {['Tudo', 'Competição', 'Evento', 'Resultados', 'Institucional'].map(cat => (
                <button key={cat} className="px-4 py-2 text-xs font-bold rounded-full border border-gray-200 hover:bg-fplp-blue hover:text-white transition-colors">
                  {cat}
                </button>
              ))}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {MOCK_NEWS.map((news) => (
            <article key={news.id} className="group cursor-pointer flex flex-col h-full bg-white border border-gray-50 rounded-lg shadow-sm hover:shadow-lg transition-all overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-4 left-4 bg-fplp-red text-white text-[10px] font-bold px-2 py-1 uppercase">{news.category}</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-gray-400 mb-3 space-x-2 font-bold">
                  <Calendar size={14} />
                  <span>{news.date}</span>
                </div>
                <h3 className="text-xl font-oswald font-bold leading-tight mb-4 group-hover:text-fplp-blue transition-colors">{news.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-6">{news.excerpt}</p>
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <span className="text-fplp-blue font-bold text-xs uppercase tracking-widest">Leia Mais →</span>
                </div>
              </div>
            </article>
          ))}
          {/* Repeat for visual density in demo */}
          {MOCK_NEWS.map((news) => (
            <article key={news.id + '-dup'} className="group cursor-pointer flex flex-col h-full bg-white border border-gray-50 rounded-lg shadow-sm hover:shadow-lg transition-all overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-4 left-4 bg-fplp-blue text-white text-[10px] font-bold px-2 py-1 uppercase">{news.category}</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-xs text-gray-400 mb-3 space-x-2 font-bold">
                  <Calendar size={14} />
                  <span>{news.date}</span>
                </div>
                <h3 className="text-xl font-oswald font-bold leading-tight mb-4 group-hover:text-fplp-blue transition-colors">{news.title}</h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-6">{news.excerpt}</p>
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <span className="text-fplp-blue font-bold text-xs uppercase tracking-widest">Leia Mais →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsListing;
