import React, { useEffect, useMemo, useState } from 'react';
import {
  UserPlus,
  Home,
  Award,
  FileText,
  CheckCircle,
  ArrowRight,
  CreditCard,
  Shield,
  Info,
  X,
  Loader2,
  Upload,
} from 'lucide-react';
import { useAdminData } from '../context/AdminDataContext';
import { affiliationApi, getPageContent } from '../lib/affiliationApi';
import {
  formatBRL,
  type AffiliationAttachment,
  type PageContent,
} from '../lib/affiliationMappers';

type CheckoutType = 'athlete' | 'entity' | null;

type DocSlot = {
  key: AffiliationAttachment['tipo'];
  label: string;
  hint: string;
};

const DOC_SLOTS: DocSlot[] = [
  { key: 'documento_id', label: 'Documento de Identidade', hint: 'RG/CPF ou CNH (PDF/JPG/PNG)' },
  { key: 'atestado', label: 'Atestado Médico', hint: 'Aptidão física (PDF/JPG)' },
  { key: 'residencia', label: 'Comprovante de Residência', hint: 'Conta recente (PDF/JPG)' },
];

const Affiliation: React.FC = () => {
  const { platformSettings } = useAdminData();
  const [checkout, setCheckout] = useState<CheckoutType>(null);
  const [step, setStep] = useState(1);
  const [page, setPage] = useState<PageContent | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [ehParatleta, setEhParatleta] = useState(false);
  const [anexos, setAnexos] = useState<AffiliationAttachment[]>([]);

  useEffect(() => {
    void getPageContent('filiacao').then(setPage);
  }, []);

  const athleteFee = ehParatleta
    ? platformSettings.paraAthleteAnnualFee
    : platformSettings.standardAnnualFee;
  const entityFee = platformSettings.entityAnnualFee || 450;
  const year = platformSettings.currentSeasonYear || new Date().getFullYear();

  const content = (page?.conteudo || {}) as {
    beneficios_atleta?: string[];
    beneficios_entidade?: string[];
    docs?: { titulo: string; texto: string }[];
    texto_atleta?: string;
    texto_entidade?: string;
  };

  const beneficiosAtleta = content.beneficios_atleta || [
    'Participação em Rankings Oficiais',
    'Acesso a Seletivas Nacionais',
    'Carteira Digital do Atleta',
    'Descontos em Workshops e Cursos',
    'Seguro Esportivo em Eventos FPLP',
  ];
  const beneficiosEntidade = content.beneficios_entidade || [
    'Selo de Qualidade FPLP',
    'Hospedagem de Eventos Oficiais',
    'Voto em Assembleias da Federação',
    'Suporte Jurídico e Administrativo',
    'Visibilidade no Mapa de Clubes do Pará',
  ];
  const docs = content.docs || [
    { titulo: 'Documentos Pessoais', texto: 'RG, CPF e Comprovante de Residência atualizado.' },
    { titulo: 'Atestado Médico', texto: 'Atestado de aptidão física assinado por cardiologista (validade de 6 meses).' },
    { titulo: 'Declaração do Clube', texto: 'Documento assinado pelo professor responsável pelo clube/academia filiada.' },
  ];

  const pixInfo = useMemo(
    () => ({
      key: platformSettings.pixKey,
      type: platformSettings.pixKeyType,
      receiver: platformSettings.pixReceiver,
      bank: platformSettings.pixBank,
    }),
    [platformSettings]
  );

  const startCheckout = (type: CheckoutType) => {
    setCheckout(type);
    setStep(1);
    setError(null);
    setSuccess(false);
    setNome('');
    setDocumento('');
    setEmail('');
    setWhatsapp('');
    setEhParatleta(false);
    setAnexos([]);
    window.scrollTo(0, 0);
  };

  const closeCheckout = () => setCheckout(null);

  const attachmentFor = (tipo: AffiliationAttachment['tipo']) =>
    anexos.find((a) => a.tipo === tipo);

  const handleUpload = async (tipo: AffiliationAttachment['tipo'], file: File | null) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setError('Arquivo acima de 8 MB. Envie um PDF ou imagem menor.');
      return;
    }
    setError(null);
    setUploadingKey(tipo);
    try {
      const uploaded = await affiliationApi.uploadAttachment(file, tipo);
      setAnexos((prev) => [...prev.filter((a) => a.tipo !== tipo), uploaded]);
    } catch (e: any) {
      setError(e?.message || 'Falha no upload. Tente outro arquivo.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSubmit = async () => {
    if (!checkout) return;
    setError(null);
    setSubmitting(true);
    try {
      const isAthlete = checkout === 'athlete';
      await affiliationApi.createRequest({
        tipo: isAthlete ? 'atleta' : 'entidade',
        nome: nome.trim(),
        documento: documento.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        ehParatleta: isAthlete ? ehParatleta : false,
        valorAnuidade: isAthlete ? athleteFee : entityFee,
        anoReferencia: year,
        anexos,
        observacoes: pixInfo.key
          ? `Pagamento via PIX indicado: ${pixInfo.key}`
          : 'Aguardando orientação de pagamento.',
      });
      setSuccess(true);
    } catch (e: any) {
      setError(e?.message || 'Não foi possível enviar a solicitação. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  const CheckoutFlow = () => {
    const isAthlete = checkout === 'athlete';
    const priceValue = isAthlete ? athleteFee : entityFee;
    const price = formatBRL(priceValue);
    const title = isAthlete ? 'Filiação de Atleta' : 'Filiação de Entidade';
    const slots: DocSlot[] = isAthlete
      ? DOC_SLOTS
      : [
          { key: 'documento_id', label: 'CNPJ / Contrato Social', hint: 'PDF do cartão CNPJ ou contrato' },
          { key: 'declaracao_clube', label: 'Documentação da Entidade', hint: 'Estatuto ou ata (PDF)' },
          { key: 'residencia', label: 'Comprovante de Endereço', hint: 'Sede da academia/clube' },
        ];

    if (success) {
      return (
        <div className="fixed inset-0 z-[100] bg-gray-900/95 overflow-y-auto p-4 md:p-10">
          <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-2xl p-8 text-center space-y-4">
            <CheckCircle className="mx-auto text-green-600" size={48} />
            <h2 className="text-2xl font-oswald font-bold uppercase">Solicitação enviada</h2>
            <p className="text-sm text-gray-600">
              Recebemos sua filiação com {anexos.length} anexo(s). A secretaria analisará os dados
              {platformSettings.affiliationEmail
                ? ` e poderá contatar ${platformSettings.affiliationEmail}`
                : ''}
              .
            </p>
            <button
              onClick={closeCheckout}
              className="w-full bg-fplp-blue text-white py-3 rounded font-bold uppercase"
            >
              Fechar
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="fixed inset-0 z-[100] bg-gray-900/95 overflow-y-auto p-4 md:p-10">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-300">
          <div className="bg-fplp-blue p-6 md:p-8 text-white flex justify-between items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-oswald font-bold uppercase">{title}</h2>
              <p className="text-sm opacity-80">
                Passo {step} de 3 - {step === 1 ? 'Identificação' : step === 2 ? 'Documentação' : 'Pagamento'}
              </p>
            </div>
            <button onClick={closeCheckout} className="hover:bg-white/20 p-2 rounded-full">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 md:p-10">
            {error && (
              <div className="mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">
                      Nome Completo {isAthlete ? '' : 'da Entidade'}
                    </label>
                    <input
                      type="text"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      required
                      className="w-full border p-3 rounded"
                      placeholder={isAthlete ? 'Ex: João da Silva' : 'Ex: Academia Força Pará'}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">
                      {isAthlete ? 'CPF' : 'CNPJ'}
                    </label>
                    <input
                      type="text"
                      value={documento}
                      onChange={(e) => setDocumento(e.target.value)}
                      className="w-full border p-3 rounded"
                      placeholder={isAthlete ? '000.000.000-00' : '00.000.000/0000-00'}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">E-mail</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full border p-3 rounded"
                      placeholder="atleta@exemplo.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-gray-500">WhatsApp</label>
                    <input
                      type="text"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full border p-3 rounded"
                      placeholder="(91) 99999-9999"
                    />
                  </div>
                </div>
                {isAthlete && (
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={ehParatleta}
                      onChange={(e) => setEhParatleta(e.target.checked)}
                    />
                    Sou paratleta (anuidade {formatBRL(platformSettings.paraAthleteAnnualFee)})
                  </label>
                )}
                <button
                  disabled={!nome.trim() || !email.trim()}
                  onClick={() => setStep(2)}
                  className="w-full bg-fplp-red text-white py-4 rounded font-bold uppercase flex items-center justify-center disabled:opacity-50"
                >
                  Próximo Passo <ArrowRight className="ml-2" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="bg-blue-50 p-4 border-l-4 border-fplp-blue flex items-start space-x-3">
                  <Info className="text-fplp-blue shrink-0" size={20} />
                  <p className="text-sm text-fplp-blue font-semibold">
                    Envie fotos ou PDFs nítidos (máx. 8 MB cada). Você pode avançar sem todos os arquivos, mas a análise fica mais rápida com a documentação completa.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {slots.map((slot) => {
                    const current = attachmentFor(slot.key);
                    const busy = uploadingKey === slot.key;
                    return (
                      <label
                        key={slot.key}
                        className={`border-2 border-dashed rounded-lg p-6 text-center space-y-2 cursor-pointer transition-colors ${
                          current ? 'border-green-400 bg-green-50' : 'hover:bg-gray-50'
                        }`}
                      >
                        {busy ? (
                          <Loader2 className="mx-auto animate-spin text-fplp-blue" />
                        ) : current ? (
                          <CheckCircle className="mx-auto text-green-600" />
                        ) : (
                          <Upload className="mx-auto text-gray-400" />
                        )}
                        <span className="block text-xs font-bold uppercase">{slot.label}</span>
                        <p className="text-[11px] text-gray-500">
                          {current ? current.nome : slot.hint}
                        </p>
                        <input
                          type="file"
                          accept="image/*,.pdf,application/pdf"
                          className="hidden"
                          disabled={busy}
                          onChange={(e) => void handleUpload(slot.key, e.target.files?.[0] || null)}
                        />
                      </label>
                    );
                  })}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="w-1/3 border py-4 rounded font-bold uppercase">
                    Voltar
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="w-2/3 bg-fplp-red text-white py-4 rounded font-bold uppercase"
                  >
                    Ir para Pagamento
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10">
                <div className="flex justify-between items-center border-b pb-6">
                  <div>
                    <h3 className="text-xl font-bold">Total a pagar:</h3>
                    <p className="text-xs text-gray-500 uppercase">Anuidade {year}</p>
                  </div>
                  <span className="text-4xl font-oswald font-bold text-fplp-blue">{price}</span>
                </div>

                <div className="space-y-6">
                  <h4 className="font-bold flex items-center">
                    <CreditCard className="mr-2" /> Método de Pagamento
                  </h4>
                  <div className="border-2 border-fplp-blue p-4 rounded-lg space-y-2">
                    <p className="font-bold text-sm uppercase">PIX Oficial FPLP</p>
                    <p className="text-sm text-gray-700">
                      Chave ({pixInfo.type}): <strong>{pixInfo.key || 'Configure no Admin'}</strong>
                    </p>
                    <p className="text-xs text-gray-500">Recebedor: {pixInfo.receiver}</p>
                    <p className="text-xs text-gray-500">{pixInfo.bank}</p>
                  </div>

                  <label
                    className={`block border-2 border-dashed rounded-lg p-5 text-center cursor-pointer ${
                      attachmentFor('comprovante_pix') ? 'border-green-400 bg-green-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    {uploadingKey === 'comprovante_pix' ? (
                      <Loader2 className="mx-auto mb-2 animate-spin text-fplp-blue" />
                    ) : (
                      <FileText className="mx-auto mb-2 text-gray-400" />
                    )}
                    <span className="block text-xs font-bold uppercase mb-1">
                      Comprovante PIX (opcional)
                    </span>
                    <p className="text-[11px] text-gray-500">
                      {attachmentFor('comprovante_pix')?.nome ||
                        'Se já pagou, anexe o comprovante agora'}
                    </p>
                    <input
                      type="file"
                      accept="image/*,.pdf,application/pdf"
                      className="hidden"
                      disabled={uploadingKey === 'comprovante_pix'}
                      onChange={(e) =>
                        void handleUpload('comprovante_pix', e.target.files?.[0] || null)
                      }
                    />
                  </label>
                </div>

                <div className="bg-green-50 p-4 rounded flex items-center text-green-700 space-x-3">
                  <Shield size={20} />
                  <span className="text-xs font-bold uppercase">
                    Ambiente Seguro — documentos enviados ao Storage FPLP
                  </span>
                </div>

                <button
                  disabled={submitting || !!uploadingKey}
                  onClick={() => void handleSubmit()}
                  className="w-full bg-green-600 text-white py-5 rounded-lg font-oswald font-bold text-2xl uppercase shadow-xl hover:bg-green-700 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="animate-spin" /> Enviando...
                    </>
                  ) : (
                    'Finalizar Solicitação'
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="pb-20">
      {checkout && <CheckoutFlow />}

      <div className="bg-fplp-red text-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h1 className="text-4xl md:text-6xl font-oswald font-bold uppercase mb-4">
            {page?.titulo || 'Filiação'}
          </h1>
          <p className="text-xl opacity-90 max-w-2xl">
            {page?.subtitulo ||
              'Faça parte da Federação oficial e garanta seu lugar nos rankings estaduais e nacionais.'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white border border-gray-100 shadow-xl rounded-2xl overflow-hidden hover:border-fplp-blue transition-colors group">
            <div className="bg-fplp-blue p-8 text-white">
              <UserPlus size={48} className="mb-4" />
              <h2 className="text-3xl font-oswald font-bold uppercase">Filiação de Atleta</h2>
            </div>
            <div className="p-8 space-y-6">
              <p className="text-gray-600">
                {content.texto_atleta ||
                  'Para atletas individuais que buscam competir oficialmente e ter seu currículo esportivo validado pela FPLP.'}
              </p>
              <ul className="space-y-3">
                {beneficiosAtleta.map((item, i) => (
                  <li key={i} className="flex items-center space-x-2 text-sm">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <h4 className="font-bold text-sm uppercase mb-1">
                  Valor Anual: {formatBRL(platformSettings.standardAnnualFee)}
                </h4>
                <p className="text-xs text-gray-500 mb-2">
                  Paratleta: {formatBRL(platformSettings.paraAthleteAnnualFee)}
                </p>
                <button
                  onClick={() => startCheckout('athlete')}
                  className="w-full bg-fplp-blue text-white py-4 rounded font-oswald font-bold uppercase hover:bg-fplp-blue-600 transition-colors"
                >
                  Iniciar Filiação Atleta
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-100 shadow-xl rounded-2xl overflow-hidden hover:border-fplp-red transition-colors group">
            <div className="bg-fplp-red p-8 text-white">
              <Home size={48} className="mb-4" />
              <h2 className="text-3xl font-oswald font-bold uppercase">Filiação de Clube/Academia</h2>
            </div>
            <div className="p-8 space-y-6">
              <p className="text-gray-600">
                {content.texto_entidade ||
                  'Para entidades, academias e associações que desejam formalizar sua atuação e inscrever seus atletas em blocos.'}
              </p>
              <ul className="space-y-3">
                {beneficiosEntidade.map((item, i) => (
                  <li key={i} className="flex items-center space-x-2 text-sm">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <h4 className="font-bold text-sm uppercase mb-2">
                  Valor Anual: {formatBRL(entityFee)}
                </h4>
                <button
                  onClick={() => startCheckout('entity')}
                  className="w-full bg-fplp-red text-white py-4 rounded font-oswald font-bold uppercase hover:bg-fplp-red-600 transition-colors"
                >
                  Iniciar Filiação Entidade
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-oswald font-bold uppercase text-center mb-12">
            Documentação Necessária
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {docs.map((d) => (
              <div key={d.titulo} className="p-6 bg-gray-50 rounded-lg">
                {d.titulo.includes('Médico') ? (
                  <Award className="text-fplp-blue mb-4" />
                ) : d.titulo.includes('Clube') ? (
                  <CheckCircle className="text-fplp-blue mb-4" />
                ) : (
                  <FileText className="text-fplp-blue mb-4" />
                )}
                <h4 className="font-bold mb-2">{d.titulo}</h4>
                <p className="text-xs text-gray-500">{d.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Affiliation;
