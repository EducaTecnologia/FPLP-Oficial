import React, { useState } from 'react';
import { useAdminData, ContactMessage } from '../../context/AdminDataContext';
import { getAdminTheme } from '../../components/admin/adminTheme';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  Save, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Eye, 
  X, 
  Send,
  Building,
  AlertCircle
} from 'lucide-react';

interface AdminContactProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminContact: React.FC<AdminContactProps> = ({ onShowToast }) => {
  const { 
    contactSettings, 
    updateContactSettings, 
    contactMessages, 
    updateMessageStatus, 
    deleteMessage,
    theme
  } = useAdminData();

  const themeConfig = getAdminTheme(theme);
  const [activeTab, setActiveTab] = useState<'mensagens' | 'sede'>('mensagens');
  const [filterStatus, setFilterStatus] = useState<'all' | 'unread' | 'in_review' | 'resolved'>('all');

  // Contact Info Form
  const [settingsForm, setSettingsForm] = useState({
    phone1: contactSettings.phone1,
    phone2: contactSettings.phone2,
    emailContact: contactSettings.emailContact,
    emailAffiliation: contactSettings.emailAffiliation,
    addressStreet: contactSettings.addressStreet,
    addressNeighborhood: contactSettings.addressNeighborhood,
    addressCityStateZip: contactSettings.addressCityStateZip,
    workingHours: contactSettings.workingHours
  });

  // Selected Message Modal
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const filteredMessages = contactMessages.filter(msg => {
    if (filterStatus === 'all') return true;
    return msg.status === filterStatus;
  });

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactSettings(settingsForm);
    onShowToast('success', 'Dados da Sede Atualizados', 'Informações de contato públicas sincronizadas com a página /contato.');
  };

  const handleOpenMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (msg.status === 'unread') {
      updateMessageStatus(msg.id, 'in_review');
    }
  };

  const handleSetStatus = (id: string, status: 'unread' | 'in_review' | 'resolved') => {
    updateMessageStatus(id, status);
    if (selectedMessage && selectedMessage.id === id) {
      setSelectedMessage({ ...selectedMessage, status });
    }
    onShowToast('info', 'Status Atualizado', `Mensagem marcada como ${status === 'resolved' ? 'Resolvida' : status === 'in_review' ? 'Em Análise' : 'Pendente'}.`);
  };

  const handleDelete = (id: string) => {
    if (confirm('Deseja excluir esta mensagem do histórico?')) {
      deleteMessage(id);
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
      onShowToast('warning', 'Mensagem Excluída', 'Mensagem removida da caixa de entrada.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header and Switch Tabs */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div>
          <h2 className={`text-2xl font-oswald font-bold uppercase flex items-center gap-2 ${themeConfig.textPrimary}`}>
            <MessageSquare className={themeConfig.isContrast ? 'text-yellow-400' : 'text-indigo-500'} size={24} />
            Gestão de Contato, Atendimento & Ouvidoria
          </h2>
          <p className={`text-xs ${themeConfig.textMuted}`}>
            Gerencie as informações públicas da sede administrativa e atenda chamados recebidos pelo portal.
          </p>
        </div>

        <div className={`flex items-center p-1 rounded-xl ${themeConfig.cardSubtleBg}`}>
          <button
            onClick={() => setActiveTab('mensagens')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'mensagens' 
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black shadow-xs font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs') 
                : `${themeConfig.textMuted} hover:${themeConfig.textPrimary}`
            }`}
          >
            Mensagens Recebidas ({contactMessages.length})
          </button>
          <button
            onClick={() => setActiveTab('sede')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'sede' 
                ? (themeConfig.isContrast ? 'bg-yellow-400 text-black shadow-xs font-extrabold' : themeConfig.isDark ? 'bg-slate-800 text-white shadow-xs' : 'bg-white text-fplp-blue shadow-xs') 
                : `${themeConfig.textMuted} hover:${themeConfig.textPrimary}`
            }`}
          >
            Dados da Sede & Telefones
          </button>
        </div>
      </div>

      {/* TAB 1: MENSAGENS E ATENDIMENTOS */}
      {activeTab === 'mensagens' && (
        <div className="space-y-6">
          {/* Status Filter */}
          <div className={`flex items-center gap-2 p-4 rounded-2xl shadow-xs overflow-x-auto ${themeConfig.cardBg}`}>
            <span className={`text-xs font-bold uppercase tracking-wider mr-2 ${themeConfig.textMuted}`}>Filtrar por:</span>
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'all' 
                  ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-indigo-600 text-white') 
                  : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }`}
            >
              Todas ({contactMessages.length})
            </button>
            <button
              onClick={() => setFilterStatus('unread')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap flex items-center gap-1 ${
                filterStatus === 'unread' 
                  ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-red-600 text-white') 
                  : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }`}
            >
              Não Lidas ({contactMessages.filter(m => m.status === 'unread').length})
            </button>
            <button
              onClick={() => setFilterStatus('in_review')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'in_review' 
                  ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-amber-600 text-white') 
                  : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }`}
            >
              Em Análise ({contactMessages.filter(m => m.status === 'in_review').length})
            </button>
            <button
              onClick={() => setFilterStatus('resolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'resolved' 
                  ? (themeConfig.isContrast ? 'bg-yellow-400 text-black font-extrabold' : 'bg-emerald-600 text-white') 
                  : (themeConfig.isContrast ? 'text-yellow-300 hover:bg-yellow-400/20' : themeConfig.isDark ? 'bg-slate-800 text-slate-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
              }`}
            >
              Resolvidas ({contactMessages.filter(m => m.status === 'resolved').length})
            </button>
          </div>

          {/* Messages Table */}
          <div className={`rounded-2xl shadow-xs overflow-hidden ${themeConfig.cardBg}`}>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`${themeConfig.cardSubtleBg} ${themeConfig.textMuted} font-bold uppercase border-b ${themeConfig.border}`}>
                  <tr>
                    <th className="py-3 px-4">Remetente</th>
                    <th className="py-3 px-4">Assunto</th>
                    <th className="py-3 px-4">Canal</th>
                    <th className="py-3 px-4">Data / Hora</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${themeConfig.borderSubtle}`}>
                  {filteredMessages.map((msg) => (
                    <tr key={msg.id} className={themeConfig.isContrast ? 'hover:bg-yellow-400/10 transition-colors' : themeConfig.isDark ? 'hover:bg-slate-800/60 transition-colors' : 'hover:bg-gray-50/80 transition-colors'}>
                      <td className="py-3.5 px-4">
                        <div className={`font-bold ${themeConfig.textPrimary}`}>{msg.name}</div>
                        <div className={`text-[11px] ${themeConfig.textMuted}`}>{msg.email} • {msg.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <span className={`font-semibold block truncate ${themeConfig.textPrimary}`}>{msg.subject}</span>
                        <span className={`block truncate text-[11px] ${themeConfig.textMuted}`}>{msg.message}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          themeConfig.isContrast
                            ? 'bg-yellow-400 text-black'
                            : msg.type === 'ouvidoria' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300' : 'bg-blue-50 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300'
                        }`}>
                          {msg.type === 'ouvidoria' ? 'Ouvidoria' : 'Fale Conosco'}
                        </span>
                      </td>
                      <td className={`py-3.5 px-4 font-mono text-[11px] ${themeConfig.textMuted}`}>{msg.date}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          themeConfig.isContrast
                            ? 'bg-yellow-400 text-black'
                            : msg.status === 'unread' ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' :
                              msg.status === 'in_review' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' :
                              'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                        }`}>
                          {msg.status === 'unread' ? 'Pendente' : msg.status === 'in_review' ? 'Em Análise' : 'Resolvido'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenMessage(msg)}
                            className={`p-1.5 rounded-lg font-bold text-xs transition-colors flex items-center gap-1 ${themeConfig.btnSecondary}`}
                          >
                            <Eye size={14} /> Abrir
                          </button>
                          <button
                            onClick={() => handleDelete(msg.id)}
                            className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${themeConfig.btnDanger}`}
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

            {filteredMessages.length === 0 && (
              <div className={`text-center py-12 ${themeConfig.textMuted}`}>
                <MessageSquare size={36} className="mx-auto mb-2 opacity-50" />
                <p className="text-xs font-bold uppercase tracking-wider">Nenhuma mensagem neste filtro.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: DADOS DA SEDE ADMINISTRATIVA */}
      {activeTab === 'sede' && (
        <form onSubmit={handleSaveSettings} className={`p-6 md:p-8 rounded-2xl shadow-xs space-y-6 ${themeConfig.cardBg}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className={`font-oswald font-bold uppercase text-base flex items-center gap-2 ${themeConfig.textPrimary}`}>
                <Phone className="text-fplp-blue" size={18} />
                Contatos Telefônicos Oficiais
              </h3>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Telefone Fixo da Sede</label>
                <input
                  type="text"
                  value={settingsForm.phone1}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone1: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>WhatsApp / Celular de Atendimento</label>
                <input
                  type="text"
                  value={settingsForm.phone2}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone2: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Horário de Funcionamento</label>
                <input
                  type="text"
                  value={settingsForm.workingHours}
                  onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className={`font-oswald font-bold uppercase text-base flex items-center gap-2 ${themeConfig.textPrimary}`}>
                <Mail className="text-fplp-blue" size={18} />
                Endereços Eletrônicos (E-mails)
              </h3>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>E-mail de Contato Geral</label>
                <input
                  type="email"
                  value={settingsForm.emailContact}
                  onChange={(e) => setSettingsForm({ ...settingsForm, emailContact: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>E-mail do Departamento de Filiação</label>
                <input
                  type="email"
                  value={settingsForm.emailAffiliation}
                  onChange={(e) => setSettingsForm({ ...settingsForm, emailAffiliation: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
            </div>
          </div>

          <div className={`pt-6 border-t ${themeConfig.border} space-y-4`}>
            <h3 className={`font-oswald font-bold uppercase text-base flex items-center gap-2 ${themeConfig.textPrimary}`}>
              <MapPin className="text-fplp-red" size={18} />
              Localização da Sede Administrativa em Belém
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Logradouro / Número</label>
                <input
                  type="text"
                  value={settingsForm.addressStreet}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressStreet: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Bairro</label>
                <input
                  type="text"
                  value={settingsForm.addressNeighborhood}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressNeighborhood: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textSecondary}`}>Cidade, Estado e CEP</label>
                <input
                  type="text"
                  value={settingsForm.addressCityStateZip}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressCityStateZip: e.target.value })}
                  className={`w-full rounded-xl px-4 py-2.5 text-sm focus:outline-hidden ${themeConfig.inputBg}`}
                  required
                />
              </div>
            </div>
          </div>

          <div className={`flex justify-end pt-4 border-t ${themeConfig.border}`}>
            <button
              type="submit"
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 ${themeConfig.btnPrimary}`}
            >
              <Save size={16} /> Salvar Informações de Contato
            </button>
          </div>
        </form>
      )}

      {/* MODAL: MESSAGE DETAIL */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className={`w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 ${themeConfig.cardBg}`}>
            <div className={`p-5 flex items-center justify-between ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : 'bg-indigo-900 text-white'}`}>
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${themeConfig.isContrast ? 'text-black' : 'text-indigo-300'}`}>
                  {selectedMessage.type === 'ouvidoria' ? 'Chamado da Ouvidoria' : 'Mensagem do Fale Conosco'}
                </span>
                <h3 className="font-oswald font-bold text-lg leading-tight mt-0.5">{selectedMessage.subject}</h3>
              </div>
              <button onClick={() => setSelectedMessage(null)} className={themeConfig.isContrast ? 'text-black hover:text-black/70' : 'text-white/80 hover:text-white'}>
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className={`p-4 rounded-xl grid grid-cols-2 gap-3 ${themeConfig.cardSubtleBg}`}>
                <div>
                  <span className={`font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Nome do Contato</span>
                  <p className={`font-bold text-sm ${themeConfig.textPrimary}`}>{selectedMessage.name}</p>
                </div>
                <div>
                  <span className={`font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Data do Recebimento</span>
                  <p className={`font-medium ${themeConfig.textSecondary}`}>{selectedMessage.date}</p>
                </div>
                <div>
                  <span className={`font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>E-mail</span>
                  <p className={`font-medium text-blue-500`}>{selectedMessage.email}</p>
                </div>
                <div>
                  <span className={`font-bold uppercase text-[10px] ${themeConfig.textMuted}`}>Telefone / WhatsApp</span>
                  <p className={`font-medium ${themeConfig.textSecondary}`}>{selectedMessage.phone}</p>
                </div>
              </div>

              <div>
                <span className={`font-bold uppercase text-[10px] block mb-1 ${themeConfig.textMuted}`}>Mensagem Completa</span>
                <div className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap ${themeConfig.cardSubtleBg} ${themeConfig.textPrimary}`}>
                  {selectedMessage.message}
                </div>
              </div>

              <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${themeConfig.border}`}>
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-bold uppercase ${themeConfig.textMuted}`}>Alterar Status:</span>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'unread')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'unread' ? 'bg-red-600 text-white' : `${themeConfig.cardSubtleBg} ${themeConfig.textMuted}`
                    }`}
                  >
                    Pendente
                  </button>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'in_review')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'in_review' ? 'bg-amber-600 text-white' : `${themeConfig.cardSubtleBg} ${themeConfig.textMuted}`
                    }`}
                  >
                    Em Análise
                  </button>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'resolved')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'resolved' ? 'bg-emerald-600 text-white' : `${themeConfig.cardSubtleBg} ${themeConfig.textMuted}`
                    }`}
                  >
                    Resolvido
                  </button>
                </div>

                <a
                  href={`mailto:${selectedMessage.email}?subject=FPLP - Resposta: ${selectedMessage.subject}`}
                  className={`flex items-center gap-1 font-bold px-4 py-2 rounded-xl text-xs uppercase shadow-xs ${themeConfig.btnPrimary}`}
                >
                  <Send size={14} /> Responder por E-mail
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
