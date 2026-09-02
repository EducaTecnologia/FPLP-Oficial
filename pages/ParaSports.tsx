
import React from 'react';
import { Shield, Users, Accessibility, FileText, Calendar } from 'lucide-react';

const ParaSports: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center bg-gray-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1600" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
          alt="Paradesporto"
        />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-white">
          <span className="bg-fplp-blue text-white px-4 py-1 text-sm font-bold uppercase tracking-wider mb-4 inline-block">
            Inclusão em Foco
          </span>
          <h1 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-6 leading-tight max-w-2xl">
            O Paradesporto na FPLP
          </h1>
          <p className="text-xl opacity-90 max-w-xl">
            Acreditamos que o esporte não conhece limites. A FPLP é pioneira no fomento das lutas adaptadas no Norte do Brasil.
          </p>
        </div>
      </section>

      {/* Intro section */}
      <section className="py-20 max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-oswald font-bold uppercase text-fplp-blue">Nossa Visão de Inclusão</h2>
            <p className="text-gray-600 leading-relaxed">
              O paradesporto na FPLP não é uma seção à parte, mas uma parte fundamental da nossa estrutura. Trabalhamos para garantir que atletas com deficiência física, visual ou intelectual tenham acesso às mesmas oportunidades de treinamento, competição e pódio que qualquer outro atleta.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
               <div className="flex items-start space-x-3">
                 <div className="bg-fplp-red/10 p-2 rounded text-fplp-red">
                   <Accessibility size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold">Acessibilidade</h4>
                   <p className="text-xs text-gray-500">Ginásios e CTs adaptados para todos.</p>
                 </div>
               </div>
               <div className="flex items-start space-x-3">
                 <div className="bg-fplp-blue/10 p-2 rounded text-fplp-blue">
                   <Shield size={24} />
                 </div>
                 <div>
                   <h4 className="font-bold">Classificação Funcional</h4>
                   <p className="text-xs text-gray-500">Processos justos e transparentes.</p>
                 </div>
               </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <img src="https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&h=500" className="rounded shadow-lg w-full h-full object-cover" />
             <div className="space-y-4">
               <img src="https://images.unsplash.com/photo-1549444226-ee961914244a?auto=format&fit=crop&w=400&h=240" className="rounded shadow-lg w-full h-[240px] object-cover" />
               <div className="bg-fplp-red p-6 text-white rounded shadow-lg">
                  <h4 className="font-oswald font-bold uppercase mb-2">Pioneirismo</h4>
                  <p className="text-xs opacity-90">Somos a primeira federação estadual a ter uma diretoria exclusiva de paradesporto.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Action cards */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl font-oswald font-bold uppercase text-center mb-16">Recursos do Atleta</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded shadow-sm border border-gray-100 hover:border-fplp-blue transition-colors text-center">
              <FileText className="mx-auto text-fplp-blue mb-4" size={48} />
              <h3 className="text-xl font-oswald font-bold uppercase mb-4">Classificação</h3>
              <p className="text-sm text-gray-500 mb-6">Acesse os guias de classificação funcional para as modalidades de Karatê, Judô e Wrestling adaptados.</p>
              <button className="text-fplp-blue font-bold uppercase text-xs hover:underline">Ver Documentos</button>
            </div>
            <div className="bg-white p-8 rounded shadow-sm border border-gray-100 hover:border-fplp-blue transition-colors text-center">
              <Users className="mx-auto text-fplp-blue mb-4" size={48} />
              <h3 className="text-xl font-oswald font-bold uppercase mb-4">Clubes Inclusivos</h3>
              <p className="text-sm text-gray-500 mb-6">Lista de academias e clubes afiliados que possuem estrutura e professores capacitados para o paradesporto.</p>
              <button className="text-fplp-blue font-bold uppercase text-xs hover:underline">Buscar Unidades</button>
            </div>
            <div className="bg-white p-8 rounded shadow-sm border border-gray-100 hover:border-fplp-blue transition-colors text-center">
              <Calendar className="mx-auto text-fplp-blue mb-4" size={48} />
              <h3 className="text-xl font-oswald font-bold uppercase mb-4">Eventos Específicos</h3>
              <p className="text-sm text-gray-500 mb-6">Confira o calendário de festivais, seletivas e torneios paradesportivos regionais.</p>
              <button className="text-fplp-blue font-bold uppercase text-xs hover:underline">Ver Calendário</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ParaSports;
