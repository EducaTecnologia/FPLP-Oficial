import React, { useState } from 'react';
import { useAdminData, ContactMessage } from '../../context/AdminDataContext';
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
    deleteMessage 
  } = useAdminData();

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <h2 className="text-2xl font-oswald font-bold uppercase text-gray-900 flex items-center gap-2">
            <MessageSquare className="text-indigo-600" size={24} />
            Gestão de Contato, Atendimento & Ouvidoria
          </h2>
          <p className="text-xs text-gray-500">
            Gerencie as informações públicas da sede administrativa e atenda chamados recebidos pelo portal.
          </p>
        </div>

        <div className="flex items-center bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('mensagens')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'mensagens' ? 'bg-white text-fplp-blue shadow-sm' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Mensagens Recebidas ({contactMessages.length})
          </button>
          <button
            onClick={() => setActiveTab('sede')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'sede' ? 'bg-white text-fplp-blue shadow-sm' : 'text-gray-500 hover:text-gray-900'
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
          <div className="flex items-center gap-2 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Filtrar por:</span>
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todas ({contactMessages.length})
            </button>
            <button
              onClick={() => setFilterStatus('unread')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap flex items-center gap-1 ${
                filterStatus === 'unread' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Não Lidas ({contactMessages.filter(m => m.status === 'unread').length})
            </button>
            <button
              onClick={() => setFilterStatus('in_review')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'in_review' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Em Análise ({contactMessages.filter(m => m.status === 'in_review').length})
            </button>
            <button
              onClick={() => setFilterStatus('resolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors whitespace-nowrap ${
                filterStatus === 'resolved' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Resolvidas ({contactMessages.filter(m => m.status === 'resolved').length})
            </button>
          </div>

          {/* Messages Table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-500 font-bold uppercase border-b border-gray-100">
                  <tr>
                    <th className="py-3 px-4">Remetente</th>
                    <th className="py-3 px-4">Assunto</th>
                    <th className="py-3 px-4">Canal</th>
                    <th className="py-3 px-4">Data / Hora</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredMessages.map((msg) => (
                    <tr key={msg.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-gray-900">{msg.name}</div>
                        <div className="text-[11px] text-gray-400">{msg.email} • {msg.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <span className="font-semibold text-gray-800 block truncate">{msg.subject}</span>
                        <span className="text-gray-500 block truncate text-[11px]">{msg.message}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          msg.type === 'ouvidoria' ? 'bg-purple-100 text-purple-800' : 'bg-blue-50 text-blue-800'
                        }`}>
                          {msg.type === 'ouvidoria' ? 'Ouvidoria' : 'Fale Conosco'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-gray-500 font-mono text-[11px]">{msg.date}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          msg.status === 'unread' ? 'bg-red-100 text-red-800' :
                          msg.status === 'in_review' ? 'bg-amber-100 text-amber-800' :
                          'bg-emerald-100 text-emerald-800'
                        }`}>
                          {msg.status === 'unread' ? 'Pendente' : msg.status === 'in_review' ? 'Em Análise' : 'Resolvido'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenMessage(msg)}
                            className="p-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg font-bold text-xs transition-colors flex items-center gap-1"
                          >
                            <Eye size={14} /> Abrir
                          </button>
                          <button
                            onClick={() => handleDelete(msg.id)}
                            className="p-1.5 bg-red-50 text-fplp-red hover:bg-red-100 rounded-lg text-xs font-bold transition-colors"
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
              <div className="text-center py-12 text-gray-400">
                <MessageSquare size={36} className="mx-auto mb-2 opacity-50" />
                <p className="text-xs font-bold uppercase tracking-wider">Nenhuma mensagem neste filtro.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: DADOS DA SEDE ADMINISTRATIVA */}
      {activeTab === 'sede' && (
        <form onSubmit={handleSaveSettings} className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-oswald font-bold uppercase text-gray-900 text-base flex items-center gap-2">
                <Phone className="text-fplp-blue" size={18} />
                Contatos Telefônicos Oficiais
              </h3>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Telefone Fixo da Sede</label>
                <input
                  type="text"
                  value={settingsForm.phone1}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone1: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">WhatsApp / Celular de Atendimento</label>
                <input
                  type="text"
                  value={settingsForm.phone2}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone2: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Horário de Funcionamento</label>
                <input
                  type="text"
                  value={settingsForm.workingHours}
                  onChange={(e) => setSettingsForm({ ...settingsForm, workingHours: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-oswald font-bold uppercase text-gray-900 text-base flex items-center gap-2">
                <Mail className="text-fplp-blue" size={18} />
                Endereços Eletrônicos (E-mails)
              </h3>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">E-mail de Contato Geral</label>
                <input
                  type="email"
                  value={settingsForm.emailContact}
                  onChange={(e) => setSettingsForm({ ...settingsForm, emailContact: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">E-mail do Departamento de Filiação</label>
                <input
                  type="email"
                  value={settingsForm.emailAffiliation}
                  onChange={(e) => setSettingsForm({ ...settingsForm, emailAffiliation: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 space-y-4">
            <h3 className="font-oswald font-bold uppercase text-gray-900 text-base flex items-center gap-2">
              <MapPin className="text-fplp-red" size={18} />
              Localização da Sede Administrativa em Belém
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Logradouro / Número</label>
                <input
                  type="text"
                  value={settingsForm.addressStreet}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressStreet: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Bairro</label>
                <input
                  type="text"
                  value={settingsForm.addressNeighborhood}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressNeighborhood: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">Cidade, Estado e CEP</label>
                <input
                  type="text"
                  value={settingsForm.addressCityStateZip}
                  onChange={(e) => setSettingsForm({ ...settingsForm, addressCityStateZip: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-fplp-blue"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
            <button
              type="submit"
              className="flex items-center gap-2 bg-fplp-blue text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-blue-800 transition-all shadow-md active:scale-95"
            >
              <Save size={16} /> Salvar Informações de Contato
            </button>
          </div>
        </form>
      )}

      {/* MODAL: MESSAGE DETAIL */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-5 bg-indigo-900 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                  {selectedMessage.type === 'ouvidoria' ? 'Chamado da Ouvidoria' : 'Mensagem do Fale Conosco'}
                </span>
                <h3 className="font-oswald font-bold text-lg leading-tight mt-0.5">{selectedMessage.subject}</h3>
              </div>
              <button onClick={() => setSelectedMessage(null)} className="text-white/80 hover:text-white">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-gray-400 font-bold uppercase text-[10px]">Nome do Contato</span>
                  <p className="font-bold text-gray-900 text-sm">{selectedMessage.name}</p>
                </div>
                <div>
                  <span className="text-gray-400 font-bold uppercase text-[10px]">Data do Recebimento</span>
                  <p className="font-medium text-gray-700">{selectedMessage.date}</p>
                </div>
                <div>
                  <span className="text-gray-400 font-bold uppercase text-[10px]">E-mail</span>
                  <p className="font-medium text-blue-600">{selectedMessage.email}</p>
                </div>
                <div>
                  <span className="text-gray-400 font-bold uppercase text-[10px]">Telefone / WhatsApp</span>
                  <p className="font-medium text-gray-700">{selectedMessage.phone}</p>
                </div>
              </div>

              <div>
                <span className="text-gray-400 font-bold uppercase text-[10px] block mb-1">Mensagem Completa</span>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 uppercase">Alterar Status:</span>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'unread')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'unread' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Pendente
                  </button>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'in_review')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'in_review' ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Em Análise
                  </button>
                  <button
                    onClick={() => handleSetStatus(selectedMessage.id, 'resolved')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase ${
                      selectedMessage.status === 'resolved' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    Resolvido
                  </button>
                </div>

                <a
                  href={`mailto:${selectedMessage.email}?subject=FPLP - Resposta: ${selectedMessage.subject}`}
                  className="flex items-center gap-1 bg-fplp-blue text-white font-bold px-4 py-2 rounded-xl text-xs uppercase hover:bg-blue-800 shadow-sm"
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
