import React, { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { Modality } from '../../types';
import { 
  Swords, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  X, 
  Search, 
  ShieldAlert, 
  Accessibility,
  Flame
} from 'lucide-react';

interface AdminModalitiesProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminModalities: React.FC<AdminModalitiesProps> = ({ onShowToast }) => {
  const { modalities, addModality, updateModality, deleteModality } = useAdminData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'para' | 'regular'>('all');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingModality, setEditingModality] = useState<Modality | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    isPara: true
  });

  const filteredModalities = modalities.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.description.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterType === 'para') return matchesSearch && m.isPara;
    if (filterType === 'regular') return matchesSearch && !m.isPara;
    return matchesSearch;
  });

  const handleOpenModal = (mod?: Modality) => {
    if (mod) {
      setEditingModality(mod);
      setFormData({
        name: mod.name,
        description: mod.description,
        imageUrl: mod.imageUrl,
        isPara: mod.isPara
      });
    } else {
      setEditingModality(null);
      setFormData({
        name: '',
        description: '',
        imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=800',
        isPara: true
      });
    }
    setModalOpen(true);
  };

  const handleSaveModality = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      onShowToast('error', 'Campos Obrigatórios', 'Nome e descrição da modalidade são obrigatórios.');
      return;
    }

    if (editingModality) {
      updateModality(editingModality.id, formData);
      onShowToast('success', 'Modalidade Atualizada', `A modalidade ${formData.name} foi atualizada.`);
    } else {
      addModality(formData);
      onShowToast('success', 'Modalidade Cadastrada', `A modalidade ${formData.name} foi adicionada ao quadro oficial.`);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover a modalidade "${name}" do quadro oficial?`)) {
      deleteModality(id);
      onShowToast('warning', 'Modalidade Removida', `${name} foi excluída da federação.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
            <Swords className="text-fplp-red" size={24} />
            Gestão de Modalidades & Paradesporto
          </h2>
          <p className="text-xs text-gray-500">
            Cadastre novas artes marciais, configure regras paradesportivas e gerencie as modalidades ativas no Pará.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-800 transition-all shadow-md active:scale-95"
        >
          <Plus size={16} /> Cadastrar Nova Modalidade
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar modalidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-fplp-blue"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
              filterType === 'all' ? 'bg-fplp-blue text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Todas ({modalities.length})
          </button>
          <button
            onClick={() => setFilterType('para')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap flex items-center gap-1 ${
              filterType === 'para' ? 'bg-fplp-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Accessibility size={14} /> Paradesporto ({modalities.filter(m => m.isPara).length})
          </button>
          <button
            onClick={() => setFilterType('regular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
              filterType === 'regular' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Convencional ({modalities.filter(m => !m.isPara).length})
          </button>
        </div>
      </div>

      {/* Modalities Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModalities.map((mod) => (
          <div 
            key={mod.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all flex flex-col group"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
              <img 
                src={mod.imageUrl} 
                alt={mod.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 flex gap-2">
                {mod.isPara ? (
                  <span className="bg-fplp-red text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                    <Accessibility size={12} /> Paradesporto
                  </span>
                ) : (
                  <span className="bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Convencional
                  </span>
                )}
              </div>
            </div>

            <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl font-oswald font-bold uppercase text-gray-900">{mod.name}</h3>
                <p className="text-xs text-gray-600 mt-2 line-clamp-3 leading-relaxed">{mod.description}</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-gray-400">Status: Homologada</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(mod)}
                    className="p-1.5 bg-blue-50 text-fplp-blue hover:bg-blue-100 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 px-2.5"
                  >
                    <Edit3 size={14} /> Editar
                  </button>
                  <button
                    onClick={() => handleDelete(mod.id, mod.name)}
                    className="p-1.5 bg-red-50 text-fplp-red hover:bg-red-100 rounded-lg text-xs font-bold transition-colors"
                    title="Excluir Modalidade"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredModalities.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
          <Swords size={36} className="mx-auto text-gray-300 mb-2" />
          <p className="text-sm font-bold text-gray-500 uppercase">Nenhuma modalidade encontrada com os filtros atuais.</p>
        </div>
      )}

      {/* MODAL: ADD / EDIT MODALITY */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingModality ? `Editar Modalidade: ${editingModality.name}` : 'Cadastrar Nova Modalidade'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveModality} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Nome da Modalidade</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Karatê, Parajudô, Wrestling..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Descrição Oficial e Histórico</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Breve resumo da modalidade, regras e atuação no Pará..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">URL da Imagem de Capa</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5">
                    <Accessibility size={16} className="text-fplp-red" />
                    Categoria Paradesporto
                  </h4>
                  <p className="text-[11px] text-gray-500">Habilita classificação funcional e regras paradesportivas para atletas PCD.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPara}
                    onChange={(e) => setFormData({ ...formData, isPara: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-fplp-red"></div>
                </label>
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
                  Salvar Modalidade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
