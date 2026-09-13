
import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAdminData } from '../context/AdminDataContext';
import { FileText, ShieldCheck } from 'lucide-react';

const Federation: React.FC = () => {
  const { hash } = useLocation();
  const { federationInfo } = useAdminData();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <div className="pb-20">
      {/* Page Header */}
      <div className="bg-fplp-blue text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-4">A Federação</h1>
          <p className="text-lg opacity-80 max-w-2xl">Saiba mais sobre a nossa história, diretoria e os pilares de transparência que sustentam as lutas no Pará.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 space-y-24 py-16">
        
        {/* História */}
        <section id="historia" className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center scroll-mt-32">
          <div>
            <h2 className="text-3xl font-oswald font-bold uppercase mb-6 text-fplp-blue flex items-center">
               <span className="w-8 h-1 bg-fplp-red mr-3"></span> {federationInfo.historyTitle || 'Nossa História'}
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                {federationInfo.historyText1}
              </p>
              <p>
                {federationInfo.historyText2}
              </p>
            </div>
          </div>
          <img 
            src={federationInfo.historyImage} 
            className="rounded-xl shadow-2xl w-full h-[400px] object-cover" 
            alt="História da FPLP" 
          />
        </section>

        {/* Diretoria */}
        <section id="diretoria" className="scroll-mt-32">
           <h2 className="text-3xl font-oswald font-bold uppercase mb-10 text-center text-fplp-blue">Diretoria Executiva</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {federationInfo.directors.map((dir) => (
                <div key={dir.id} className="bg-white p-6 text-center border border-gray-100 shadow-sm rounded-xl hover:shadow-md transition-shadow">
                   <img src={dir.image} alt={dir.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-4 border-2 border-fplp-red p-1" />
                   <h4 className="font-bold text-lg text-gray-900">{dir.name}</h4>
                   <p className="text-xs text-fplp-red font-bold uppercase tracking-widest mt-1">{dir.role}</p>
                   {dir.bio && <p className="text-xs text-gray-500 mt-2 line-clamp-2">{dir.bio}</p>}
                </div>
              ))}
           </div>
        </section>

        {/* Transparência */}
        <section id="transparencia" className="bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-100 scroll-mt-32">
           <h2 className="text-3xl font-oswald font-bold uppercase mb-8 text-fplp-blue">Transparência e Governança</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed">
                  A FPLP mantém seu compromisso com a transparência pública, disponibilizando balancetes, atas de assembleias e estatutos vigentes para consulta pública de todos os filiados e órgãos de controle.
                </p>
                <ul className="space-y-3">
                   {federationInfo.documents.map(doc => (
                     <li key={doc.id}>
                       <a 
                         href={doc.pdfUrl} 
                         target="_blank" 
                         rel="noreferrer" 
                         className="flex items-center text-sm font-bold text-fplp-blue hover:text-fplp-red cursor-pointer transition-colors group"
                       >
                         <FileText size={16} className="text-fplp-red mr-2 shrink-0 group-hover:scale-110 transition-transform" />
                         <span>{doc.title} ({doc.category} - {doc.year})</span>
                         <span className="text-[10px] text-gray-400 ml-2">[{doc.fileSize}]</span>
                       </a>
                     </li>
                   ))}
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-xs border border-gray-200 flex flex-col justify-between">
                 <div>
                   <h4 className="font-oswald font-bold uppercase mb-2 text-fplp-red flex items-center gap-2">
                     <ShieldCheck size={20} /> Canal de Ética & Compliance
                   </h4>
                   <p className="text-xs text-gray-600 mb-6 leading-relaxed">
                     {federationInfo.ethicsChannelText}
                   </p>
                 </div>
                 <Link 
                   to="/contato" 
                   className="w-full text-center bg-fplp-blue text-white py-3 rounded-lg font-bold uppercase text-xs hover:bg-fplp-blue-600 transition-colors shadow-sm"
                 >
                   Acessar Canal de Ouvidoria
                 </Link>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Federation;
