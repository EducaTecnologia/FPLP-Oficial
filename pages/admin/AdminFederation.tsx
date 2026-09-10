import React, { useState } from 'react';
import { useAdminData, FederationDirector, TransparencyDoc } from '../../context/AdminDataContext';
import { 
  Building2, 
  Users, 
  FileText, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  CheckCircle2, 
  X, 
  Upload, 
  ExternalLink,
  ShieldCheck,
  Eye
} from 'lucide-react';

interface AdminFederationProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminFederation: React.FC<AdminFederationProps> = ({ onShowToast }) => {
  const { 
    federationInfo, 
    updateFederationHistory, 
    addDirector, 
    updateDirector, 
    deleteDirector, 
    addDocument, 
    deleteDocument 
  } = useAdminData();

  const [activeSubTab, setActiveSubTab] = useState<'historia' | 'diretoria' | 'transparencia'>('historia');

  // History State Form
  const [historyForm, setHistoryForm] = useState({
    historyTitle: federationInfo.historyTitle,
    historyText1: federationInfo.historyText1,
    historyText2: federationInfo.historyText2,
    historyImage: federationInfo.historyImage,
    ethicsEmail: federationInfo.ethicsEmail,
    ethicsChannelText: federationInfo.ethicsChannelText,
  });

  // Modal State for Directors
  const [directorModalOpen, setDirectorModalOpen] = useState(false);
  const [editingDirector, setEditingDirector] = useState<FederationDirector | null>(null);
  const [directorForm, setDirectorForm] = useState({
    name: '',
    role: '',
    image: '',
    status: 'active' as 'active' | 'honorary' | 'former',
    bio: ''
  });

  // Modal State for Documents
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [docForm, setDocForm] = useState({
    title: '',
    category: 'Estatuto' as 'Estatuto' | 'Ata' | 'Relatório' | 'Balancete',
    year: new Date().getFullYear(),
    date: new Date().toLocaleDateString('pt-BR'),
    fileSize: '1.5 MB',
    pdfUrl: '#'
  });

  // Save History
  const handleSaveHistory = (e: React.FormEvent) => {
    e.preventDefault();
    updateFederationHistory(historyForm);
    onShowToast('success', 'História Atualizada', 'As alterações institucionais foram salvas e sincronizadas com a página "A Federação".');
  };

  // Open Director Modal
  const handleOpenDirectorModal = (dir?: FederationDirector) => {
    if (dir) {
      setEditingDirector(dir);
      setDirectorForm({
        name: dir.name,
        role: dir.role,
        image: dir.image,
        status: dir.status,
        bio: dir.bio || ''
      });
    } else {
      setEditingDirector(null);
      setDirectorForm({
        name: '',
        role: '',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300',
        status: 'active',
        bio: ''
      });
    }
    setDirectorModalOpen(true);
  };

  // Submit Director Form
  const handleSaveDirector = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directorForm.name || !directorForm.role) {
      onShowToast('error', 'Campos Obrigatórios', 'Por favor preencha nome e cargo do diretor.');
      return;
    }

    if (editingDirector) {
      updateDirector(editingDirector.id, directorForm);
      onShowToast('success', 'Diretor Atualizado', `Informações de ${directorForm.name} atualizadas.`);
    } else {
      addDirector(directorForm);
      onShowToast('success', 'Diretor Adicionado', `${directorForm.name} foi inserido na Diretoria Executiva.`);
    }
    setDirectorModalOpen(false);
  };

  // Handle Delete Director
  const handleDeleteDirector = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover ${name} da diretoria?`)) {
      deleteDirector(id);
      onShowToast('warning', 'Diretor Removido', `${name} foi removido.`);
    }
  };

  // Submit Document Form
  const handleSaveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docForm.title) {
      onShowToast('error', 'Título Obrigatório', 'Insira o nome do documento ou ata.');
      return;
    }

    addDocument(docForm);
    onShowToast('success', 'Documento Publicado', `${docForm.title} foi adicionado à seção de Transparência.`);
    setDocModalOpen(false);
    setDocForm({
      title: '',
      category: 'Estatuto',
      year: new Date().getFullYear(),
      date: new Date().toLocaleDateString('pt-BR'),
      fileSize: '1.5 MB',
      pdfUrl: '#'
    });
  };

  // Delete Document
  const handleDeleteDoc = (id: string, title: string) => {
    if (confirm(`Deseja remover o documento "${title}" da transparência?`)) {
      deleteDocument(id);
      onShowToast('warning', 'Documento Excluído', `O documento ${title} foi removido.`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header with Sub-navigation tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
            <Building2 className="text-fplp-blue" size={24} />
            Gestão da Federação (Página Institucional)
          </h2>
          <p className="text-xs text-gray-500">
            Gerencie o histórico, a composição da diretoria executiva, documentos do portal da transparência e ouvidoria.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('historia')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'historia' ? 'bg-white text-fplp-blue shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            História & Sede
          </button>
          <button
            onClick={() => setActiveSubTab('diretoria')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'diretoria' ? 'bg-white text-fplp-blue shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Diretoria ({federationInfo.directors.length})
          </button>
          <button
            onClick={() => setActiveSubTab('transparencia')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'transparencia' ? 'bg-white text-fplp-blue shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Transparência ({federationInfo.documents.length})
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: HISTÓRIA */}
      {activeSubTab === 'historia' && (
        <form onSubmit={handleSaveHistory} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Título da Seção de História</label>
                <input
                  type="text"
                  value={historyForm.historyTitle}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyTitle: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Primeiro Parágrafo Histórico</label>
                <textarea
                  rows={3}
                  value={historyForm.historyText1}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyText1: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Segundo Parágrafo Histórico (Missão & Propósito)</label>
                <textarea
                  rows={3}
                  value={historyForm.historyText2}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyText2: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm leading-relaxed focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="border-t pt-4 border-gray-100">
                <h4 className="text-xs font-bold uppercase text-gray-700 mb-2">Canal de Ética & Compliance</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">E-mail Ouvidoria / Ética</label>
                    <input
                      type="email"
                      value={historyForm.ethicsEmail}
                      onChange={(e) => setHistoryForm({ ...historyForm, ethicsEmail: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">Texto Informativo</label>
                    <input
                      type="text"
                      value={historyForm.ethicsChannelText}
                      onChange={(e) => setHistoryForm({ ...historyForm, ethicsChannelText: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* History Image Preview */}
            <div className="space-y-4">
              <label className="block text-xs font-bold uppercase text-gray-600">Imagem Institucional da História</label>
              <div className="rounded-xl overflow-hidden border border-gray-200 aspect-[4/3] bg-gray-100 relative group">
                <img 
                  src={historyForm.historyImage} 
                  alt="História FPLP" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                  Imagem Atual no Site
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">URL da Imagem</label>
                <input
                  type="url"
                  value={historyForm.historyImage}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyImage: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs font-mono focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="p-3 bg-blue-50 text-blue-900 rounded-xl text-xs border border-blue-100 flex items-start gap-2">
                <ShieldCheck size={16} className="shrink-0 text-fplp-blue mt-0.5" />
                <span>As alterações feitas aqui atualizam em tempo real a página pública <a href="#/federacao" target="_blank" className="font-bold underline">A Federação</a>.</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex items-center gap-2 bg-fplp-blue text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-800 transition-all shadow-md active:scale-95"
            >
              <Save size={16} /> Salvar Alterações Institucionais
            </button>
          </div>
        </form>
      )}

      {/* SUB-TAB 2: DIRETORIA EXECUTIVA */}
      {activeSubTab === 'diretoria' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">Membros da diretoria oficial exibidos na página da federação.</p>
            <button
              onClick={() => handleOpenDirectorModal()}
              className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-800 transition-all shadow-sm"
            >
              <Plus size={16} /> Adicionar Membro da Diretoria
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {federationInfo.directors.map((dir) => (
              <div 
                key={dir.id}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center relative group"
              >
                <div className="relative mb-4">
                  <img 
                    src={dir.image} 
                    alt={dir.name} 
                    className="w-24 h-24 rounded-full object-cover border-2 border-fplp-red p-1 shadow-sm" 
                  />
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>

                <h4 className="font-bold text-base text-gray-900">{dir.name}</h4>
                <p className="text-xs text-fplp-red font-bold uppercase tracking-wider mt-1">{dir.role}</p>
                {dir.bio && <p className="text-xs text-gray-500 mt-2 line-clamp-2">{dir.bio}</p>}

                <div className="mt-6 pt-4 border-t border-gray-50 w-full flex items-center justify-center gap-2">
                  <button
                    onClick={() => handleOpenDirectorModal(dir)}
                    className="flex items-center gap-1 text-xs text-blue-700 bg-blue-50 hover:bg-blue-100 font-bold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Edit3 size={14} /> Editar
                  </button>
                  <button
                    onClick={() => handleDeleteDirector(dir.id, dir.name)}
                    className="flex items-center gap-1 text-xs text-red-700 bg-red-50 hover:bg-red-100 font-bold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Trash2 size={14} /> Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: TRANSPARÊNCIA & ATAS */}
      {activeSubTab === 'transparencia' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-oswald font-bold uppercase text-gray-900 text-lg">Documentos de Transparência</h3>
              <p className="text-xs text-gray-500">Estatutos, atas de assembleias gerais, balancetes e relatórios oficiais</p>
            </div>
            <button
              onClick={() => setDocModalOpen(true)}
              className="flex items-center gap-2 bg-fplp-blue text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-800 transition-all shadow-sm"
            >
              <Plus size={16} /> Publicar Novo Documento (PDF)
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 font-bold uppercase border-b border-gray-100">
                <tr>
                  <th className="py-3.5 px-4">Documento</th>
                  <th className="py-3.5 px-4">Categoria</th>
                  <th className="py-3.5 px-4">Ano Exercício</th>
                  <th className="py-3.5 px-4">Data Publicação</th>
                  <th className="py-3.5 px-4">Tamanho</th>
                  <th className="py-3.5 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {federationInfo.documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-3 px-4 font-bold text-gray-900 flex items-center gap-2">
                      <FileText size={16} className="text-fplp-red shrink-0" />
                      <span>{doc.title}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-blue-50 text-fplp-blue px-2 py-0.5 rounded font-bold uppercase text-[10px]">
                        {doc.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-700">{doc.year}</td>
                    <td className="py-3 px-4 text-gray-500">{doc.date}</td>
                    <td className="py-3 px-4 text-gray-500">{doc.fileSize}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={doc.pdfUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                          title="Visualizar"
                        >
                          <Eye size={14} />
                        </a>
                        <button
                          onClick={() => handleDeleteDoc(doc.id, doc.title)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-fplp-red rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT DIRECTOR */}
      {directorModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingDirector ? 'Editar Membro da Diretoria' : 'Cadastrar Membro na Diretoria'}
              </h3>
              <button onClick={() => setDirectorModalOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDirector} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={directorForm.name}
                  onChange={(e) => setDirectorForm({ ...directorForm, name: e.target.value })}
                  placeholder="Ex: Dr. João da Silva"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Cargo / Função</label>
                  <input
                    type="text"
                    value={directorForm.role}
                    onChange={(e) => setDirectorForm({ ...directorForm, role: e.target.value })}
                    placeholder="Ex: Diretor Técnico"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Status</label>
                  <select
                    value={directorForm.status}
                    onChange={(e) => setDirectorForm({ ...directorForm, status: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  >
                    <option value="active">Ativo (Gestão Atual)</option>
                    <option value="honorary">Membro Benemérito</option>
                    <option value="former">Ex-Diretor / Histórico</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">URL da Foto de Perfil</label>
                <input
                  type="url"
                  value={directorForm.image}
                  onChange={(e) => setDirectorForm({ ...directorForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Mini Biografia / Qualificação (Opcional)</label>
                <textarea
                  rows={2}
                  value={directorForm.bio}
                  onChange={(e) => setDirectorForm({ ...directorForm, bio: e.target.value })}
                  placeholder="Ex: Faixa Preta 4º Dan, Advogado Desportivo..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-fplp-blue"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setDirectorModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-blue text-white rounded-xl font-bold uppercase tracking-wider hover:bg-blue-800 shadow-md"
                >
                  Salvar Diretor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD DOCUMENT (PDF) */}
      {docModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-fplp-blue text-white flex items-center justify-between">
              <h3 className="font-oswald font-bold uppercase text-lg">Publicar Documento de Transparência</h3>
              <button onClick={() => setDocModalOpen(false)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Título Oficial do Documento</label>
                <input
                  type="text"
                  value={docForm.title}
                  onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                  placeholder="Ex: Ata de Prestação de Contas 2025"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Categoria</label>
                  <select
                    value={docForm.category}
                    onChange={(e) => setDocForm({ ...docForm, category: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  >
                    <option value="Estatuto">Estatuto Social</option>
                    <option value="Ata">Ata de Assembleia</option>
                    <option value="Relatório">Relatório de Atividades</option>
                    <option value="Balancete">Balancete / Contas</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Ano de Exercício</label>
                  <input
                    type="number"
                    value={docForm.year}
                    onChange={(e) => setDocForm({ ...docForm, year: Number(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Data de Homologação</label>
                  <input
                    type="text"
                    value={docForm.date}
                    onChange={(e) => setDocForm({ ...docForm, date: e.target.value })}
                    placeholder="DD/MM/AAAA"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase text-gray-600 mb-1">Tamanho do Arquivo</label>
                  <input
                    type="text"
                    value={docForm.fileSize}
                    onChange={(e) => setDocForm({ ...docForm, fileSize: e.target.value })}
                    placeholder="Ex: 2.4 MB"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase text-gray-600 mb-1">Link do Arquivo PDF / Storage</label>
                <input
                  type="text"
                  value={docForm.pdfUrl}
                  onChange={(e) => setDocForm({ ...docForm, pdfUrl: e.target.value })}
                  placeholder="https://storage... ou /docs/..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:border-fplp-blue"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setDocModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl font-bold uppercase tracking-wider text-gray-600 hover:bg-gray-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-fplp-blue text-white rounded-xl font-bold uppercase tracking-wider hover:bg-blue-800 shadow-md"
                >
                  Publicar Documento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
