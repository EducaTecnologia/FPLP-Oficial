import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle,
  Clock,
  ExternalLink,
  Loader2,
  Paperclip,
  RefreshCw,
  UserPlus,
  XCircle,
} from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import { affiliationApi } from '../../lib/affiliationApi';
import {
  formatBRL,
  type AffiliationAttachment,
  type AffiliationRequest,
  type AffiliationRequestStatus,
} from '../../lib/affiliationMappers';

type Props = {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
};

const statusLabel: Record<AffiliationRequestStatus, string> = {
  pendente: 'Pendente',
  em_analise: 'Em análise',
  aprovada: 'Aprovada',
  recusada: 'Recusada',
  cancelada: 'Cancelada',
};

const tipoDocLabel: Record<AffiliationAttachment['tipo'], string> = {
  documento_id: 'Identidade',
  atestado: 'Atestado',
  residencia: 'Residência',
  declaracao_clube: 'Declaração/Entidade',
  comprovante_pix: 'Comprovante PIX',
  outro: 'Outro',
};

export const AdminAffiliation: React.FC<Props> = ({ onShowToast }) => {
  const { theme } = useAdminData();
  const [items, setItems] = useState<AffiliationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [openingPath, setOpeningPath] = useState<string | null>(null);

  const isLight = theme === 'light';
  const card = isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-700';
  const text = isLight ? 'text-slate-900' : 'text-slate-100';
  const muted = isLight ? 'text-slate-500' : 'text-slate-400';

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await affiliationApi.listRequests();
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const updateStatus = async (id: string, status: AffiliationRequestStatus) => {
    setBusyId(id);
    try {
      await affiliationApi.updateStatus(id, status);
      onShowToast('success', 'Filiação', `Solicitação marcada como ${statusLabel[status]}.`);
      await refresh();
    } catch {
      onShowToast('error', 'Erro', 'Não foi possível atualizar o status.');
    } finally {
      setBusyId(null);
    }
  };

  const openAttachment = async (anexo: AffiliationAttachment) => {
    setOpeningPath(anexo.path);
    try {
      const url = anexo.path
        ? await affiliationApi.getAttachmentUrl(anexo.path)
        : anexo.url;
      if (!url) throw new Error('URL indisponível');
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      onShowToast('error', 'Anexo', 'Não foi possível abrir o arquivo.');
    } finally {
      setOpeningPath(null);
    }
  };

  const pending = items.filter((i) => i.status === 'pendente' || i.status === 'em_analise').length;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={`text-2xl font-oswald font-bold uppercase ${text}`}>Solicitações de Filiação</h1>
          <p className={`text-sm ${muted}`}>
            {pending} aguardando análise · {items.length} no total
          </p>
        </div>
        <button
          onClick={() => void refresh()}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-fplp-blue text-white text-xs font-bold uppercase"
        >
          <RefreshCw size={14} /> Atualizar
        </button>
      </div>

      {loading ? (
        <div className={`flex items-center gap-2 ${muted}`}>
          <Loader2 className="animate-spin" size={18} /> Carregando...
        </div>
      ) : items.length === 0 ? (
        <div className={`rounded-xl border p-8 text-center ${card}`}>
          <UserPlus className={`mx-auto mb-3 ${muted}`} size={32} />
          <p className={muted}>Nenhuma solicitação recebida ainda.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className={`rounded-xl border p-4 md:p-5 ${card}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.tipo}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                        item.status === 'aprovada'
                          ? 'bg-green-100 text-green-700'
                          : item.status === 'recusada'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {statusLabel[item.status]}
                    </span>
                    {item.ehParatleta && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                        Paratleta
                      </span>
                    )}
                  </div>
                  <h3 className={`font-bold ${text}`}>{item.nome}</h3>
                  <p className={`text-xs ${muted}`}>
                    {item.email} · {item.whatsapp || 'sem WhatsApp'} · Doc: {item.documento || '—'}
                  </p>
                  <p className={`text-xs mt-1 ${muted}`}>
                    {formatBRL(item.valorAnuidade)} · Anuidade {item.anoReferencia} ·{' '}
                    {item.criadoEm ? new Date(item.criadoEm).toLocaleString('pt-BR') : ''}
                  </p>

                  {item.anexos?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.anexos.map((anexo) => (
                        <button
                          key={`${anexo.path}-${anexo.tipo}`}
                          type="button"
                          disabled={openingPath === anexo.path}
                          onClick={() => void openAttachment(anexo)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px] font-bold uppercase hover:bg-slate-50 disabled:opacity-60"
                          title={anexo.nome}
                        >
                          {openingPath === anexo.path ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <Paperclip size={12} />
                          )}
                          {tipoDocLabel[anexo.tipo] || anexo.tipo}
                          <ExternalLink size={11} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(item.status === 'pendente' || item.status === 'em_analise') && (
                    <>
                      <button
                        disabled={busyId === item.id}
                        onClick={() => void updateStatus(item.id, 'em_analise')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-bold uppercase"
                      >
                        <Clock size={12} /> Analisar
                      </button>
                      <button
                        disabled={busyId === item.id}
                        onClick={() => void updateStatus(item.id, 'aprovada')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600 text-white text-xs font-bold uppercase"
                      >
                        <CheckCircle size={12} /> Aprovar
                      </button>
                      <button
                        disabled={busyId === item.id}
                        onClick={() => void updateStatus(item.id, 'recusada')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold uppercase"
                      >
                        <XCircle size={12} /> Recusar
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
