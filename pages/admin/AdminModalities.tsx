import React, { useState } from 'react';
import { useAdminData } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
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
  const { modalities, addModality, updateModality, deleteModality, theme } = useAdminData();
  const themeConfig = getAdminTheme(theme);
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
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <h2 className={`text-2xl font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
            <Swords className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} size={24} />
            Gestão de Modalidades & Paradesporto
          </h2>
          <p className={`text-xs ${themeConfig.textMuted}`}>
            Cadastre novas artes marciais, configure regras paradesportivas e gerencie as modalidades ativas no Pará.
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 ${themeConfig.btnPrimary}`}
        >
          <Plus size={16} /> Cadastrar Nova Modalidade
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl shadow-xs ${themeConfig.cardBg}`}>
        <div className="relative w-full sm:w-80">
          <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
          <input
            type="text"
            placeholder="Buscar modalidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-hidden ${themeConfig.inputBg}`}
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
              filterType === 'all'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-fplp-blue text-white')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
            }`}
          >
            Todas ({modalities.length})
          </button>
          <button
            onClick={() => setFilterType('para')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap flex items-center gap-1 ${
              filterType === 'para'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-fplp-red text-white')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
            }`}
          >
            <Accessibility size={14} /> Paradesporto ({modalities.filter(m => m.isPara).length})
          </button>
          <button
            onClick={() => setFilterType('regular')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
              filterType === 'regular'
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white' : 'bg-gray-800 text-white')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-400 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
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
            className={`rounded-2xl shadow-xs overflow-hidden hover:shadow-md transition-all flex flex-col group ${themeConfig.cardBg}`}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
              <img 
                src={mod.imageUrl} 
                alt={mod.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute top-3 left-3 flex gap-2">
                {mod.isPara ? (
                  <span className="bg-fplp-red text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                    <Accessibility size={12} /> Paradesporto
                  </span>
                ) : (
                  <span className="bg-gray-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    Convencional
                  </span>
                )}
              </div>
            </div>

            <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <h3 className={`text-xl font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>{mod.name}</h3>
                <p className={`text-xs mt-2 line-clamp-3 leading-relaxed ${themeConfig.textSecondary}`}>{mod.description}</p>
              </div>

              <div className={`pt-4 border-t flex items-center justify-between ${themeConfig.borderSubtle}`}>
                <span className={`text-[11px] font-semibold ${themeConfig.textMuted}`}>Status: Homologada</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(mod)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 px-2.5 ${themeConfig.btnSecondary}`}
                  >
                    <Edit3 size={14} /> Editar
                  </button>
                  <button
                    onClick={() => handleDelete(mod.id, mod.name)}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnDanger}`}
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
        <div className={`text-center py-16 rounded-2xl ${themeConfig.cardBg}`}>
          <Swords size={36} className={`mx-auto mb-2 ${themeConfig.textMuted}`} />
          <p className={`text-sm font-bold uppercase ${themeConfig.textSecondary}`}>Nenhuma modalidade encontrada com os filtros atuais.</p>
        </div>
      )}

      {/* MODAL: ADD / EDIT MODALITY */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.cardBg}`}>
            <div className={`p-5 flex items-center justify-between ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : 'bg-fplp-blue text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingModality ? `Editar Modalidade: ${editingModality.name}` : 'Cadastrar Nova Modalidade'}
              </h3>
              <button onClick={() => setModalOpen(false)} className={themeConfig.isContrast ? 'text-black hover:text-black/70' : 'text-white/80 hover:text-white'}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveModality} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Nome da Modalidade</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Karatê, Parajudô, Wrestling..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Descrição Oficial e Histórico</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Breve resumo da modalidade, regras e atuação no Pará..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>URL da Imagem de Capa</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className={`p-4 rounded-xl border flex items-center justify-between ${themeConfig.cardSubtleBg} ${themeConfig.border}`}>
                <div>
                  <h4 className={`font-bold text-sm flex items-center gap-1.5 ${themeConfig.textPrimary}`}>
                    <Accessibility size={16} className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-red'} />
                    Categoria Paradesporto
                  </h4>
                  <p className={`text-[11px] ${themeConfig.textMuted}`}>Habilita classificação funcional e regras paradesportivas para atletas PCD.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isPara}
                    onChange={(e) => setFormData({ ...formData, isPara: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-fplp-red"></div>
                </label>
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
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
