import React, { useState } from 'react';
import { useAdminData, FederationDirector, TransparencyDoc } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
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
    deleteDocument,
    theme 
  } = useAdminData();
  const themeConfig = getAdminTheme(theme);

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
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <h2 className={`text-2xl font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
            <Building2 className={themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-blue'} size={24} />
            Gestão da Federação (Página Institucional)
          </h2>
          <p className={`text-xs ${themeConfig.textMuted}`}>
            Gerencie o histórico, a composição da diretoria executiva, documentos do portal da transparência e ouvidoria.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className={`flex items-center p-1 rounded-xl ${themeConfig.isContrast ? 'bg-black border border-yellow-400' : themeConfig.isDark ? 'bg-slate-900 border border-slate-800' : 'bg-gray-100'}`}>
          <button
            onClick={() => setActiveSubTab('historia')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'historia' 
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
            }`}
          >
            História & Sede
          </button>
          <button
            onClick={() => setActiveSubTab('diretoria')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'diretoria' 
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
            }`}
          >
            Diretoria ({federationInfo.directors.length})
          </button>
          <button
            onClick={() => setActiveSubTab('transparencia')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeSubTab === 'transparencia' 
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs')
                : (themeConfig.isContrast ? 'text-yellow-300 hover:text-white' : themeConfig.isDark ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-900')
            }`}
          >
            Transparência ({federationInfo.documents.length})
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: HISTÓRIA */}
      {activeSubTab === 'historia' && (
        <form onSubmit={handleSaveHistory} className={`p-6 md:p-8 rounded-2xl shadow-xs space-y-6 ${themeConfig.cardBg}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Título da Seção de História</label>
                <input
                  type="text"
                  value={historyForm.historyTitle}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyTitle: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Primeiro Parágrafo Histórico</label>
                <textarea
                  rows={3}
                  value={historyForm.historyText1}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyText1: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm leading-relaxed focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Segundo Parágrafo Histórico (Missão & Propósito)</label>
                <textarea
                  rows={3}
                  value={historyForm.historyText2}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyText2: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm leading-relaxed focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className={`border-t pt-4 ${themeConfig.border}`}>
                <h4 className={`text-xs font-bold uppercase mb-2 ${themeConfig.textPrimary}`}>Canal de Ética & Compliance</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textMuted}`}>E-mail Ouvidoria / Ética</label>
                    <input
                      type="email"
                      value={historyForm.ethicsEmail}
                      onChange={(e) => setHistoryForm({ ...historyForm, ethicsEmail: e.target.value })}
                      className={`w-full rounded-xl px-4 py-2 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                    />
                  </div>
                  <div>
                    <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textMuted}`}>Texto Informativo</label>
                    <input
                      type="text"
                      value={historyForm.ethicsChannelText}
                      onChange={(e) => setHistoryForm({ ...historyForm, ethicsChannelText: e.target.value })}
                      className={`w-full rounded-xl px-4 py-2 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* History Image Preview */}
            <div className="space-y-4">
              <label className={`block text-xs font-bold uppercase ${themeConfig.textSecondary}`}>Imagem Institucional da História</label>
              <div className={`rounded-xl overflow-hidden border aspect-[4/3] bg-gray-100 relative group ${themeConfig.border}`}>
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
                <label className={`block text-[11px] font-bold uppercase mb-1 ${themeConfig.textMuted}`}>URL da Imagem</label>
                <input
                  type="url"
                  value={historyForm.historyImage}
                  onChange={(e) => setHistoryForm({ ...historyForm, historyImage: e.target.value })}
                  placeholder="https://..."
                  className={`w-full rounded-xl px-4 py-2 text-xs font-mono focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className={`p-3 rounded-xl text-xs border flex items-start gap-2 ${themeConfig.isContrast ? 'border-yellow-400 bg-yellow-400/10 text-yellow-300' : themeConfig.isDark ? 'border-blue-900/50 bg-blue-950/40 text-blue-300' : 'bg-blue-50 text-blue-900 border-blue-100'}`}>
                <ShieldCheck size={16} className={`shrink-0 mt-0.5 ${themeConfig.isContrast ? 'text-yellow-400' : 'text-fplp-blue'}`} />
                <span>As alterações feitas aqui atualizam em tempo real a página pública <a href="#/federacao" target="_blank" className="font-bold underline">A Federação</a>.</span>
              </div>
            </div>
          </div>

          <div className={`flex justify-end pt-4 border-t ${themeConfig.border}`}>
            <button
              type="submit"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 ${themeConfig.btnPrimary}`}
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
            <p className={`text-xs ${themeConfig.textMuted}`}>Membros da diretoria oficial exibidos na página da federação.</p>
            <button
              onClick={() => handleOpenDirectorModal()}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs ${themeConfig.btnPrimary}`}
            >
              <Plus size={16} /> Adicionar Membro da Diretoria
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {federationInfo.directors.map((dir) => (
              <div 
                key={dir.id}
                className={`p-6 rounded-2xl shadow-xs hover:shadow-md transition-all flex flex-col items-center text-center relative group ${themeConfig.cardBg}`}
              >
                <div className="relative mb-4">
                  <img 
                    src={dir.image} 
                    alt={dir.name} 
                    className="w-24 h-24 rounded-full object-cover border-2 border-fplp-red p-1 shadow-xs" 
                  />
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></span>
                </div>

                <h4 className={`font-bold text-base ${themeConfig.textPrimary}`}>{dir.name}</h4>
                <p className="text-xs text-fplp-red font-bold uppercase tracking-wider mt-1">{dir.role}</p>
                {dir.bio && <p className={`text-xs mt-2 line-clamp-2 ${themeConfig.textSecondary}`}>{dir.bio}</p>}

                <div className={`mt-6 pt-4 border-t w-full flex items-center justify-center gap-2 ${themeConfig.borderSubtle}`}>
                  <button
                    onClick={() => handleOpenDirectorModal(dir)}
                    className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                  >
                    <Edit3 size={14} /> Editar
                  </button>
                  <button
                    onClick={() => handleDeleteDirector(dir.id, dir.name)}
                    className={`flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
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
        <div className={`rounded-2xl shadow-xs p-6 space-y-6 ${themeConfig.cardBg}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className={`font-oswald font-bold uppercase text-lg ${themeConfig.textPrimary}`}>Documentos de Transparência</h3>
              <p className={`text-xs ${themeConfig.textMuted}`}>Estatutos, atas de assembleias gerais, balancetes e relatórios oficiais</p>
            </div>
            <button
              onClick={() => setDocModalOpen(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-xs ${themeConfig.btnPrimary}`}
            >
              <Plus size={16} /> Publicar Novo Documento (PDF)
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className={`${themeConfig.cardSubtleBg} ${themeConfig.textMuted} font-bold uppercase border-b ${themeConfig.border}`}>
                <tr>
                  <th className="py-3.5 px-4">Documento</th>
                  <th className="py-3.5 px-4">Categoria</th>
                  <th className="py-3.5 px-4">Ano Exercício</th>
                  <th className="py-3.5 px-4">Data Publicação</th>
                  <th className="py-3.5 px-4">Tamanho</th>
                  <th className="py-3.5 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${themeConfig.borderSubtle}`}>
                {federationInfo.documents.map((doc) => (
                  <tr key={doc.id} className={themeConfig.isContrast ? 'hover:bg-yellow-400/10 transition-colors' : themeConfig.isDark ? 'hover:bg-slate-800/60 transition-colors' : 'hover:bg-gray-50/80 transition-colors'}>
                    <td className={`py-3 px-4 font-bold flex items-center gap-2 ${themeConfig.textPrimary}`}>
                      <FileText size={16} className="text-fplp-red shrink-0" />
                      <span>{doc.title}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : 'bg-blue-50 text-fplp-blue'}`}>
                        {doc.category}
                      </span>
                    </td>
                    <td className={`py-3 px-4 font-semibold ${themeConfig.textSecondary}`}>{doc.year}</td>
                    <td className={`py-3 px-4 ${themeConfig.textMuted}`}>{doc.date}</td>
                    <td className={`py-3 px-4 ${themeConfig.textMuted}`}>{doc.fileSize}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={doc.pdfUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                          title="Visualizar"
                        >
                          <Eye size={14} />
                        </a>
                        <button
                          onClick={() => handleDeleteDoc(doc.id, doc.title)}
                          className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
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
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.cardBg}`}>
            <div className={`p-5 flex items-center justify-between ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : 'bg-fplp-blue text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">
                {editingDirector ? 'Editar Membro da Diretoria' : 'Cadastrar Membro na Diretoria'}
              </h3>
              <button onClick={() => setDirectorModalOpen(false)} className={themeConfig.isContrast ? 'text-black hover:text-black/70' : 'text-white/80 hover:text-white'}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDirector} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Nome Completo</label>
                <input
                  type="text"
                  value={directorForm.name}
                  onChange={(e) => setDirectorForm({ ...directorForm, name: e.target.value })}
                  placeholder="Ex: Dr. João da Silva"
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Cargo / Função</label>
                  <input
                    type="text"
                    value={directorForm.role}
                    onChange={(e) => setDirectorForm({ ...directorForm, role: e.target.value })}
                    placeholder="Ex: Diretor Técnico"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                    required
                  />
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Status</label>
                  <select
                    value={directorForm.status}
                    onChange={(e) => setDirectorForm({ ...directorForm, status: e.target.value as any })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  >
                    <option value="active">Ativo (Gestão Atual)</option>
                    <option value="honorary">Membro Benemérito</option>
                    <option value="former">Ex-Diretor / Histórico</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>URL da Foto de Perfil</label>
                <input
                  type="url"
                  value={directorForm.image}
                  onChange={(e) => setDirectorForm({ ...directorForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Mini Biografia / Qualificação (Opcional)</label>
                <textarea
                  rows={2}
                  value={directorForm.bio}
                  onChange={(e) => setDirectorForm({ ...directorForm, bio: e.target.value })}
                  placeholder="Ex: Faixa Preta 4º Dan, Advogado Desportivo..."
                  className={`w-full rounded-xl px-4 py-2 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setDirectorModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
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
          <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.cardBg}`}>
            <div className={`p-5 flex items-center justify-between ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : 'bg-fplp-blue text-white'}`}>
              <h3 className="font-oswald font-bold uppercase text-lg">Publicar Documento de Transparência</h3>
              <button onClick={() => setDocModalOpen(false)} className={themeConfig.isContrast ? 'text-black hover:text-black/70' : 'text-white/80 hover:text-white'}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDoc} className="p-6 space-y-4 text-xs">
              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Título Oficial do Documento</label>
                <input
                  type="text"
                  value={docForm.title}
                  onChange={(e) => setDocForm({ ...docForm, title: e.target.value })}
                  placeholder="Ex: Ata de Prestação de Contas 2025"
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Categoria</label>
                  <select
                    value={docForm.category}
                    onChange={(e) => setDocForm({ ...docForm, category: e.target.value as any })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  >
                    <option value="Estatuto">Estatuto Social</option>
                    <option value="Ata">Ata de Assembleia</option>
                    <option value="Relatório">Relatório de Atividades</option>
                    <option value="Balancete">Balancete / Contas</option>
                  </select>
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Ano de Exercício</label>
                  <input
                    type="number"
                    value={docForm.year}
                    onChange={(e) => setDocForm({ ...docForm, year: Number(e.target.value) })}
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Data de Homologação</label>
                  <input
                    type="text"
                    value={docForm.date}
                    onChange={(e) => setDocForm({ ...docForm, date: e.target.value })}
                    placeholder="DD/MM/AAAA"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Tamanho do Arquivo</label>
                  <input
                    type="text"
                    value={docForm.fileSize}
                    onChange={(e) => setDocForm({ ...docForm, fileSize: e.target.value })}
                    placeholder="Ex: 2.4 MB"
                    className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Link do Arquivo PDF / Storage</label>
                <input
                  type="text"
                  value={docForm.pdfUrl}
                  onChange={(e) => setDocForm({ ...docForm, pdfUrl: e.target.value })}
                  placeholder="https://storage... ou /docs/..."
                  className={`w-full rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-hidden ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`flex justify-end gap-3 pt-4 border-t ${themeConfig.border}`}>
                <button
                  type="button"
                  onClick={() => setDocModalOpen(false)}
                  className={`px-4 py-2 rounded-xl font-bold uppercase tracking-wider transition-colors ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold uppercase tracking-wider shadow-md ${themeConfig.btnPrimary}`}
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
