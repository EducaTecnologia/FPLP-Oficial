
import React from 'react';
import { MOCK_MODALITIES } from '../constants';
import { ChevronRight } from 'lucide-react';

const Modalities: React.FC = () => {
  return (
    <div className="pb-20">
      <div className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-5xl font-oswald font-bold uppercase mb-4">Modalidades FPLP</h1>
          <p className="text-lg opacity-70">Acompanhe as artes marciais oficiais geridas pela federação em todo o estado.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_MODALITIES.map((mod) => (
            <div key={mod.id} className="group relative overflow-hidden bg-white shadow-lg rounded-lg">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={mod.imageUrl} 
                  alt={mod.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-oswald font-bold uppercase text-fplp-blue">{mod.name}</h3>
                  {mod.isPara && (
                    <span className="bg-fplp-red text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">Paradesporto</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {mod.description} No Pará, o {mod.name} possui mais de 2.000 atletas federados e uma estrutura sólida de arbitragem e ensino técnico.
                </p>
                <div className="flex flex-col space-y-2">
                  <button className="w-full py-2 bg-gray-100 text-gray-800 font-bold text-xs uppercase rounded hover:bg-fplp-blue hover:text-white transition-colors flex justify-between items-center px-4">
                    Ver Regulamento <ChevronRight size={14} />
                  </button>
                  <button className="w-full py-2 bg-gray-100 text-gray-800 font-bold text-xs uppercase rounded hover:bg-fplp-blue hover:text-white transition-colors flex justify-between items-center px-4">
                    Rankings Estaduais <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="bg-fplp-red p-10 rounded-xl text-white flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="max-w-xl">
             <h2 className="text-3xl font-oswald font-bold uppercase mb-4">Sua modalidade não está aqui?</h2>
             <p className="opacity-90">A FPLP está sempre aberta a novos projetos e parcerias com ligas e associações para expansão do quadro de modalidades esportivas.</p>
           </div>
           <button className="shrink-0 bg-white text-fplp-red px-8 py-3 rounded font-oswald font-bold uppercase hover:bg-gray-100 transition-colors">
             Sugerir Modalidade
           </button>
        </div>
      </div>
    </div>
  );
};

export default Modalities;
