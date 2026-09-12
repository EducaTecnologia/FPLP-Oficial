import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminData } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { NewsItem } from '../../types';
import { 
  Newspaper, 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  X, 
  Search, 
  Eye, 
  Tag, 
  CheckCircle2, 
  ExternalLink,
  Flame,
  User,
  Clock,
  Sparkles,
  Heading,
  Quote,
  List,
  Image as ImageIcon,
  BookOpen
} from 'lucide-react';

interface AdminNewsProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

const PRESET_IMAGES = [
  { label: 'Karatê Competição', url: 'https://www.guaranyjunior.com.br/wp-content/uploads/2024/12/Academia-Machida-no-Campeonato-Paraense-de-Karate-1.jpg' },
  { label: 'Reunião & Diretoria', url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop' },
  { label: 'Governo & Parcerias', url: 'https://www.agenciapara.com.br/midias/2017/grandes/82175_262841.jpg' },
  { label: 'Judô & Pódio', url: 'https://s2-ge.glbimg.com/3ilbsPi2b5N6X3D61v0R3-4weLU=/0x0:1600x1132/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2024/d/S/UrzVwhT3aB4PGhxVbyEQ/whatsapp-image-2024-04-09-at-15.54.53.jpeg' },
  { label: 'Jiu-Jitsu Tatame', url: 'https://www.agenciapara.com.br/midias/2017/grandes/488f2051-5d21-41df-a889-1d7a43b891c9.jpg' },
  { label: 'Wrestling & Treino', url: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800' }
];

export const AdminNews: React.FC<AdminNewsProps> = ({ onShowToast }) => {
  const { newsList, addNews, updateNews, deleteNews, theme } = useAdminData();
  const themeConfig = getAdminTheme(theme);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'list' | 'editor'>('list');

  // Editor State
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: 'Assessoria de Comunicação FPLP',
    date: new Date().toLocaleDateString('pt-BR'),
    category: 'Competição',
    imageUrl: PRESET_IMAGES[0].url,
    readTime: '3 min',
    tagsInput: 'FPLP, ArtesMarciais, Pará',
    featured: false
  });

  const categories = ['Tudo', 'Competição', 'Evento', 'Resultados', 'Institucional', 'Parceria', 'Paradesporto', 'Editais'];

  const filteredNews = newsList.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartCreate = () => {
    setEditingNews(null);
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      author: 'Assessoria de Comunicação FPLP',
      date: new Date().toLocaleDateString('pt-BR'),
      category: 'Competição',
      imageUrl: PRESET_IMAGES[0].url,
      readTime: '3 min',
      tagsInput: 'FPLP, Lutas, Belém',
      featured: false
    });
    setActiveTab('editor');
  };

  const handleStartEdit = (item: NewsItem) => {
    setEditingNews(item);
    setFormData({
      title: item.title,
      excerpt: item.excerpt,
      content: item.content || '',
      author: item.author || 'Assessoria de Comunicação FPLP',
      date: item.date,
      category: item.category,
      imageUrl: item.imageUrl,
      readTime: item.readTime || '3 min',
      tagsInput: (item.tags || []).join(', ') || 'FPLP, Pará',
      featured: !!item.featured
    });
    setActiveTab('editor');
  };

  const handleInsertSnippet = (snippet: string) => {
    setFormData(prev => ({
      ...prev,
      content: prev.content ? `${prev.content}\n\n${snippet}` : snippet
    }));
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.excerpt.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Preencha o título e o resumo da notícia.');
      return;
    }

    const tagsArray = formData.tagsInput
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const payload = {
      title: formData.title.trim(),
      excerpt: formData.excerpt.trim(),
      content: formData.content.trim() || formData.excerpt.trim(),
      author: formData.author.trim(),
      date: formData.date,
      category: formData.category,
      imageUrl: formData.imageUrl || PRESET_IMAGES[0].url,
      readTime: formData.readTime.trim() || '3 min',
      tags: tagsArray,
      featured: formData.featured
    };

    if (editingNews) {
      updateNews(editingNews.id, payload);
      onShowToast('success', 'Notícia Atualizada', `"${formData.title}" foi salva com sucesso.`);
    } else {
      addNews(payload);
      onShowToast('success', 'Artigo Publicado', `"${formData.title}" foi publicado no Blog e Portal FPLP.`);
    }

    setActiveTab('list');
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Tem certeza que deseja excluir a notícia "${title}"?`)) {
      deleteNews(id);
      onShowToast('warning', 'Notícia Removida', 'Artigo excluído do portal com sucesso.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header and Controls */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <div className="flex items-center gap-2">
            <span className={`p-2 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-purple-950/60 text-purple-400 border border-purple-800/60' : 'bg-purple-100 text-purple-700'}`}>
              <Newspaper size={24} />
            </span>
            <div>
              <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
                Módulo Blog & Gestão de Notícias
              </h2>
              <p className={`text-xs ${themeConfig.textMuted}`}>
                Redija, edite e publique reportagens completas, editais e comunicados com visualização em tempo real.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
              activeTab === 'list'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-slate-900 text-white shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 border border-yellow-400 hover:bg-yellow-400/20' : themeConfig.isDark ? 'text-slate-400 hover:text-white border border-slate-800' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50')
            }`}
          >
            Todas as Notícias ({newsList.length})
          </button>
          <button
            onClick={handleStartCreate}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 ${themeConfig.btnPrimary}`}
          >
            <Plus size={16} /> Nova Notícia (Blog)
          </button>
        </div>
      </div>

      {/* TAB 1: LIST VIEW */}
      {activeTab === 'list' && (
        <div className="space-y-6">
          {/* Filter and Search Bar */}
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl shadow-xs ${themeConfig.cardBg}`}>
            <div className="relative w-full sm:w-80">
              <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar notícias por título ou resumo..."
                className={`w-full pl-9 pr-4 py-2 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === 'Tudo' ? 'all' : cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                    (selectedCategory === 'all' && cat === 'Tudo') || selectedCategory === cat
                      ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-fplp-blue text-white')
                      : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Table / Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <div 
                key={item.id} 
                className={`rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${themeConfig.cardBg}`}
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-fplp-red text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                        {item.category}
                      </span>
                      {item.featured && (
                        <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                          <Flame size={11} fill="currentColor" /> Destaque
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className={`flex items-center gap-2 text-xs font-semibold mb-2 ${themeConfig.textMuted}`}>
                      <Calendar size={13} className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} />
                      <span>{item.date}</span>
                      <span>•</span>
                      <User size={13} className={themeConfig.textMuted} />
                      <span className="truncate max-w-[120px]">{item.author || 'Assessoria FPLP'}</span>
                    </div>

                    <h3 className={`font-oswald font-bold text-base leading-snug uppercase mb-2 line-clamp-2 ${themeConfig.textPrimary}`}>
                      {item.title}
                    </h3>
                    <p className={`text-xs line-clamp-2 leading-relaxed ${themeConfig.textSecondary}`}>
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className={`px-5 py-3.5 border-t flex items-center justify-between ${themeConfig.cardSubtleBg} ${themeConfig.borderSubtle}`}>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/noticias/${item.id}`)}
                      className={`flex items-center gap-1 text-[11px] font-bold transition-colors uppercase tracking-wider ${
                        themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : 'text-fplp-blue hover:text-blue-800'
                      }`}
                      title="Abrir no portal"
                    >
                      <Eye size={14} /> Ver Artigo
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleStartEdit(item)}
                      className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      title="Editar Notícia"
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
                      title="Excluir Notícia"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className={`p-12 text-center rounded-2xl ${themeConfig.cardBg}`}>
              <Newspaper className={`mx-auto mb-3 ${themeConfig.textMuted}`} size={48} />
              <p className={`text-sm font-bold uppercase ${themeConfig.textPrimary}`}>Nenhuma notícia encontrada</p>
              <p className={`text-xs mt-1 ${themeConfig.textMuted}`}>Experimente buscar por outros termos ou crie uma nova publicação.</p>
              <button
                onClick={handleStartCreate}
                className={`mt-4 px-4 py-2 rounded-xl text-xs font-bold uppercase ${themeConfig.btnPrimary}`}
              >
                Cadastrar Notícia
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BLOG EDITOR / REDAÇÃO */}
      {activeTab === 'editor' && (
        <form onSubmit={handleSaveNews} className="space-y-6">
          <div className={`rounded-3xl p-6 md:p-8 shadow-sm ${themeConfig.cardBg}`}>
            <div className={`flex items-center justify-between pb-6 mb-6 border-b ${themeConfig.border}`}>
              <div>
                <h3 className={`text-xl font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
                  <BookOpen className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} size={20} />
                  {editingNews ? 'Editar Notícia / Artigo' : 'Nova Publicação de Notícia / Blog FPLP'}
                </h3>
                <p className={`text-xs ${themeConfig.textMuted}`}>
                  Preencha os dados jornalísticos e o corpo do texto que será visualizado pelos atletas e visitantes do portal.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('list')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-6 py-2 rounded-xl text-xs font-bold uppercase shadow-md transition-all active:scale-95 flex items-center gap-1.5 ${themeConfig.btnPrimary}`}
                >
                  <CheckCircle2 size={16} />
                  {editingNews ? 'Salvar Alterações' : 'Publicar Notícia'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left 2 Cols: Main Editorial Fields */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-2 ${themeConfig.textSecondary}`}>
                    Título Principal da Notícia *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Ex: Karatê One Premier League 2026 abre temporada em Belém"
                    className={`w-full px-4 py-3 text-sm font-semibold rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase mb-2 ${themeConfig.textSecondary}`}>
                    Resumo / Subtítulo (Exibido no Card e Redes Sociais) *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.excerpt}
                    onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Breve resumo atraente de 1 a 2 frases para introduzir a reportagem..."
                    className={`w-full px-4 py-2.5 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>

                {/* Content Editor with Formatting Toolbar */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={`block text-xs font-bold uppercase ${themeConfig.textSecondary}`}>
                      Corpo Completo da Notícia (Texto Formatado)
                    </label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleInsertSnippet('### Subtítulo do Tópico')}
                        className={`p-1 px-2 rounded-md text-[11px] font-bold flex items-center gap-1 ${themeConfig.btnSecondary}`}
                        title="Inserir Subtítulo"
                      >
                        <Heading size={12} /> H3
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertSnippet('> "Frase ou depoimento oficial entre aspas aqui." — Nome da Autoridade')}
                        className={`p-1 px-2 rounded-md text-[11px] font-bold flex items-center gap-1 ${themeConfig.btnSecondary}`}
                        title="Inserir Citação em Destaque"
                      >
                        <Quote size={12} /> Citação
                      </button>
                      <button
                        type="button"
                        onClick={() => handleInsertSnippet('- Primeiro ponto relevante\n- Segundo ponto relevante\n- Terceiro ponto relevante')}
                        className={`p-1 px-2 rounded-md text-[11px] font-bold flex items-center gap-1 ${themeConfig.btnSecondary}`}
                        title="Inserir Lista"
                      >
                        <List size={12} /> Lista
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={12}
                    value={formData.content}
                    onChange={e => setFormData({ ...formData, content: e.target.value })}
                    placeholder={`Escreva os detalhes da notícia, parágrafos, depoimentos e cronogramas.
Você pode usar:
### Para subtítulos
> Para citações em destaque
Separe os parágrafos com uma linha em branco.`}
                    className={`w-full px-4 py-3 text-xs leading-relaxed font-mono rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                  <p className={`text-[11px] mt-1 ${themeConfig.textMuted}`}>
                    Dica: Pressione "Citação" ou "H3" acima para inserir blocos de destaque instantâneos.
                  </p>
                </div>
              </div>

              {/* Right 1 Col: Metadata, Category & Image Picker */}
              <div className={`space-y-6 p-5 rounded-2xl border ${themeConfig.cardSubtleBg} ${themeConfig.border}`}>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-2 ${themeConfig.textSecondary}`}>
                    Categoria da Publicação
                  </label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className={`w-full px-3 py-2.5 text-xs rounded-xl font-medium focus:outline-hidden ${themeConfig.selectBg}`}
                  >
                    {categories.filter(c => c !== 'Tudo').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>
                      Data
                    </label>
                    <input
                      type="text"
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      placeholder="DD/MM/AAAA"
                      className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>
                      Tempo de Leitura
                    </label>
                    <input
                      type="text"
                      value={formData.readTime}
                      onChange={e => setFormData({ ...formData, readTime: e.target.value })}
                      placeholder="3 min"
                      className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>
                    Autor / Redação
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={e => setFormData({ ...formData, author: e.target.value })}
                    placeholder="Assessoria de Comunicação FPLP"
                    className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>
                    Tags (separadas por vírgula)
                  </label>
                  <input
                    type="text"
                    value={formData.tagsInput}
                    onChange={e => setFormData({ ...formData, tagsInput: e.target.value })}
                    placeholder="Karatê, Seletiva, Pará, Belém"
                    className={`w-full px-3 py-2 text-xs rounded-xl focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>

                {/* Featured Toggle */}
                <div className={`pt-2 border-t ${themeConfig.border}`}>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={e => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-4 h-4 rounded text-fplp-red focus:ring-fplp-red"
                    />
                    <div>
                      <span className={`text-xs font-bold uppercase flex items-center gap-1 ${themeConfig.textPrimary}`}>
                        <Flame size={13} className="text-amber-500" /> Destaque Principal
                      </span>
                      <p className={`text-[10px] ${themeConfig.textMuted}`}>Exibir em destaque com badge especial na Home.</p>
                    </div>
                  </label>
                </div>

                {/* Cover Image Picker */}
                <div className={`pt-2 border-t ${themeConfig.border} space-y-3`}>
                  <label className={`block text-xs font-bold uppercase ${themeConfig.textSecondary}`}>
                    Imagem de Capa (URL)
                  </label>
                  <input
                    type="text"
                    value={formData.imageUrl}
                    onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://exemplo.com/foto.jpg"
                    className={`w-full px-3 py-2 text-xs rounded-xl truncate focus:outline-hidden ${themeConfig.inputBg}`}
                  />

                  {formData.imageUrl && (
                    <div className={`aspect-[16/9] rounded-xl overflow-hidden border relative ${themeConfig.border}`}>
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div>
                    <span className={`text-[10px] font-bold uppercase block mb-1.5 ${themeConfig.textMuted}`}>
                      Ou escolha uma imagem do acervo:
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {PRESET_IMAGES.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setFormData({ ...formData, imageUrl: img.url })}
                          className={`aspect-video rounded-lg overflow-hidden border transition-all ${
                            formData.imageUrl === img.url ? 'ring-2 ring-fplp-red border-transparent scale-95' : 'opacity-70 hover:opacity-100'
                          }`}
                          title={img.label}
                        >
                          <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
