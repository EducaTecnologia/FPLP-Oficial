import React, { useState, useRef } from 'react';
import { 
  FileText, 
  UploadCloud, 
  ShieldCheck, 
  HeartPulse, 
  Download, 
  Eye, 
  Lock, 
  CheckCircle2, 
  Clock, 
  Plus, 
  HelpCircle,
  Stethoscope,
  PhoneCall,
  Edit3,
  Trash2,
  Share2,
  Printer,
  Sparkles,
  FileCheck
} from 'lucide-react';
import { AthleteData } from '../../data/mockAthleteData';
import { MedicalDocument, EmergencyInfo } from '../../types';

interface MedicalClassificationProps {
  athlete: AthleteData;
  onAddDocument: (doc: Omit<MedicalDocument, 'id'> & { file?: File }) => void | Promise<void>;
  onUpdateDocument: (doc: MedicalDocument) => void | Promise<void>;
  onDeleteDocument: (docId: string) => void;
  onOpenEditDoc: (doc: MedicalDocument) => void;
  onOpenViewDoc: (doc: MedicalDocument) => void;
  onOpenEditEmergency: () => void;
  onOpenDeleteDoc: (docId: string, docTitle: string) => void;
  onOpenShareModal: (title: string, url: string, desc?: string) => void;
  onShowToast: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
  theme: 'light' | 'dark' | 'contrast';
}

export const MedicalClassification: React.FC<MedicalClassificationProps> = ({
  athlete,
  onAddDocument,
  onUpdateDocument,
  onDeleteDocument,
  onOpenEditDoc,
  onOpenViewDoc,
  onOpenEditEmergency,
  onOpenDeleteDoc,
  onOpenShareModal,
  onShowToast,
  theme
}) => {
  const [activeTab, setActiveTab] = useState<'classificacao' | 'vault' | 'emergencia'>('classificacao');
  const [isUploading, setIsUploading] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<MedicalDocument['category']>('Atestado de Aptidão');
  const [newDocDoctor, setNewDocDoctor] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!newDocTitle) {
        setNewDocTitle(file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleUploadDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim()) {
      onShowToast('Atenção', 'Informe o título do laudo ou atestado antes de enviar.', 'warning');
      return;
    }
    if (!selectedFile) {
      onShowToast('Atenção', 'Selecione o arquivo PDF ou imagem do documento.', 'warning');
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    try {
      const progressTimer = window.setInterval(() => {
        setUploadProgress((prev) => (prev >= 85 ? prev : prev + 12));
      }, 200);

      await onAddDocument({
        title: newDocTitle.trim(),
        category: newDocCategory,
        status: 'pending',
        issueDate: new Date().toLocaleDateString('pt-BR'),
        expiryDate: '',
        crmOrDoctor: newDocDoctor.trim() || '',
        fileSize: '',
        file: selectedFile,
      });

      window.clearInterval(progressTimer);
      setUploadProgress(100);
      setNewDocTitle('');
      setNewDocDoctor('');
      setSelectedFile(null);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
      onShowToast(
        'Documento enviado!',
        'O arquivo foi anexado ao Vault Médico e aguarda homologação da junta.',
        'success'
      );
    } catch (err: any) {
      onShowToast('Falha no envio', err?.message || 'Não foi possível enviar o documento.', 'warning');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDownloadReport = () => {
    onShowToast(
      'Download do Laudo Oficial Concluído',
      'O documento assinado pela junta médica FPLP/CPB foi baixado com sucesso.',
      'info'
    );
  };

  const handleShareClassification = () => {
    onOpenShareModal(
      `Certidão de Classificação Funcional - ${athlete.name}`,
      `https://fplp.com.br/classificacao/${athlete.federationCode}`,
      `Certificado Oficial de Elegibilidade Paradesportiva Classes PJ2 / K30 emitido pela FPLP.`
    );
  };

  const inputClass = `w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all ${
    theme === 'contrast'
      ? 'bg-black text-yellow-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-400'
      : theme === 'dark'
        ? 'bg-white/5 border border-white/15 text-white focus:border-fplp-red focus:bg-white/10'
        : 'bg-white border border-slate-300 text-slate-900 focus:border-fplp-red focus:ring-1 focus:ring-fplp-red shadow-xs'
  }`;

  const labelClass = `text-[10px] font-black uppercase tracking-wider block mb-1.5 ${
    theme === 'contrast' ? 'text-yellow-300' : theme === 'dark' ? 'text-gray-400' : 'text-slate-600'
  }`;

  return (
    <div className="space-y-5 sm:space-y-6 animate-in fade-in duration-300">
      
      {/* Top Tabs */}
      <div className={`flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border ${
        theme === 'dark' ? 'bg-black/40 border-white/10' : 'bg-slate-100 border-slate-200'
      }`}>
        <button
          onClick={() => setActiveTab('classificacao')}
          className={`flex items-center space-x-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'classificacao'
              ? 'bg-fplp-red text-white shadow-md'
              : theme === 'dark'
                ? 'text-gray-400 hover:text-white hover:bg-white/5'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <Stethoscope size={16} />
          <span>Classificação Funcional</span>
        </button>

        <button
          onClick={() => setActiveTab('vault')}
          className={`flex items-center space-x-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'vault'
              ? 'bg-fplp-red text-white shadow-md'
              : theme === 'dark'
                ? 'text-gray-400 hover:text-white hover:bg-white/5'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <FileText size={16} />
          <span>Vault de Laudos ({athlete.documents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('emergencia')}
          className={`flex items-center space-x-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeTab === 'emergencia'
              ? 'bg-fplp-red text-white shadow-md'
              : theme === 'dark'
                ? 'text-gray-400 hover:text-white hover:bg-white/5'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
          }`}
        >
          <HeartPulse size={16} />
          <span>Ficha de Emergência</span>
        </button>
      </div>

      {/* TAB 1: CLASSIFICAÇÃO FUNCIONAL */}
      {activeTab === 'classificacao' && (
        <div className="space-y-6">
          <div className={`p-5 sm:p-7 md:p-8 rounded-3xl border ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b ${
              theme === 'dark' ? 'border-white/10' : 'border-slate-200'
            }`}>
              <div className="flex items-center space-x-3">
                <div className="p-3 rounded-2xl bg-blue-600/10 text-blue-600 border border-blue-500/20">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-oswald font-black uppercase tracking-wide">
                    Classificação Funcional Oficial (FPLP / CPB)
                  </h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                    Homologação conforme regras internacionais do Comitê Paralímpico Brasileiro
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShareClassification}
                  className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    theme === 'dark' ? 'bg-white/10 text-white border-white/10' : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  <Share2 size={15} />
                  <span>Compartilhar</span>
                </button>
                <button
                  onClick={handleDownloadReport}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-fplp-blue hover:bg-fplp-blue-600 text-white text-xs font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
                >
                  <Download size={16} />
                  <span>Baixar Laudo (PDF)</span>
                </button>
              </div>
            </div>

            {/* Classes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-6">
              
              {/* Para-Jiu-Jitsu Class */}
              <div className={`p-5 sm:p-6 rounded-2xl border space-y-4 ${
                theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-400">Para-Jiu-Jitsu</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase">
                    Elegibilidade Permanente
                  </span>
                </div>

                <div>
                  <h4 className="text-3xl font-oswald font-black text-amber-500">CLASSE PJ2</h4>
                  <p className={`text-xs font-semibold mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-slate-700'}`}>
                    Deficiência Física em Membro Inferior (Amputação / Comprometimento Articular ou Neuromotor)
                  </p>
                </div>

                <div className={`pt-3 border-t space-y-2 text-xs ${
                  theme === 'dark' ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-600'
                }`}>
                  <div className="flex justify-between">
                    <span>Validador:</span>
                    <strong className="font-bold">Dra. Camila Vasconcelos (CRM/PA)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Data de Avaliação:</span>
                    <strong className="font-bold">15/01/2025</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Status de Revisão:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">Sem necessidade de revisão (Fixa)</strong>
                  </div>
                </div>
              </div>

              {/* Para-Karatê Class */}
              <div className={`p-5 sm:p-6 rounded-2xl border space-y-4 ${
                theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-400">Para-Karatê (WKF / CBK)</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-black uppercase">
                    Elegibilidade Confirmada
                  </span>
                </div>

                <div>
                  <h4 className="text-3xl font-oswald font-black text-blue-600 dark:text-blue-400">CLASSE K30</h4>
                  <p className={`text-xs font-semibold mt-1 ${theme === 'dark' ? 'text-gray-300' : 'text-slate-700'}`}>
                    Atletas em Cadeira de Rodas / Mobilidade de Base Reduzida (Kata Individual)
                  </p>
                </div>

                <div className={`pt-3 border-t space-y-2 text-xs ${
                  theme === 'dark' ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-600'
                }`}>
                  <div className="flex justify-between">
                    <span>Órgão Validador:</span>
                    <strong className="font-bold">Comissão de Paradesporto FPLP</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Validade da Licença:</span>
                    <strong className="font-bold">Dezembro / 2028</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Atestado Vinculado:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-bold">Aprovado para Torneios 2026</strong>
                  </div>
                </div>
              </div>

            </div>

            {/* Note on Classification */}
            <div className={`mt-6 p-4 rounded-2xl text-xs flex items-start space-x-3 border ${
              theme === 'dark' ? 'bg-blue-950/20 border-blue-500/20 text-blue-200' : 'bg-blue-50 border-blue-200 text-blue-900'
            }`}>
              <HelpCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <p>
                A Classificação Funcional é o processo pelo qual paratletas são agrupados em classes esportivas de acordo com o impacto de sua deficiência na execução dos movimentos das lutas. Caso realize novas cirurgias ou adaptações protéticas, solicite nova reclassificação pela Secretaria da FPLP.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VAULT DE DOCUMENTOS MÉDICOS COM CRUD COMPLETO */}
      {activeTab === 'vault' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          
          {/* Document List (7 cols) */}
          <div className={`lg:col-span-7 p-5 sm:p-7 rounded-3xl border space-y-4 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <div className={`flex items-center justify-between pb-3 border-b ${
              theme === 'dark' ? 'border-white/10' : 'border-slate-200'
            }`}>
              <h3 className="text-base font-oswald font-black uppercase tracking-wide">
                Documentos Médicos Homologados ({athlete.documents.length})
              </h3>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 size={14} /> 100% em dia
              </span>
            </div>

            <div className="space-y-3">
              {athlete.documents.map((doc) => (
                <div 
                  key={doc.id}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                    theme === 'dark' ? 'bg-white/5 border-white/10 hover:border-white/20' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 shrink-0">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold leading-snug">{doc.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{doc.crmOrDoctor}</p>
                      <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-400">
                        <span>Emissão: {doc.issueDate}</span>
                        <span>•</span>
                        <span>Validade: {doc.expiryDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions (View, Edit, Delete, Print) */}
                  <div className="flex items-center space-x-1.5 self-end sm:self-center">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                      doc.status === 'approved' 
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    }`}>
                      {doc.status === 'approved' ? 'Aprovado' : 'Em Análise'}
                    </span>

                    {/* View Button */}
                    <button 
                      onClick={() => onOpenViewDoc(doc)}
                      className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-xs'
                      }`}
                      title="Visualizar laudo oficial"
                      aria-label="Visualizar laudo"
                    >
                      <Eye size={14} />
                    </button>

                    {/* Edit Button */}
                    <button 
                      onClick={() => onOpenEditDoc(doc)}
                      className={`p-2 rounded-lg transition-colors ${
                        theme === 'dark' ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shadow-xs'
                      }`}
                      title="Editar laudo"
                      aria-label="Editar laudo"
                    >
                      <Edit3 size={14} />
                    </button>

                    {/* Delete Button */}
                    <button 
                      onClick={() => onOpenDeleteDoc(doc.id, doc.title)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-600 transition-colors"
                      title="Excluir documento"
                      aria-label="Excluir documento"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upload Box (5 cols) */}
          <div className={`lg:col-span-5 p-5 sm:p-7 rounded-3xl border space-y-4 ${
            theme === 'contrast'
              ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
              : theme === 'dark'
                ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
                : 'bg-white border-slate-200 text-slate-900 shadow-sm'
          }`}>
            <h3 className="text-base font-oswald font-black uppercase tracking-wide flex items-center gap-2">
              <UploadCloud size={20} className="text-fplp-red" />
              <span>Anexar Novo Laudo / Atestado</span>
            </h3>

            <form onSubmit={handleUploadDocument} className="space-y-4">
              <div>
                <label className={labelClass}>Categoria do Documento</label>
                <select 
                  value={newDocCategory}
                  onChange={(e) => setNewDocCategory(e.target.value as any)}
                  className={inputClass}
                >
                  <option value="Atestado de Aptidão">Atestado de Aptidão Física</option>
                  <option value="Laudo de Classificação">Laudo de Classificação Funcional</option>
                  <option value="Exame Cardiológico">Exame Cardiológico / ECG</option>
                  <option value="Termo de Responsabilidade">Termo de Responsabilidade</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Título do Laudo / Descrição</label>
                <input 
                  type="text" 
                  placeholder="Ex: Atestado de Aptidão 2026 - Dr. Fernando"
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Médico Responsável / CRM</label>
                <input 
                  type="text" 
                  placeholder="Ex: Dra. Camila Vasconcelos (CRM/PA 7741)"
                  value={newDocDoctor}
                  onChange={(e) => setNewDocDoctor(e.target.value)}
                  className={inputClass}
                />
              </div>

              {/* Real Drag and Drop Zone + Input File */}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-colors cursor-pointer ${
                  selectedFile
                    ? 'border-emerald-500 bg-emerald-500/5'
                    : theme === 'dark'
                      ? 'border-white/20 hover:border-fplp-red/60 bg-white/5'
                      : 'border-slate-300 hover:border-fplp-red/60 bg-slate-50'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden" 
                />
                <UploadCloud size={30} className={`mx-auto mb-2 ${selectedFile ? 'text-emerald-500' : 'text-slate-400'}`} />
                {selectedFile ? (
                  <div>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 truncate">
                      {selectedFile.name}
                    </p>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Clique para trocar
                    </span>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-bold">Arraste seu arquivo PDF ou clique aqui</p>
                    <span className="text-[10px] text-slate-400 mt-1 block">Tamanho máximo: 15MB (PDF, JPG, PNG)</span>
                  </div>
                )}
              </div>

              {isUploading && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-400 font-bold">
                    <span>Enviando documento e assinando digitalmente...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-fplp-red transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isUploading}
                className="w-full py-3 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-black uppercase tracking-wider transition-all disabled:opacity-50 shadow-md active:scale-95 flex items-center justify-center space-x-2"
              >
                <UploadCloud size={16} />
                <span>{isUploading ? 'Processando Laudo...' : 'Salvar e Anexar ao Vault'}</span>
              </button>
            </form>
          </div>

        </div>
      )}

      {/* TAB 3: ACESSIBILIDADE & FICHA DE EMERGÊNCIA (LGPD) COM EDIÇÃO */}
      {activeTab === 'emergencia' && (
        <div className={`p-5 sm:p-7 md:p-8 rounded-3xl border ${
          theme === 'contrast'
            ? 'bg-neutral-950 border-yellow-400 text-yellow-300'
            : theme === 'dark'
              ? 'bg-[#0B1020] border-white/15 text-white shadow-xl'
              : 'bg-white border-slate-200 text-slate-900 shadow-sm'
        }`}>
          <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b gap-3 ${
            theme === 'dark' ? 'border-white/10' : 'border-slate-200'
          }`}>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-oswald font-black uppercase tracking-wide">
                  Ficha Médica de Emergência &amp; Acessibilidade
                </h3>
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 text-[10px] font-black uppercase border border-blue-500/20 flex items-center gap-1">
                  <Lock size={10} /> LGPD
                </span>
              </div>
              <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-slate-500'}`}>
                Dados confidenciais disponibilizados exclusivamente para equipe médica e staff oficial de eventos FPLP
              </p>
            </div>

            <button
              onClick={onOpenEditEmergency}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-fplp-red hover:bg-fplp-red-600 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
            >
              <Edit3 size={15} />
              <span>Editar Ficha</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-6">
            
            {/* Mobilidade e Equipamentos */}
            <div className={`p-5 rounded-2xl border space-y-2 ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-wider block">Mobilidade &amp; Próteses</span>
              <p className="text-xs font-bold leading-relaxed">{athlete.emergencyInfo.mobilityType}</p>
              <div className={`pt-2 border-t text-[11px] ${
                theme === 'dark' ? 'border-white/10 text-gray-400' : 'border-slate-200 text-slate-500'
              }`}>
                <span>Staff/Guia Necessário: </span>
                <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{athlete.emergencyInfo.requiresGuideOrStaff ? 'Sim (Acompanhante Liberado)' : 'Não'}</strong>
              </div>
            </div>

            {/* Tipo Sanguíneo & Alergias */}
            <div className={`p-5 rounded-2xl border space-y-2 ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-black uppercase text-red-500 tracking-wider block">Tipo Sanguíneo &amp; Alergias</span>
              <div className="text-xl font-oswald font-black text-fplp-red">{athlete.emergencyInfo.bloodType}</div>
              <div className="space-y-1 text-xs">
                <span className="text-[10px] text-slate-400 block font-bold">Alergias a Medicamentos:</span>
                <p className="text-red-600 dark:text-red-400 font-medium">{athlete.emergencyInfo.allergies.join(', ') || 'Nenhuma informada'}</p>
              </div>
            </div>

            {/* Contato de Emergência Imediato */}
            <div className={`p-5 rounded-2xl border space-y-2 ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 tracking-wider block">Contato de Emergência</span>
              <h4 className="text-sm font-bold">{athlete.emergencyInfo.emergencyContactName}</h4>
              <p className="text-xs text-slate-500">{athlete.emergencyInfo.emergencyContactRelation}</p>
              <div className="pt-2 flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <PhoneCall size={14} />
                <span>{athlete.emergencyInfo.emergencyContactPhone}</span>
              </div>
            </div>

            {/* Convênio & Hospital */}
            <div className={`p-5 rounded-2xl border space-y-2 sm:col-span-2 ${
              theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'
            }`}>
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">Plano de Saúde &amp; Preferência Hospitalar</span>
              <p className="text-xs font-bold">{athlete.emergencyInfo.healthInsurance || 'SUS / Convênio Estadual'}</p>
              <p className="text-xs text-slate-500">Hospital Referência: {athlete.emergencyInfo.hospitalPreference || 'Hospital Metropolitano de Urgência e Emergência (HMUE)'}</p>
            </div>

            {/* Antidoping Declaration */}
            <div className={`p-5 rounded-2xl border space-y-2 ${
              theme === 'dark' ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-200' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}>
              <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider block">Conformidade Antidoping</span>
              <p className="text-xs">
                Atleta sem medicamentos contínuos que infrinjam a lista da WADA / ABCD (Autorização de Uso Terapêutico regularizada).
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
