import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Accessibility, FileText, Calendar } from 'lucide-react';
import { useAdminData } from '../context/AdminDataContext';
import { getPageContent } from '../lib/affiliationApi';
import type { PageContent } from '../lib/affiliationMappers';

const iconFor = (titulo: string) => {
  const t = titulo.toLowerCase();
  if (t.includes('classifica')) return FileText;
  if (t.includes('clube')) return Users;
  if (t.includes('evento') || t.includes('calend')) return Calendar;
  return Shield;
};

const ParaSports: React.FC = () => {
  const { modalities } = useAdminData();
  const [page, setPage] = useState<PageContent | null>(null);

  useEffect(() => {
    void getPageContent('paradesporto').then(setPage);
  }, []);

  const content = (page?.conteudo || {}) as {
    badge?: string;
    visao_titulo?: string;
    visao_texto?: string;
    destaques?: { titulo: string; texto: string }[];
    pioneirismo?: string;
    imagens?: string[];
    recursos?: { titulo: string; texto: string; cta: string; link: string }[];
  };

  const paraModalities = modalities.filter((m) => m.isPara);
  const destaques = content.destaques || [
    { titulo: 'Acessibilidade', texto: 'Ginásios e CTs adaptados para todos.' },
    { titulo: 'Classificação Funcional', texto: 'Processos justos e transparentes.' },
  ];
  const recursos = content.recursos || [
    {
      titulo: 'Classificação',
      texto: 'Acesse os guias de classificação funcional para as modalidades adaptadas.',
      cta: 'Ver Documentos',
      link: '/federacao',
    },
    {
      titulo: 'Clubes Inclusivos',
      texto: 'Lista de academias e clubes afiliados capacitados para o paradesporto.',
      cta: 'Buscar Unidades',
      link: '/filiacao',
    },
    {
      titulo: 'Eventos Específicos',
      texto: 'Confira o calendário de festivais, seletivas e torneios paradesportivos.',
      cta: 'Ver Calendário',
      link: '/competicoes',
    },
  ];
  const imagens = content.imagens || [
    'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=400&h=500',
    'https://images.unsplash.com/photo-1549444226-ee961914244a?auto=format&fit=crop&w=400&h=240',
  ];

  return (
    <div className="bg-white">
      <section className="relative h-[400px] flex items-center bg-gray-900 overflow-hidden">
        <img
          src={
            page?.heroImagem ||
            'https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=1600'
          }
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
          alt="Paradesporto"
        />
        <div className="max-w-7xl mx-auto px-6 md:px-16 relative z-10 text-white">
          <span className="bg-fplp-blue text-white px-4 py-1 text-sm font-bold uppercase tracking-wider mb-4 inline-block">
            {content.badge || 'Inclusão em Foco'}
          </span>
          <h1 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-6 leading-tight max-w-2xl">
            {page?.titulo || 'O Paradesporto na FPLP'}
          </h1>
          <p className="text-xl opacity-90 max-w-xl">
            {page?.subtitulo ||
              'Acreditamos que o esporte não conhece limites. A FPLP é pioneira no fomento das lutas adaptadas no Norte do Brasil.'}
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-oswald font-bold uppercase text-fplp-blue">
              {content.visao_titulo || 'Nossa Visão de Inclusão'}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {content.visao_texto ||
                'O paradesporto na FPLP não é uma seção à parte, mas uma parte fundamental da nossa estrutura.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {destaques.map((d, i) => (
                <div key={d.titulo} className="flex items-start space-x-3">
                  <div className={`p-2 rounded ${i % 2 === 0 ? 'bg-fplp-red/10 text-fplp-red' : 'bg-fplp-blue/10 text-fplp-blue'}`}>
                    {i % 2 === 0 ? <Accessibility size={24} /> : <Shield size={24} />}
                  </div>
                  <div>
                    <h4 className="font-bold">{d.titulo}</h4>
                    <p className="text-xs text-gray-500">{d.texto}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src={imagens[0]} className="rounded shadow-lg w-full h-full object-cover" alt="" />
            <div className="space-y-4">
              <img
                src={imagens[1] || imagens[0]}
                className="rounded shadow-lg w-full h-[240px] object-cover"
                alt=""
              />
              <div className="bg-fplp-red p-6 text-white rounded shadow-lg">
                <h4 className="font-oswald font-bold uppercase mb-2">Pioneirismo</h4>
                <p className="text-xs opacity-90">
                  {content.pioneirismo ||
                    'Somos a primeira federação estadual a ter uma diretoria exclusiva de paradesporto.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {paraModalities.length > 0 && (
        <section className="pb-10 max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-2xl font-oswald font-bold uppercase mb-6 text-fplp-blue">
            Modalidades Paradesportivas
          </h2>
          <div className="flex flex-wrap gap-3">
            {paraModalities.map((m) => (
              <Link
                key={m.id}
                to="/modalidades"
                className="px-4 py-2 bg-gray-100 hover:bg-fplp-blue hover:text-white rounded-lg text-sm font-bold uppercase transition-colors"
              >
                {m.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl font-oswald font-bold uppercase text-center mb-16">Recursos do Atleta</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recursos.map((r) => {
              const Icon = iconFor(r.titulo);
              return (
                <div
                  key={r.titulo}
                  className="bg-white p-8 rounded shadow-sm border border-gray-100 hover:border-fplp-blue transition-colors text-center"
                >
                  <Icon className="mx-auto text-fplp-blue mb-4" size={48} />
                  <h3 className="text-xl font-oswald font-bold uppercase mb-4">{r.titulo}</h3>
                  <p className="text-sm text-gray-500 mb-6">{r.texto}</p>
                  <Link to={r.link || '/'} className="text-fplp-blue font-bold uppercase text-xs hover:underline">
                    {r.cta || 'Saiba mais'}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ParaSports;
