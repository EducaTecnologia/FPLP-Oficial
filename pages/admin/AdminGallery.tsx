import React, { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { 
  Image as ImageIcon, 
  Video, 
  Plus, 
  Trash2, 
  Edit3, 
  Play, 
  X, 
  Search, 
  Camera,
  Maximize2
} from 'lucide-react';

interface AdminGalleryProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminGallery: React.FC<AdminGalleryProps> = ({ onShowToast }) => {
  const { galleryItems, addGalleryItem, updateGalleryItem, deleteGalleryItem } = useAdminData();
  const [filter, setFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [search, setSearch] = useState('');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<{ id: string; type: 'photo' | 'video'; url: string; title: string; date?: string; event?: string } | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    type: 'photo' as 'photo' | 'video',
    url: '',
    event: 'Campeonato Paraense 2026',
    date: new Date().toLocaleDateString('pt-BR')
  });

  const filteredItems = galleryItems.filter(item => {
    const matchesFilter = filter === 'all' || item.type === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleOpenModal = (item?: any) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        type: item.type,
        url: item.url,
        event: item.event || 'Circuito Paraense',
        date: item.date || new Date().toLocaleDateString('pt-BR')
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        type: 'photo',
        url: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200',
        event: 'Campeonato Paraense 2026',
        date: new Date().toLocaleDateString('pt-BR')
      });
    }
    setModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.url) {
      onShowToast('error', 'Campos Obrigatórios', 'Insira título e URL da mídia.');
      return;
    }

    if (editingItem) {
      updateGalleryItem(editingItem.id, formData);
      onShowToast('success', 'Mídia Atualizada', `"${formData.title}" foi atualizada.`);
    } else {
      addGalleryItem(formData);
      onShowToast('success', 'Mídia Cadastrada', `"${formData.title}" adicionada à Galeria Oficial.`);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Remover "${title}" da galeria?`)) {
      deleteGalleryItem(id);
      onShowToast('warning', 'Mídia Excluída', 'Item removido da galeria.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
            <Camera className="text-emerald-600" size={24} />
            Gestão da Galeria de Fotos e Vídeos
          </h2>
          <p className="text-xs text-gray-500">
            Armazene registros visuais de campeonatos, pódios, dojos filiados e transmissões esportivas.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-800 transition-all shadow-md active:scale-95"
        >
          <Plus size={16} /> Adicionar Nova Mídia
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por título ou evento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-fplp-blue"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
              filter === 'all' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Todas ({galleryItems.length})
          </button>
          <button
            onClick={() => setFilter('photo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors flex items-center gap-1 ${
              filter === 'photo' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Camera size={14} /> Fotos ({galleryItems.filter(i => i.type === 'photo').length})
          </button>
          <button
            onClick={() => setFilter('video')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors flex items-center gap-1 ${
              filter === 'video' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Video size={14} /> Vídeos ({galleryItems.filter(i => i.type === 'video').length})
          </button>
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-all flex flex-col"
          >
            <div className="relative aspect-square overflow-hidden bg-gray-100">
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <span className={`absolute top-2.5 left-2.5 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider text-white shadow-sm flex items-center gap-1 ${
                item.type === 'video' ? 'bg-red-600' : 'bg-black/70 backdrop-blur-xs'
              }`}>
                {item.type === 'video' ? <Video size={10} /> : <Camera size={10} />}
                {item.type === 'video' ? 'Vídeo' : 'Fotografia'}
              </span>
            </div>

            <div className="p-3.5 flex-grow flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-sm text-gray-900 line-clamp-1">{item.title}</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">{item.event || 'Galeria Oficial FPLP'}</p>
              </div>

              <div className="pt-3 mt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-semibold">{item.date || '2026'}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenModal(item)}
                    className="p-1 bg-blue-50 text-fplp-blue hover:bg-blue-100 rounded text-xs font-bold transition-colors"
                    title="Editar"
                  >
                    <Edit3 size={12} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-1 bg-red-50 text-fplp-red hover:bg-red-100 rounded text-xs font-bold transition-colors"
                    title="Excluir"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <Camera size={36} className="mx-auto text-gray-300 mb-2" />
          <p className="text-sm font-bold text-gray-500 uppercase">Nenhuma mídia encontrada com os filtros atuais.</p>
        </div>
      )}

      {/* MODAL: ADD / EDIT GALLERY ITEM */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingItem ? 'Editar Mídia da Galeria' : 'Adicionar Mídia à Galeria'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Título ou Legenda da Foto / Vídeo</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Ex: Cerimônia de Premiação Copa Pará 2026"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Tipo de Mídia</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  >
                    <option value="photo">Fotografia (Alta Resolução)</option>
                    <option value="video">Vídeo / Cobertura</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Evento Associado</label>
                  <input
                    type="text"
                    value={formData.event}
                    onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                    placeholder="Ex: Estadual de Judô"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">URL da Imagem ou Thumbnail de Vídeo</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-blue text-white rounded-xl font-bold uppercase tracking-wider hover:bg-blue-800 shadow-md"
                >
                  Salvar na Galeria
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
