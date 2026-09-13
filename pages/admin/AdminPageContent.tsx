import React, { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import { affiliationApi, getPageContent } from '../../lib/affiliationApi';
import type { PageContent } from '../../lib/affiliationMappers';

type Props = {
  onShowToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
};

const SLUGS = [
  { slug: 'filiacao', label: 'Página Filiação' },
  { slug: 'paradesporto', label: 'Página Paradesporto' },
] as const;

export const AdminPageContent: React.FC<Props> = ({ onShowToast }) => {
  const { theme } = useAdminData();
  const [slug, setSlug] = useState<'filiacao' | 'paradesporto'>('paradesporto');
  const [page, setPage] = useState<PageContent | null>(null);
  const [titulo, setTitulo] = useState('');
  const [subtitulo, setSubtitulo] = useState('');
  const [heroImagem, setHeroImagem] = useState('');
  const [jsonText, setJsonText] = useState('{}');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isLight = theme === 'light';
  const card = isLight ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-700';
  const text = isLight ? 'text-slate-900' : 'text-slate-100';
  const muted = isLight ? 'text-slate-500' : 'text-slate-400';
  const input = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-900'
    : 'bg-slate-800 border-slate-600 text-slate-100';

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void getPageContent(slug).then((data) => {
      if (cancelled) return;
      setPage(data);
      setTitulo(data?.titulo || '');
      setSubtitulo(data?.subtitulo || '');
      setHeroImagem(data?.heroImagem || '');
      setJsonText(JSON.stringify(data?.conteudo || {}, null, 2));
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const save = async () => {
    setSaving(true);
    try {
      const conteudo = JSON.parse(jsonText) as Record<string, unknown>;
      await affiliationApi.updatePageContent(slug, {
        titulo,
        subtitulo,
        heroImagem,
        conteudo,
      });
      onShowToast('success', 'Conteúdo', 'Página atualizada com sucesso.');
      setPage((prev) =>
        prev
          ? { ...prev, titulo, subtitulo, heroImagem, conteudo }
          : { slug, titulo, subtitulo, heroImagem, conteudo, ativo: true }
      );
    } catch (e: any) {
      onShowToast('error', 'Erro', e?.message || 'Falha ao salvar. Verifique o JSON.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className={`text-2xl font-oswald font-bold uppercase ${text}`}>Conteúdo das Páginas</h1>
        <p className={`text-sm ${muted}`}>Edite textos públicos de Filiação e Paradesporto.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SLUGS.map((s) => (
          <button
            key={s.slug}
            onClick={() => setSlug(s.slug)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase ${
              slug === s.slug ? 'bg-fplp-blue text-white' : `border ${card}`
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className={`flex items-center gap-2 ${muted}`}>
          <Loader2 className="animate-spin" size={18} /> Carregando...
        </div>
      ) : (
        <div className={`rounded-xl border p-5 space-y-4 ${card}`}>
          {!page && (
            <p className={`text-xs ${muted}`}>Registro não encontrado — salve para criar conteúdo localmente no banco.</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${muted}`}>Título</label>
              <input
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${input}`}
              />
            </div>
            <div>
              <label className={`block text-xs font-bold uppercase mb-1 ${muted}`}>Hero (URL da imagem)</label>
              <input
                value={heroImagem}
                onChange={(e) => setHeroImagem(e.target.value)}
                className={`w-full border rounded-lg px-3 py-2 text-sm ${input}`}
              />
            </div>
          </div>
          <div>
            <label className={`block text-xs font-bold uppercase mb-1 ${muted}`}>Subtítulo</label>
            <textarea
              value={subtitulo}
              onChange={(e) => setSubtitulo(e.target.value)}
              rows={2}
              className={`w-full border rounded-lg px-3 py-2 text-sm ${input}`}
            />
          </div>
          <div>
            <label className={`block text-xs font-bold uppercase mb-1 ${muted}`}>
              Conteúdo estruturado (JSON)
            </label>
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              rows={16}
              className={`w-full border rounded-lg px-3 py-2 text-xs font-mono ${input}`}
            />
          </div>
          <button
            disabled={saving}
            onClick={() => void save()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-fplp-blue text-white text-xs font-bold uppercase disabled:opacity-70"
          >
            {saving ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />}
            Salvar página
          </button>
        </div>
      )}
    </div>
  );
};
