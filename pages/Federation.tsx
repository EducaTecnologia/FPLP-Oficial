
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Federation: React.FC = () => {
  const { hash } = useLocation();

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
               <span className="w-8 h-1 bg-fplp-red mr-3"></span> Nossa História
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                A Federação Paraense de Lutas e Paradesportos (FPLP) é a entidade máxima de administração de modalidades de luta e atividades paradesportivas vinculadas no estado do Pará.
              </p>
              <p>
                Fundada para organizar e promover o esporte de combate, a FPLP atua na regulamentação de competições, capacitação de profissionais e representação de atletas paraenses nos cenários nacional e internacional.
              </p>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800" className="rounded shadow-2xl" alt="História" />
        </section>

        {/* Diretoria */}
        <section id="diretoria" className="scroll-mt-32">
           <h2 className="text-3xl font-oswald font-bold uppercase mb-10 text-center text-fplp-blue">Diretoria Executiva</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Dr. João Silva', role: 'Presidente', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300' },
                { name: 'Maria Santos', role: 'Vice-Presidente', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300' },
                { name: 'Ricardo Oliveira', role: 'Diretor Técnico', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300' },
                { name: 'Ana Pereira', role: 'Diretora Financeira', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300' },
              ].map((dir, idx) => (
                <div key={idx} className="bg-white p-6 text-center border border-gray-100 shadow-sm rounded-xl">
                   <img src={dir.image} alt={dir.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-4 border-2 border-fplp-red p-1" />
                   <h4 className="font-bold text-lg">{dir.name}</h4>
                   <p className="text-xs text-fplp-red font-bold uppercase tracking-widest">{dir.role}</p>
                </div>
              ))}
           </div>
        </section>

        {/* Transparência */}
        <section id="transparencia" className="bg-gray-50 p-12 rounded-2xl border border-gray-100 scroll-mt-32">
           <h2 className="text-3xl font-oswald font-bold uppercase mb-8 text-fplp-blue">Transparência e Governança</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <p className="text-gray-600">A FPLP mantém seu compromisso com a transparência pública, disponibilizando balancetes, atas de assembleias e estatutos vigentes para consulta pública de todos os filiados e órgãos de controle.</p>
                <ul className="space-y-3">
                   {['Estatuto Social Atualizado', 'Atas de Assembleia 2025', 'Relatório de Atividades 2025', 'Prestação de Contas Anual'].map(doc => (
                     <li key={doc} className="flex items-center text-sm font-bold text-fplp-blue hover:text-fplp-red cursor-pointer transition-colors">
                        <span className="w-2 h-2 bg-fplp-red rounded-full mr-3"></span> {doc} (PDF)
                     </li>
                   ))}
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-inner border border-gray-200">
                 <h4 className="font-oswald font-bold uppercase mb-4 text-fplp-red">Canal de Ética</h4>
                 <p className="text-xs text-gray-500 mb-6">Canal independente para recebimento de denúncias ou sugestões sobre a conduta ética da federação e seus membros.</p>
                 <button className="w-full bg-fplp-blue text-white py-3 rounded-lg font-bold uppercase text-xs">Acessar Canal</button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Federation;
