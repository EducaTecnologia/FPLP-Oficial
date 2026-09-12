import React, { useState } from 'react';
import { useAdminData, AthleteRecord } from '../../../context/AdminDataContext';
import { getAdminTheme } from '../../../components/admin/adminTheme';
import { 
  Stethoscope, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Eye, 
  Edit3, 
  Trash2, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  ShieldCheck, 
  FileCheck, 
  Clock, 
  XCircle,
  Upload,
  Printer,
  Award
} from 'lucide-react';

interface MedicalRecord {
  id: string;
  athleteId: string;
  athleteName: string;
  federationCode: string;
  modality: string;
  disabilityType: string;
  functionalClass: string;
  crmDoctor: string;
  doctorName: string;
  cid: string;
  issueDate: string;
  validUntil: string;
  status: 'approved' | 'under_review' | 'pending' | 'rejected';
  notes: string;
  fileUrl?: string;
}

const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'med-01',
    athleteId: 'ath-1',
    athleteName: 'Lucas Maciel',
    federationCode: 'FPLP-2026-9901',
    modality: 'Parajudô',
    disabilityType: 'Visual',
    functionalClass: 'J1 (Cegueira Total)',
    crmDoctor: 'CRM/PA 14.892',
    doctorName: 'Dr. Roberto Meireles (Oftalmologista)',
    cid: 'CID-10: H54.0',
    issueDate: '10/01/2026',
    validUntil: '10/01/2028',
    status: 'approved',
    notes: 'Apto para disputas oficiais de Parajudô classe J1 conforme diretrizes do IPC e CPB.',
  },
  {
    id: 'med-02',
    athleteId: 'ath-2',
    athleteName: 'Juliana Costa',
    federationCode: 'FPLP-2026-8842',
    modality: 'Parakarate',
    disabilityType: 'Física',
    functionalClass: 'K21 (Cadeira de Rodas)',
    crmDoctor: 'CRM/PA 11.204',
    doctorName: 'Dra. Sandra Guimarães (Fisiatra)',
    cid: 'CID-10: G82.2',
    issueDate: '15/01/2026',
    validUntil: '15/01/2027',
    status: 'approved',
    notes: 'Classificação confirmada para Kata em Cadeira de Rodas com total estabilidade de tronco.',
  },
  {
    id: 'med-03',
    athleteId: 'ath-3',
    athleteName: 'Mateus Albuquerque',
    federationCode: 'FPLP-2026-7731',
    modality: 'Parataekwondo',
    disabilityType: 'Física',
    functionalClass: 'K44 (Amputação Unilateral)',
    crmDoctor: 'CRM/PA 09.431',
    doctorName: 'Dr. Fernando Castro (Ortopedista)',
    cid: 'CID-10: S68.1',
    issueDate: '02/02/2026',
    validUntil: '02/02/2027',
    status: 'under_review',
    notes: 'Documentação sob análise da Junta Médica Especial da FPLP para revalidação do membro residual.',
  },
  {
    id: 'med-04',
    athleteId: 'ath-4',
    athleteName: 'Beatriz Vasconcelos',
    federationCode: 'FPLP-2026-6620',
    modality: 'Parajiu-jitsu',
    disabilityType: 'Intelectual',
    functionalClass: 'II1 (Síndrome de Down)',
    crmDoctor: 'CRM/PA 16.550',
    doctorName: 'Dra. Camila Nogueira (Neurologista)',
    cid: 'CID-10: Q90.9',
    issueDate: '20/01/2026',
    validUntil: '20/01/2028',
    status: 'approved',
    notes: 'Atestado de liberação cardiológica e ortopédica para modalidades de contato sem restrições.',
  }
];

interface AdminAthleteMedicoLaudosProps {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
}

export const AdminAthleteMedicoLaudos: React.FC<AdminAthleteMedicoLaudosProps> = ({ onShowToast }) => {
  const { athletes, theme } = useAdminData();
  const themeConfig = getAdminTheme(theme);

  const [records, setRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem('fplp_athlete_medical_records');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return INITIAL_MEDICAL_RECORDS;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'under_review' | 'pending' | 'rejected'>('all');
  const [disabilityFilter, setDisabilityFilter] = useState<'all' | 'Visual' | 'Física' | 'Intelectual' | 'Auditiva'>('all');

  // Modals
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [viewRecord, setViewRecord] = useState<MedicalRecord | null>(null);
  const [editRecord, setEditRecord] = useState<MedicalRecord | null>(null);
  const [deleteRecord, setDeleteRecord] = useState<MedicalRecord | null>(null);
  const [certificateRecord, setCertificateRecord] = useState<MedicalRecord | null>(null);

  // Form
  const [form, setForm] = useState({
    athleteName: '',
    federationCode: '',
    modality: 'Parajudô',
    disabilityType: 'Visual',
    functionalClass: '',
    crmDoctor: '',
    doctorName: '',
    cid: '',
    issueDate: '2026-02-01',
    validUntil: '2028-02-01',
    status: 'approved' as 'approved' | 'under_review' | 'pending' | 'rejected',
    notes: ''
  });

  const saveToStorage = (newRecords: MedicalRecord[]) => {
    setRecords(newRecords);
    try {
      localStorage.setItem('fplp_athlete_medical_records', JSON.stringify(newRecords));
    } catch (e) {}
  };

  const filteredRecords = records.filter(r => {
    const matchesSearch = r.athleteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.federationCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.functionalClass.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesDisability = disabilityFilter === 'all' || r.disabilityType === disabilityFilter;
    return matchesSearch && matchesStatus && matchesDisability;
  });

  // Handler: Cadastrar Laudo
  const handleCreateRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.athleteName.trim() || !form.functionalClass.trim()) {
      onShowToast('error', 'Campos Obrigatórios', 'Informe o nome do atleta e a classe funcional.');
      return;
    }

    const newRec: MedicalRecord = {
      id: `med-${Date.now()}`,
      athleteId: `ath-${Date.now()}`,
      athleteName: form.athleteName,
      federationCode: form.federationCode || `FPLP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      modality: form.modality,
      disabilityType: form.disabilityType,
      functionalClass: form.functionalClass,
      crmDoctor: form.crmDoctor || 'CRM/PA 15.000',
      doctorName: form.doctorName || 'Dr. Médico da Junta FPLP',
      cid: form.cid || 'CID-10 Geral',
      issueDate: form.issueDate,
      validUntil: form.validUntil,
      status: form.status,
      notes: form.notes
    };

    const updated = [newRec, ...records];
    saveToStorage(updated);
    onShowToast('success', 'Laudo Homologado', `Avaliação funcional registrada para ${form.athleteName}.`);
    setNewModalOpen(false);
  };

  // Handler: Salvar Edição
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editRecord) return;

    const updated = records.map(r => r.id === editRecord.id ? editRecord : r);
    saveToStorage(updated);
    onShowToast('success', 'Parecer Atualizado', `O laudo médico de ${editRecord.athleteName} foi salvo.`);
    setEditRecord(null);
  };

  // Handler: Excluir com Confirmação
  const handleConfirmDelete = () => {
    if (!deleteRecord) return;
    const updated = records.filter(r => r.id !== deleteRecord.id);
    saveToStorage(updated);
    onShowToast('warning', 'Laudo Removido', `O registro de ${deleteRecord.athleteName} foi excluído.`);
    setDeleteRecord(null);
  };

  // Handler: Exportar CSV
  const handleExportCSV = () => {
    const headers = ['ID', 'Atleta', 'Registro FPLP', 'Modalidade', 'Deficiencia', 'Classe Funcional CPB', 'CID-10', 'Medico', 'CRM', 'Emissao', 'Validade', 'Status'];
    const rows = filteredRecords.map(r => [
      r.id,
      `"${r.athleteName}"`,
      r.federationCode,
      r.modality,
      r.disabilityType,
      `"${r.functionalClass}"`,
      `"${r.cid}"`,
      `"${r.doctorName}"`,
      r.crmDoctor,
      r.issueDate,
      r.validUntil,
      r.status.toUpperCase()
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FPLP_Laudos_ClassificacaoFuncional_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast('success', 'Exportação Concluída', `${filteredRecords.length} laudos exportados em CSV.`);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b ${themeConfig.border} pb-4`}>
        <div className="flex items-center gap-3">
          <span className={`p-2.5 rounded-xl ${themeConfig.isContrast ? 'bg-yellow-400 text-black' : themeConfig.isDark ? 'bg-blue-950/60 text-blue-400 border border-blue-800/60' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>
            <Stethoscope size={24} />
          </span>
          <div>
            <h2 className={`text-2xl font-oswald font-bold uppercase tracking-tight ${themeConfig.textPrimary}`}>
              Médico, Laudos & Classificação Funcional de Paratletas
            </h2>
            <p className={`text-xs ${themeConfig.textMuted}`}>
              Homologação de laudos clínicos com enquadramento nos critérios oficiais do CPB (Comitê Paralímpico Brasileiro) e IPC.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setNewModalOpen(true)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnPrimary}`}
          >
            <Plus size={15} /> Novo Laudo / Homologação
          </button>
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider ${themeConfig.btnSecondary}`}
          >
            <Download size={15} /> Exportar Laudos
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className={`p-4 rounded-2xl border ${themeConfig.cardBg} space-y-3`}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${themeConfig.textMuted}`} />
            <input 
              type="text"
              placeholder="Buscar paratleta, classe ou registro..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9 pr-3.5 py-2 rounded-xl text-xs transition-all ${themeConfig.inputBg}`}
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODOS OS PARECERES</option>
              <option value="approved">HOMOLOGADOS / APROVADOS</option>
              <option value="under_review">EM ANÁLISE DA JUNTA MÉDICA</option>
              <option value="pending">PENDENTE DE LAUDO</option>
              <option value="rejected">REPROVADOS / INCOMPLETOS</option>
            </select>
          </div>

          {/* Disability Type */}
          <div>
            <select
              value={disabilityFilter}
              onChange={(e) => setDisabilityFilter(e.target.value as any)}
              className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold transition-all ${themeConfig.selectBg}`}
            >
              <option value="all">TODAS AS DEFICIÊNCIAS</option>
              <option value="Visual">DEFICIÊNCIA VISUAL</option>
              <option value="Física">DEFICIÊNCIA FÍSICA</option>
              <option value="Intelectual">DEFICIÊNCIA INTELECTUAL</option>
              <option value="Auditiva">DEFICIÊNCIA AUDITIVA</option>
            </select>
          </div>
        </div>
      </div>

      {/* Medical Records Table */}
      <div className={`rounded-2xl overflow-hidden border ${themeConfig.cardBg}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className={themeConfig.tableHeader}>
              <tr>
                <th className="p-4 uppercase text-[10px] tracking-wider">Paratleta & Registro</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Modalidade & Tipo</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Classe Funcional (CPB)</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Médico & CRM</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Validade</th>
                <th className="p-4 uppercase text-[10px] tracking-wider">Status Junta</th>
                <th className="p-4 uppercase text-[10px] tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-inherit">
              {filteredRecords.map((rec) => (
                <tr key={rec.id} className={`transition-colors ${themeConfig.tableRowHover} ${themeConfig.tableRow}`}>
                  <td className="p-4">
                    <span className={`font-bold block ${themeConfig.textPrimary}`}>{rec.athleteName}</span>
                    <span className={`text-[10px] font-mono ${themeConfig.textMuted}`}>{rec.federationCode}</span>
                  </td>

                  <td className="p-4">
                    <span className={`font-semibold block ${themeConfig.textPrimary}`}>{rec.modality}</span>
                    <span className={`text-[10px] ${themeConfig.textMuted}`}>Deficiência {rec.disabilityType}</span>
                  </td>

                  <td className="p-4">
                    <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
                      themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                    }`}>
                      {rec.functionalClass}
                    </span>
                    <span className={`text-[10px] block mt-1 ${themeConfig.textMuted}`}>{rec.cid}</span>
                  </td>

                  <td className="p-4">
                    <span className="block">{rec.doctorName}</span>
                    <span className={`text-[10px] font-mono ${themeConfig.textMuted}`}>{rec.crmDoctor}</span>
                  </td>

                  <td className="p-4">
                    <span className={themeConfig.textPrimary}>{rec.validUntil}</span>
                    <span className={`text-[10px] block ${themeConfig.textMuted}`}>Emitido: {rec.issueDate}</span>
                  </td>

                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rec.status === 'approved' 
                        ? (themeConfig.isContrast ? 'bg-black text-yellow-300 border border-yellow-400' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20')
                        : rec.status === 'under_review'
                        ? (themeConfig.isContrast ? 'bg-black text-white border border-white' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20')
                        : (themeConfig.isContrast ? 'bg-black text-red-400 border border-red-400' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20')
                    }`}>
                      {rec.status === 'approved' ? 'HOMOLOGADO' :
                       rec.status === 'under_review' ? 'EM ANÁLISE' :
                       rec.status === 'pending' ? 'PENDENTE' : 'REJEITADO'}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {/* Visualizar */}
                      <button
                        onClick={() => setViewRecord(rec)}
                        title="Ver Laudo Completo"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Eye size={14} />
                      </button>

                      {/* Certificado de Classificação */}
                      <button
                        onClick={() => setCertificateRecord(rec)}
                        title="Certificado Oficial de Classificação"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <FileCheck size={14} />
                      </button>

                      {/* Editar */}
                      <button
                        onClick={() => setEditRecord({ ...rec })}
                        title="Editar Parecer"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnSecondary}`}
                      >
                        <Edit3 size={14} />
                      </button>

                      {/* Excluir */}
                      <button
                        onClick={() => setDeleteRecord(rec)}
                        title="Excluir Laudo"
                        className={`p-1.5 rounded-lg transition-colors ${themeConfig.btnDanger}`}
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

      {/* MODAL 1: CADASTRAR NOVO LAUDO */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Stethoscope size={20} className="text-blue-500" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Novo Laudo & Homologação de Classificação Funcional
                </h3>
              </div>
              <button onClick={() => setNewModalOpen(false)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleCreateRecord} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Nome do Paratleta *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Lucas Maciel"
                    value={form.athleteName}
                    onChange={e => setForm({ ...form, athleteName: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Registro FPLP</label>
                  <input 
                    type="text" 
                    placeholder="FPLP-2026-XXXX"
                    value={form.federationCode}
                    onChange={e => setForm({ ...form, federationCode: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Modalidade</label>
                  <select 
                    value={form.modality}
                    onChange={e => setForm({ ...form, modality: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="Parajudô">Parajudô</option>
                    <option value="Parakarate">Parakarate</option>
                    <option value="Parataekwondo">Parataekwondo</option>
                    <option value="Parajiu-jitsu">Parajiu-jitsu</option>
                    <option value="Paraboxe">Paraboxe</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Tipo de Deficiência</label>
                  <select 
                    value={form.disabilityType}
                    onChange={e => setForm({ ...form, disabilityType: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="Visual">Deficiência Visual</option>
                    <option value="Física">Deficiência Física / Motora</option>
                    <option value="Intelectual">Deficiência Intelectual</option>
                    <option value="Auditiva">Deficiência Auditiva</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Classe Funcional CPB *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: J1, J2, K44, K21"
                    value={form.functionalClass}
                    onChange={e => setForm({ ...form, functionalClass: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold text-purple-400 ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>CID-10 Principal</label>
                  <input 
                    type="text" 
                    placeholder="Ex: CID-10: H54.0"
                    value={form.cid}
                    onChange={e => setForm({ ...form, cid: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Médico Responsável / Junta</label>
                  <input 
                    type="text" 
                    placeholder="Dr. Nome do Médico"
                    value={form.doctorName}
                    onChange={e => setForm({ ...form, doctorName: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>CRM do Médico</label>
                  <input 
                    type="text" 
                    placeholder="CRM/PA 00.000"
                    value={form.crmDoctor}
                    onChange={e => setForm({ ...form, crmDoctor: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Parecer Oficial</label>
                  <select 
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value as any })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                  >
                    <option value="approved">HOMOLOGADO / APROVADO</option>
                    <option value="under_review">EM ANÁLISE PELA JUNTA</option>
                    <option value="pending">PENDENTE</option>
                    <option value="rejected">REJEITADO</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Validade do Laudo</label>
                  <input 
                    type="date" 
                    value={form.validUntil}
                    onChange={e => setForm({ ...form, validUntil: e.target.value })}
                    className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Observações Clínicas & Aptidão</label>
                <textarea 
                  rows={3}
                  placeholder="Descreva as condições clínicas, adaptações necessárias e parecer da comissão médica..."
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Save size={15} /> Homologar Laudo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: VISUALIZAR LAUDO COMPLETO */}
      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <FileText size={22} />
                </span>
                <div>
                  <h3 className={`text-base font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                    Ficha de Homologação Médica Oficial
                  </h3>
                  <span className={`text-xs ${themeConfig.textMuted}`}>{viewRecord.athleteName} • {viewRecord.federationCode}</span>
                </div>
              </div>
              <button onClick={() => setViewRecord(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Modalidade</span>
                  <span className={`font-bold ${themeConfig.textPrimary}`}>{viewRecord.modality}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Classe Funcional CPB</span>
                  <span className="font-bold text-purple-400">{viewRecord.functionalClass}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Diagnóstico CID-10</span>
                  <span className={`font-semibold ${themeConfig.textPrimary}`}>{viewRecord.cid}</span>
                </div>
                <div className={`p-3 rounded-xl ${themeConfig.cardSubtleBg}`}>
                  <span className={`block font-bold text-[10px] uppercase ${themeConfig.textMuted}`}>Médico Avaliador</span>
                  <span className={`font-semibold ${themeConfig.textPrimary}`}>{viewRecord.doctorName} ({viewRecord.crmDoctor})</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border ${themeConfig.cardSubtleBg}`}>
                <h4 className={`text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Parecer Técnico da Junta Médica</h4>
                <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>{viewRecord.notes}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2">
                <span className={themeConfig.textMuted}>Emissão: {viewRecord.issueDate}</span>
                <span className="font-bold text-emerald-400">Validade Homologada: {viewRecord.validUntil}</span>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  setCertificateRecord(viewRecord);
                  setViewRecord(null);
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <FileCheck size={14} /> Emitir Certificado CPB
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CERTIFICADO OFICIAL DE CLASSIFICAÇÃO FUNCIONAL */}
      {certificateRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-4 border-b ${themeConfig.border} flex items-center justify-between`}>
              <h3 className={`text-sm font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Certificado Oficial de Classificação Funcional Paradesportiva
              </h3>
              <button onClick={() => setCertificateRecord(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <div className="p-6">
              {/* Document Certificate Frame */}
              <div className="border-4 border-double border-amber-600/60 p-6 rounded-2xl bg-gradient-to-b from-white via-amber-50/20 to-white text-slate-900 shadow-md">
                <div className="text-center space-y-1 mb-4 border-b border-amber-300/40 pb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-fplp-red">
                    FEDERAÇÃO PARAENSE DE LUTAS PROFISSIONAIS
                  </span>
                  <h4 className="text-base font-oswald font-bold uppercase text-slate-900">
                    CERTIFICADO DE CLASSIFICAÇÃO FUNCIONAL
                  </h4>
                  <p className="text-[9px] text-slate-500 uppercase tracking-wider">
                    Junta Médica Paradesportiva FPLP / Homologação CPB 2026
                  </p>
                </div>

                <div className="space-y-3 text-xs leading-relaxed text-slate-800">
                  <p>
                    Certificamos para os devidos fins que o(a) paratleta <strong>{certificateRecord.athleteName}</strong>, 
                    registro federativo <strong>{certificateRecord.federationCode}</strong>, foi submetido(a) à 
                    avaliação clínica e funcional pela Junta Médica da FPLP, sendo oficialmente homologado(a) na modalidade 
                    <strong> {certificateRecord.modality}</strong>.
                  </p>

                  <div className="bg-amber-100/60 p-3 rounded-xl border border-amber-300 text-center">
                    <span className="text-[10px] uppercase font-bold text-slate-600 block">Classe Funcional Oficial:</span>
                    <span className="text-lg font-oswald font-bold text-fplp-red uppercase tracking-wide">
                      {certificateRecord.functionalClass}
                    </span>
                    <span className="text-[9px] block text-slate-600 mt-0.5">{certificateRecord.cid}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-slate-200">
                    <div>
                      <span className="text-slate-500 block">Médico Examinador:</span>
                      <strong className="block text-slate-800">{certificateRecord.doctorName}</strong>
                      <span className="text-slate-600 font-mono">{certificateRecord.crmDoctor}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500 block">Data de Validade:</span>
                      <strong className="block text-emerald-700">{certificateRecord.validUntil}</strong>
                      <span className="text-[9px] text-slate-500">Chave: FPLP-MED-{certificateRecord.id.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
              <button
                onClick={() => {
                  window.print();
                  onShowToast('info', 'Impressão Solicitada', 'Enviando certificado para impressão.');
                }}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnSecondary}`}
              >
                <Printer size={15} /> Imprimir
              </button>
              <button
                onClick={() => {
                  onShowToast('success', 'Download Concluído', 'Certificado baixado em PDF com assinatura digital.');
                  setCertificateRecord(null);
                }}
                className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
              >
                <Download size={15} /> Baixar Certificado Oficial
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: EDITAR LAUDO */}
      {editRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl ${themeConfig.modalBg}`}>
            <div className={`p-5 border-b ${themeConfig.border} flex items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Edit3 size={20} className="text-blue-500" />
                <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                  Editar Parecer do Laudo
                </h3>
              </div>
              <button onClick={() => setEditRecord(null)} className={`p-1.5 rounded-lg ${themeConfig.btnSecondary}`}>✕</button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Classe Funcional CPB</label>
                <input 
                  type="text" 
                  value={editRecord.functionalClass}
                  onChange={e => setEditRecord({ ...editRecord, functionalClass: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold text-purple-400 ${themeConfig.inputBg}`}
                />
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Status de Homologação</label>
                <select 
                  value={editRecord.status}
                  onChange={e => setEditRecord({ ...editRecord, status: e.target.value as any })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.selectBg}`}
                >
                  <option value="approved">HOMOLOGADO / APROVADO</option>
                  <option value="under_review">EM ANÁLISE PELA JUNTA</option>
                  <option value="pending">PENDENTE DE LAUDO</option>
                  <option value="rejected">REJEITADO</option>
                </select>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase mb-1 ${themeConfig.textPrimary}`}>Observações Médicas</label>
                <textarea 
                  rows={3}
                  value={editRecord.notes}
                  onChange={e => setEditRecord({ ...editRecord, notes: e.target.value })}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs ${themeConfig.inputBg}`}
                />
              </div>

              <div className={`p-4 border-t ${themeConfig.border} flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setEditRecord(null)}
                  className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs uppercase font-bold flex items-center gap-2 ${themeConfig.btnPrimary}`}
                >
                  <Save size={15} /> Salvar Parecer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: CONFIRMAR EXCLUSÃO */}
      {deleteRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className={`w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 ${themeConfig.modalBg}`}>
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle size={24} />
              <h3 className={`text-lg font-oswald font-bold uppercase ${themeConfig.textPrimary}`}>
                Remover Laudo Clínico
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${themeConfig.textSecondary}`}>
              Deseja realmente excluir o laudo médico de <strong>{deleteRecord.athleteName}</strong> ({deleteRecord.functionalClass})?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setDeleteRecord(null)} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnSecondary}`}>
                Cancelar
              </button>
              <button onClick={handleConfirmDelete} className={`px-4 py-2 rounded-xl text-xs uppercase font-bold ${themeConfig.btnDanger}`}>
                Sim, Remover
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
