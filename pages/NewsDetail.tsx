import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAdminData } from '../context/AdminDataContext';
import { 
  Calendar, 
  User, 
  Clock, 
  Share2, 
  ArrowLeft, 
  Tag, 
  ChevronRight, 
  Check, 
  MessageCircle, 
  Twitter, 
  Facebook,
  Bookmark,
  ExternalLink,
  Flame
} from 'lucide-react';

export const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { newsList } = useAdminData();
  const [copied, setCopied] = useState(false);

  // Scroll to top when opening news
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const newsItem = newsList.find(item => item.id === id) || newsList[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Confira essa notícia da FPLP: ${newsItem.title} - ${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`Confira: ${newsItem.title}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank');
  };

  // Related news
  const relatedNews = newsList.filter(item => item.id !== newsItem.id).slice(0, 3);

  // Default article content if not explicitly populated
  const articleContent = newsItem.content || `
A Federação Paraense de Lutas e Paradesportos (FPLP) tem a honra de comunicar importantes avanços para o cenário esportivo de artes marciais e paradesporto no Pará. Este marco reafirma o compromisso contínuo com a capacitação técnica, inclusão de paratletas e expansão do calendário competitivo oficial em 2026.

### Fortalecimento do Calendário Esportivo Oficial
Com a realização de etapas homologadas nas principais regiões do estado — incluindo a Região Metropolitana de Belém, Marajó, Baixo Amazonas e Carajás —, a FPLP consolida um circuito de alto rendimento para judocas, caratecas, lutadores de jiu-jitsu, boxeadores e atletas de wrestling.

> "Nosso propósito é proporcionar tatames de nível internacional para que os atletas paraenses disputem medalhas com segurança, arbitragem qualificada e suporte técnico de primeiro mundo." — Diretoria Técnica da FPLP.

### Integração e Paradesporto
Um dos pilares desta iniciativa é a integração total dos paratletas. As competições passam a contar com chaves dedicadas e acessibilidade arquitetônica nos ginásios, além de bancas de Classificação Funcional reconhecidas pelo Comitê Paralímpico Brasileiro (CPB).

### Próximos Passos e Inscrições
Os atletas e agremiações filiadas podem acompanhar os editais, cronogramas de pesagem e listas de inscritos diretamente através da Área do Atleta e da Central de Notícias no portal da federação.
  `.trim();

  // Simple markdown-to-html paragraph formatter
  const formattedParagraphs = articleContent.split('\n\n').map((block, index) => {
    if (block.startsWith('### ')) {
      return (
        <h3 key={index} className="text-xl md:text-2xl font-oswald font-bold text-gray-900 mt-8 mb-4 uppercase tracking-tight">
          {block.replace('### ', '')}
        </h3>
      );
    }
    if (block.startsWith('> ')) {
      return (
        <blockquote key={index} className="border-l-4 border-fplp-red pl-5 py-3 my-6 bg-red-50/70 rounded-r-xl italic text-gray-800 font-medium">
          {block.replace('> ', '')}
        </blockquote>
      );
    }
    return (
      <p key={index} className="text-gray-700 text-base md:text-lg leading-relaxed mb-6 font-normal">
        {block}
      </p>
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Top Header / Breadcrumb Bar */}
      <div className="bg-slate-900 text-white py-8 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-4 font-semibold">
            <Link to="/" className="hover:text-white transition-colors">Início</Link>
            <ChevronRight size={14} />
            <Link to="/noticias" className="hover:text-white transition-colors">Notícias</Link>
            <ChevronRight size={14} />
            <span className="text-fplp-red truncate max-w-[200px] sm:max-w-xs">{newsItem.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-fplp-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              {newsItem.category}
            </span>
            {newsItem.featured && (
              <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <Flame size={13} fill="currentColor" /> Destaque
              </span>
            )}
            <span className="text-slate-400 text-xs flex items-center gap-1">
              <Calendar size={13} className="text-fplp-red" />
              {newsItem.date}
            </span>
            <span className="text-slate-400 text-xs flex items-center gap-1">
              <Clock size={13} className="text-fplp-red" />
              {newsItem.readTime || '3 min de leitura'}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-oswald font-black uppercase text-white leading-tight tracking-tight mb-4">
            {newsItem.title}
          </h1>

          <p className="text-slate-300 text-base md:text-xl font-normal leading-relaxed max-w-4xl">
            {newsItem.excerpt}
          </p>

          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold">
                <User size={16} />
              </div>
              <div>
                <p className="text-slate-200 font-bold">{newsItem.author || 'Assessoria de Comunicação FPLP'}</p>
                <p className="text-slate-500">Federação Paraense de Lutas e Paradesportos</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/noticias')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors"
              >
                <ArrowLeft size={14} /> Voltar para Notícias
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        <article className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 md:p-12">
          {/* Main Cover Image */}
          <div className="rounded-2xl overflow-hidden mb-10 shadow-md aspect-[16/9] max-h-[500px] w-full relative">
            <img 
              src={newsItem.imageUrl} 
              alt={newsItem.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white text-xs font-semibold bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full">
              Foto oficial • FPLP Pará
            </div>
          </div>

          {/* Social Share Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-8 border-y border-slate-100 bg-slate-50/60 rounded-xl px-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600 uppercase tracking-wider">
              <Share2 size={16} className="text-fplp-red" />
              Compartilhe:
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShareWhatsApp}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
                title="Compartilhar no WhatsApp"
              >
                <MessageCircle size={14} /> WhatsApp
              </button>
              <button
                onClick={handleShareTwitter}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
                title="Compartilhar no X (Twitter)"
              >
                <Twitter size={14} /> X
              </button>
              <button
                onClick={handleShareFacebook}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
                title="Compartilhar no Facebook"
              >
                <Facebook size={14} /> Facebook
              </button>
              <button
                onClick={handleCopyLink}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs ${
                  copied 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300' 
                    : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                }`}
                title="Copiar link"
              >
                {copied ? <Check size={14} /> : <Share2 size={14} />}
                {copied ? 'Copiado!' : 'Copiar Link'}
              </button>
            </div>
          </div>

          {/* Formatted Article Body */}
          <div className="prose prose-slate max-w-none text-slate-800">
            {formattedParagraphs}
          </div>

          {/* Tags */}
          {newsItem.tags && newsItem.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1 mr-2">
                <Tag size={13} /> Tags:
              </span>
              {newsItem.tags.map((tag, i) => (
                <span key={i} className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Institutional Box */}
          <div className="mt-12 p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="font-oswald text-xl uppercase font-bold text-white">Federação Paraense de Lutas e Paradesportos</h4>
              <p className="text-xs text-slate-300">Acompanhe todos os editais, carteira digital do atleta e rankings estaduais.</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button 
                onClick={() => navigate('/filiacao')}
                className="bg-fplp-red hover:bg-fplp-red-600 text-white font-bold text-xs uppercase px-5 py-2.5 rounded-xl transition-all shadow-md"
              >
                Filie-se à FPLP
              </button>
              <button 
                onClick={() => navigate('/noticias')}
                className="bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase px-5 py-2.5 rounded-xl transition-all"
              >
                Mais Notícias
              </button>
            </div>
          </div>
        </article>

        {/* Related News Section */}
        {relatedNews.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-oswald font-bold uppercase text-slate-900">Outras Notícias Recentes</h3>
                <p className="text-xs text-slate-500">Fique por dentro das últimas novidades da FPLP</p>
              </div>
              <Link to="/noticias" className="text-xs font-bold text-fplp-red uppercase tracking-wider hover:underline flex items-center gap-1">
                Ver Todas <ChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedNews.map(item => (
                <div 
                  key={item.id}
                  onClick={() => navigate(`/noticias/${item.id}`)}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute top-3 left-3 bg-fplp-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 font-semibold mb-2 block">{item.date}</span>
                      <h4 className="font-oswald font-bold text-base text-slate-900 group-hover:text-fplp-blue transition-colors uppercase leading-snug line-clamp-2 mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-fplp-red uppercase tracking-wider">
                      <span>Leia Mais</span>
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
