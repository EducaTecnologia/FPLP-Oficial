
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MOCK_COMPETITIONS } from '../constants';
import { MapPin, Calendar as CalendarIcon, Clock, Filter, Search, Trophy, FileText, ChevronRight } from 'lucide-react';

const Competitions: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="pb-20">
      <div className="bg-white border-b border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl font-oswald font-bold uppercase text-fplp-blue mb-4">Calendário Oficial 2026</h1>
          <p className="text-gray-500 max-w-2xl">Acompanhe todos os torneios, seletivas e festivais programados para a temporada 2026 da FPLP.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 space-y-24">
        {/* Próximos Eventos */}
        <section id="calendario" className="scroll-mt-32">
          <h2 className="text-2xl font-oswald font-bold uppercase mb-8 flex items-center">
            <CalendarIcon className="mr-3 text-fplp-red" /> Competições Agendadas
          </h2>
          <div className="space-y-6">
            {MOCK_COMPETITIONS.map((comp) => (
              <div key={comp.id} className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col md:flex-row">
                 <div className={`w-2 md:w-4 ${comp.status === 'finished' ? 'bg-gray-400' : 'bg-fplp-red'}`}></div>
                 <div className="flex-grow p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${comp.status === 'finished' ? 'bg-gray-100 text-gray-500' : 'bg-red-50 text-fplp-red'}`}>
                           {comp.status === 'finished' ? 'Encerrado' : 'Próximo Evento'}
                         </span>
                         <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-fplp-blue uppercase">
                           {comp.modality}
                         </span>
                      </div>
                      <h3 className="text-2xl font-oswald font-bold uppercase">{comp.title}</h3>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                         <span className="flex items-center gap-1.5"><CalendarIcon size={16} /> {comp.date}</span>
                         <span className="flex items-center gap-1.5"><MapPin size={16} /> {comp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                       <button className="bg-fplp-blue text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase hover:bg-blue-800 transition-all">
                         Página do Evento
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rankings Section */}
        <section id="rankings" className="scroll-mt-32">
           <div className="bg-gray-900 text-white p-12 rounded-2xl">
              <h2 className="text-3xl font-oswald font-bold uppercase mb-8 flex items-center">
                <Trophy className="mr-4 text-fplp-red" size={40} /> Rankings Estaduais 2026
              </h2>
              <p className="text-gray-400 mb-12 max-w-3xl">O ranking oficial é atualizado automaticamente após a homologação de cada etapa estadual. Certifique-se de estar com sua anuidade em dia para pontuar.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {['Karatê', 'Judô', 'Jiu-Jitsu'].map(mod => (
                   <div key={mod} className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-fplp-red transition-all cursor-pointer">
                      <h4 className="font-bold text-xl mb-2">{mod}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-6">Top 100 Geral</p>
                      <button className="text-fplp-red font-bold uppercase text-[10px] tracking-widest flex items-center">VER LISTA COMPLETA <ChevronRight size={14} className="ml-1"/></button>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Resultados Section */}
        <section id="resultados" className="scroll-mt-32">
           <h2 className="text-2xl font-oswald font-bold uppercase mb-10 flex items-center text-fplp-blue">
             <FileText className="mr-3 text-fplp-red" /> Atas de Resultados
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Resultado Final: Copa Belém de Judô 2025',
                'Ata de Premiação: Estadual de Karatê Etapa Final 2025',
                'Resultados Oficiais: Open Pará de Jiu-Jitsu 2025',
                'Quadro de Medalhas: Seletiva Wrestling 2025'
              ].map(res => (
                <div key={res} className="p-5 bg-white border border-gray-100 flex items-center justify-between group cursor-pointer hover:bg-gray-50">
                   <span className="text-sm font-bold text-gray-700">{res}</span>
                   <button className="text-[10px] font-bold uppercase text-fplp-red group-hover:underline">Download PDF</button>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default Competitions;
