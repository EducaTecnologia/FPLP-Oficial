
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAdminData } from '../context/AdminDataContext';
import { MapPin, Calendar as CalendarIcon, Clock, Filter, Search, Trophy, FileText, ChevronRight, Award } from 'lucide-react';

const Competitions: React.FC = () => {
  const { hash } = useLocation();
  const { competitions, rankings, resultsDocs } = useAdminData();
  const [rankingFilter, setRankingFilter] = useState('all');

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  const filteredRankings = rankingFilter === 'all'
    ? rankings
    : rankings.filter(r => r.modality.toLowerCase() === rankingFilter.toLowerCase());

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
          <h2 className="text-2xl font-oswald font-bold uppercase mb-8 flex items-center text-gray-900">
            <CalendarIcon className="mr-3 text-fplp-red" /> Competições Agendadas
          </h2>
          <div className="space-y-6">
            {competitions.map((comp) => (
              <div key={comp.id} className="bg-white border border-gray-100 rounded-xl shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col md:flex-row">
                 <div className={`w-2 md:w-4 shrink-0 ${comp.status === 'finished' ? 'bg-gray-400' : 'bg-fplp-red'}`}></div>
                 <div className="flex-grow p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                           comp.status === 'finished' ? 'bg-gray-100 text-gray-500' : 
                           comp.status === 'ongoing' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                           'bg-red-50 text-fplp-red'
                         }`}>
                           {comp.status === 'finished' ? 'Encerrado' : comp.status === 'ongoing' ? 'Ao Vivo' : 'Inscrições Abertas'}
                         </span>
                         <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-fplp-blue uppercase">
                           {comp.modality}
                         </span>
                      </div>
                      <h3 className="text-2xl font-oswald font-bold uppercase text-gray-900">{comp.title}</h3>
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-500">
                         <span className="flex items-center gap-1.5"><CalendarIcon size={16} className="text-fplp-red" /> {comp.date}</span>
                         <span className="flex items-center gap-1.5"><MapPin size={16} /> {comp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                       <a href="#/filiacao" className="bg-fplp-blue text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase hover:bg-blue-800 transition-all shadow-sm">
                         Inscrever Atleta
                       </a>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rankings Section */}
        <section id="rankings" className="scroll-mt-32">
           <div className="bg-gray-900 text-white p-8 md:p-12 rounded-2xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-3xl font-oswald font-bold uppercase flex items-center">
                    <Trophy className="mr-4 text-amber-400" size={36} /> Rankings Estaduais Oficiais
                  </h2>
                  <p className="text-gray-400 mt-1 text-sm max-w-2xl">Pontuação homologada de atletas regularizados pela FPLP em etapas oficiais.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setRankingFilter('all')} 
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${rankingFilter === 'all' ? 'bg-fplp-red text-white' : 'bg-white/10 text-gray-300'}`}
                  >
                    Geral
                  </button>
                  <button 
                    onClick={() => setRankingFilter('karatê')} 
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${rankingFilter === 'karatê' ? 'bg-fplp-red text-white' : 'bg-white/10 text-gray-300'}`}
                  >
                    Karatê
                  </button>
                  <button 
                    onClick={() => setRankingFilter('judô')} 
                    className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-colors ${rankingFilter === 'judô' ? 'bg-fplp-red text-white' : 'bg-white/10 text-gray-300'}`}
                  >
                    Judô
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 text-gray-400 uppercase border-b border-white/10 font-bold">
                    <tr>
                      <th className="py-3 px-4">Posição</th>
                      <th className="py-3 px-4">Atleta</th>
                      <th className="py-3 px-4">Clube</th>
                      <th className="py-3 px-4">Modalidade</th>
                      <th className="py-3 px-4">Categoria</th>
                      <th className="py-3 px-4 text-right">Pontuação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredRankings.map((r, i) => (
                      <tr key={r.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3 px-4 font-bold text-amber-400 font-oswald text-sm">#{i + 1}</td>
                        <td className="py-3 px-4 font-bold uppercase">{r.name}</td>
                        <td className="py-3 px-4 text-gray-300">{r.club}</td>
                        <td className="py-3 px-4">
                          <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold uppercase text-white">
                            {r.modality}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400">{r.category} ({r.sex})</td>
                        <td className="py-3 px-4 text-right font-oswald font-bold text-base text-fplp-red">{r.points} pts</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>
        </section>

        {/* Resultados Section */}
        <section id="resultados" className="scroll-mt-32">
           <h2 className="text-2xl font-oswald font-bold uppercase mb-8 flex items-center text-fplp-blue">
             <FileText className="mr-3 text-fplp-red" /> Atas Oficiais & Resultados Homologados
           </h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resultsDocs.map(doc => (
                <div key={doc.id} className="p-5 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center justify-between group hover:border-blue-200 transition-colors">
                   <div>
                     <span className="text-sm font-bold text-gray-800 block">{doc.title}</span>
                     <span className="text-xs text-gray-400 mt-1 block">Modalidade: {doc.modality} • Data: {doc.date}</span>
                   </div>
                   <a 
                     href={doc.pdfUrl} 
                     target="_blank" 
                     rel="noreferrer"
                     className="text-xs font-bold uppercase text-fplp-red group-hover:underline px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 transition-colors shrink-0"
                   >
                     Download PDF
                   </a>
                </div>
              ))}
           </div>
        </section>
      </div>
    </div>
  );
};

export default Competitions;
