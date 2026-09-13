import { supabase, isSupabaseConfigured } from './supabase';
import {
  mapModality,
  modalityToDb,
  mapCompetition,
  competitionToDb,
  mapRanking,
  rankingToDb,
  mapResultsDoc,
  resultsDocToDb,
  mapNews,
  newsToDb,
  mapGallery,
  galleryToDb,
  mapDirector,
  directorToDb,
  mapTransparencyDoc,
  transparencyToDb,
  mapFederationContent,
  federationHistoryToDb,
  mapContactSettings,
  contactSettingsToDb,
  mapContactMessage,
  contactMessageToDb,
  mapSocial,
  socialToDb,
  mapPlatformSettings,
  platformSettingsToDb,
  mapAuditLog,
  mapBanner,
  bannerToDb,
  mapVideo,
  videoToDb,
  mapPartner,
  partnerToDb,
  type HomeBanner,
  type HomeVideo,
  type HomePartner,
} from './cmsMappers';
import type {
  ContactMessage,
  ContactSettings,
  FederationDirector,
  FederationInfo,
  PlatformSettings,
  RankingEntry,
  ResultsDoc,
  SocialMediaSetting,
  TransparencyDoc,
  AuditLogEntry,
} from '../context/AdminDataContext';
import type { Competition, Modality, NewsItem } from '../types';

const logErr = (scope: string, error: unknown) => {
  console.error(`[FPLP CMS] ${scope}`, error);
};

export type CmsSnapshot = {
  federationInfo: FederationInfo;
  modalities: Modality[];
  competitions: Competition[];
  rankings: RankingEntry[];
  resultsDocs: ResultsDoc[];
  newsList: NewsItem[];
  galleryItems: ReturnType<typeof mapGallery>[];
  contactSettings: ContactSettings;
  contactMessages: ContactMessage[];
  socialLinks: SocialMediaSetting[];
  platformSettings: PlatformSettings;
  auditLogs: AuditLogEntry[];
  homeBanners: HomeBanner[];
  homeVideos: HomeVideo[];
  homePartners: HomePartner[];
};

export async function loadCmsSnapshot(): Promise<CmsSnapshot | null> {
  if (!isSupabaseConfigured) return null;

  const [
    fedRes,
    dirRes,
    docRes,
    modRes,
    compRes,
    rankRes,
    resultsRes,
    newsRes,
    galRes,
    contactRes,
    msgRes,
    socialRes,
    platRes,
    auditRes,
    bannersRes,
    videosRes,
    partnersRes,
  ] = await Promise.all([
    supabase.from('federacao_conteudo').select('*').eq('id', 1).maybeSingle(),
    supabase.from('diretores').select('*').order('ordem').order('criado_em'),
    supabase.from('documentos_transparencia').select('*').order('criado_em', { ascending: false }),
    supabase.from('modalidades').select('*').order('ordem').order('nome'),
    supabase.from('competicoes').select('*').order('criado_em', { ascending: false }),
    supabase.from('rankings_publicos').select('*').order('pontos', { ascending: false }),
    supabase.from('resultados_documentos').select('*').order('criado_em', { ascending: false }),
    supabase.from('noticias').select('*').order('criado_em', { ascending: false }),
    supabase.from('galeria_midia').select('*').order('criado_em', { ascending: false }),
    supabase.from('contatos_config').select('*').eq('id', 1).maybeSingle(),
    supabase.from('mensagens_contato').select('*').order('criado_em', { ascending: false }),
    supabase.from('redes_sociais').select('*').order('ordem').order('criado_em'),
    supabase.from('configuracoes_plataforma').select('*').eq('id', 1).maybeSingle(),
    supabase.from('logs_auditoria').select('*').order('registrado_em', { ascending: false }).limit(50),
    supabase.from('banners_home').select('*').order('ordem').order('criado_em'),
    supabase.from('videos_home').select('*').order('ordem').order('criado_em'),
    supabase.from('parceiros').select('*').order('ordem').order('criado_em'),
  ]);

  const errors = [
    fedRes.error, dirRes.error, docRes.error, modRes.error, compRes.error, rankRes.error,
    resultsRes.error, newsRes.error, galRes.error, contactRes.error, msgRes.error,
    socialRes.error, platRes.error, auditRes.error, bannersRes.error, videosRes.error, partnersRes.error,
  ].filter(Boolean);

  if (errors.length) {
    logErr('loadCmsSnapshot', errors);
    return null;
  }

  const directors = (dirRes.data || []).map(mapDirector);
  const documents = (docRes.data || []).map(mapTransparencyDoc);

  return {
    federationInfo: mapFederationContent(fedRes.data, directors, documents),
    modalities: (modRes.data || []).map(mapModality),
    competitions: (compRes.data || []).map(mapCompetition),
    rankings: (rankRes.data || []).map(mapRanking),
    resultsDocs: (resultsRes.data || []).map(mapResultsDoc),
    newsList: (newsRes.data || []).map(mapNews),
    galleryItems: (galRes.data || []).map(mapGallery),
    contactSettings: mapContactSettings(contactRes.data || {}),
    contactMessages: (msgRes.data || []).map(mapContactMessage),
    socialLinks: (socialRes.data || []).map(mapSocial),
    platformSettings: mapPlatformSettings(platRes.data || {}),
    auditLogs: (auditRes.data || []).map(mapAuditLog),
    homeBanners: (bannersRes.data || []).map(mapBanner),
    homeVideos: (videosRes.data || []).map(mapVideo),
    homePartners: (partnersRes.data || []).map(mapPartner),
  };
}

async function run(scope: string, promise: PromiseLike<{ error: any }>) {
  const { error } = await promise;
  if (error) {
    logErr(scope, error);
    throw error;
  }
}

export const cmsApi = {
  updateFederationHistory: async (data: Partial<FederationInfo>) => {
    const payload = Object.fromEntries(
      Object.entries(federationHistoryToDb(data)).filter(([, v]) => v !== undefined)
    );
    await run('updateFederationHistory', supabase.from('federacao_conteudo').update(payload).eq('id', 1));
  },

  addDirector: async (director: Omit<FederationDirector, 'id'>) => {
    const { data, error } = await supabase.from('diretores').insert(directorToDb(director)).select('*').single();
    if (error) throw error;
    return mapDirector(data);
  },

  updateDirector: async (id: string, director: Partial<FederationDirector>) => {
    const payload = Object.fromEntries(
      Object.entries(directorToDb(director)).filter(([, v]) => v !== undefined)
    );
    await run('updateDirector', supabase.from('diretores').update(payload).eq('id', id));
  },

  deleteDirector: async (id: string) => {
    await run('deleteDirector', supabase.from('diretores').delete().eq('id', id));
  },

  addDocument: async (doc: Omit<TransparencyDoc, 'id'>) => {
    const { data, error } = await supabase.from('documentos_transparencia').insert(transparencyToDb(doc)).select('*').single();
    if (error) throw error;
    return mapTransparencyDoc(data);
  },

  deleteDocument: async (id: string) => {
    await run('deleteDocument', supabase.from('documentos_transparencia').delete().eq('id', id));
  },

  addModality: async (modality: Omit<Modality, 'id'>) => {
    const { data, error } = await supabase.from('modalidades').insert(modalityToDb(modality)).select('*').single();
    if (error) throw error;
    return mapModality(data);
  },

  updateModality: async (id: string, modality: Partial<Modality>) => {
    const payload = Object.fromEntries(
      Object.entries(modalityToDb(modality as any)).filter(([, v]) => v !== undefined)
    );
    await run('updateModality', supabase.from('modalidades').update(payload).eq('id', id));
  },

  deleteModality: async (id: string) => {
    await run('deleteModality', supabase.from('modalidades').delete().eq('id', id));
  },

  addCompetition: async (comp: Omit<Competition, 'id'>) => {
    const { data, error } = await supabase.from('competicoes').insert(competitionToDb(comp)).select('*').single();
    if (error) throw error;
    return mapCompetition(data);
  },

  updateCompetition: async (id: string, comp: Partial<Competition>) => {
    const payload = Object.fromEntries(
      Object.entries(competitionToDb(comp)).filter(([, v]) => v !== undefined)
    );
    await run('updateCompetition', supabase.from('competicoes').update(payload).eq('id', id));
  },

  deleteCompetition: async (id: string) => {
    await run('deleteCompetition', supabase.from('competicoes').delete().eq('id', id));
  },

  addRankingEntry: async (entry: Omit<RankingEntry, 'id'>) => {
    const { data, error } = await supabase.from('rankings_publicos').insert(rankingToDb(entry)).select('*').single();
    if (error) throw error;
    return mapRanking(data);
  },

  updateRankingEntry: async (id: number, entry: Partial<RankingEntry>) => {
    const payload = Object.fromEntries(
      Object.entries(rankingToDb(entry)).filter(([, v]) => v !== undefined)
    );
    await run('updateRankingEntry', supabase.from('rankings_publicos').update(payload).eq('id', id));
  },

  deleteRankingEntry: async (id: number) => {
    await run('deleteRankingEntry', supabase.from('rankings_publicos').delete().eq('id', id));
  },

  addResultsDoc: async (doc: Omit<ResultsDoc, 'id'>) => {
    const { data, error } = await supabase.from('resultados_documentos').insert(resultsDocToDb(doc)).select('*').single();
    if (error) throw error;
    return mapResultsDoc(data);
  },

  deleteResultsDoc: async (id: string) => {
    await run('deleteResultsDoc', supabase.from('resultados_documentos').delete().eq('id', id));
  },

  addNews: async (news: Omit<NewsItem, 'id'>) => {
    const { data, error } = await supabase.from('noticias').insert(newsToDb(news)).select('*').single();
    if (error) throw error;
    return mapNews(data);
  },

  updateNews: async (id: string, news: Partial<NewsItem>) => {
    const payload = Object.fromEntries(
      Object.entries(newsToDb(news)).filter(([, v]) => v !== undefined)
    );
    await run('updateNews', supabase.from('noticias').update(payload).eq('id', id));
  },

  deleteNews: async (id: string) => {
    await run('deleteNews', supabase.from('noticias').delete().eq('id', id));
  },

  addGalleryItem: async (item: {
    type?: 'photo' | 'video';
    url?: string;
    title?: string;
    date?: string;
    event?: string;
  }) => {
    const { data, error } = await supabase.from('galeria_midia').insert(galleryToDb(item)).select('*').single();
    if (error) throw error;
    return mapGallery(data);
  },

  updateGalleryItem: async (id: string, item: {
    type?: 'photo' | 'video';
    url?: string;
    title?: string;
    date?: string;
    event?: string;
  }) => {
    const payload = Object.fromEntries(
      Object.entries(galleryToDb(item)).filter(([, v]) => v !== undefined)
    );
    await run('updateGalleryItem', supabase.from('galeria_midia').update(payload).eq('id', id));
  },

  deleteGalleryItem: async (id: string) => {
    await run('deleteGalleryItem', supabase.from('galeria_midia').delete().eq('id', id));
  },

  updateContactSettings: async (settings: Partial<ContactSettings>) => {
    const payload = Object.fromEntries(
      Object.entries(contactSettingsToDb(settings)).filter(([, v]) => v !== undefined)
    );
    await run('updateContactSettings', supabase.from('contatos_config').update(payload).eq('id', 1));
  },

  addContactMessage: async (msg: Partial<ContactMessage> & { name: string; email: string; message: string }) => {
    const { data, error } = await supabase.from('mensagens_contato').insert(contactMessageToDb(msg)).select('*').single();
    if (error) throw error;
    return mapContactMessage(data);
  },

  updateMessageStatus: async (id: string, status: ContactMessage['status']) => {
    await run('updateMessageStatus', supabase.from('mensagens_contato').update({ status }).eq('id', id));
  },

  deleteMessage: async (id: string) => {
    await run('deleteMessage', supabase.from('mensagens_contato').delete().eq('id', id));
  },

  addSocialLink: async (link: Omit<SocialMediaSetting, 'id'>) => {
    const { data, error } = await supabase.from('redes_sociais').insert(socialToDb(link)).select('*').single();
    if (error) throw error;
    return mapSocial(data);
  },

  updateSocialLink: async (id: string, link: Partial<SocialMediaSetting>) => {
    const payload = Object.fromEntries(
      Object.entries(socialToDb(link)).filter(([, v]) => v !== undefined)
    );
    await run('updateSocialLink', supabase.from('redes_sociais').update(payload).eq('id', id));
  },

  deleteSocialLink: async (id: string) => {
    await run('deleteSocialLink', supabase.from('redes_sociais').delete().eq('id', id));
  },

  updatePlatformSettings: async (settings: Partial<PlatformSettings>) => {
    const payload = Object.fromEntries(
      Object.entries(platformSettingsToDb(settings)).filter(([, v]) => v !== undefined)
    );
    await run('updatePlatformSettings', supabase.from('configuracoes_plataforma').update(payload).eq('id', 1));
  },

  addAuditLog: async (entry: Omit<AuditLogEntry, 'id' | 'timestamp'>) => {
    const { data, error } = await supabase
      .from('logs_auditoria')
      .insert({
        usuario_nome: entry.user,
        acao: entry.action,
        categoria: entry.category,
        detalhes: entry.details,
      })
      .select('*')
      .single();
    if (error) throw error;
    return mapAuditLog(data);
  },

  // Home
  upsertBanners: async (items: HomeBanner[]) => {
    // replace strategy for simplicity when AdminHome saves full list
    await run('clearBanners', supabase.from('banners_home').delete().neq('id', '00000000-0000-0000-0000-000000000000'));
    if (!items.length) return [];
    const rows = items.map((b, i) => ({ ...bannerToDb(b), ordem: i }));
    const { data, error } = await supabase.from('banners_home').insert(rows).select('*');
    if (error) throw error;
    return (data || []).map(mapBanner);
  },

  upsertVideos: async (items: HomeVideo[]) => {
    await run('clearVideos', supabase.from('videos_home').delete().neq('id', '00000000-0000-0000-0000-000000000000'));
    if (!items.length) return [];
    const rows = items.map((v, i) => ({ ...videoToDb(v), ordem: i }));
    const { data, error } = await supabase.from('videos_home').insert(rows).select('*');
    if (error) throw error;
    return (data || []).map(mapVideo);
  },

  upsertPartners: async (items: HomePartner[]) => {
    await run('clearPartners', supabase.from('parceiros').delete().neq('id', '00000000-0000-0000-0000-000000000000'));
    if (!items.length) return [];
    const rows = items.map((p, i) => ({ ...partnerToDb(p), ordem: i }));
    const { data, error } = await supabase.from('parceiros').insert(rows).select('*');
    if (error) throw error;
    return (data || []).map(mapPartner);
  },

  addBanner: async (b: Omit<HomeBanner, 'id'>) => {
    const { data, error } = await supabase.from('banners_home').insert(bannerToDb(b)).select('*').single();
    if (error) throw error;
    return mapBanner(data);
  },
  updateBanner: async (id: string, b: Partial<HomeBanner>) => {
    const payload = Object.fromEntries(Object.entries(bannerToDb(b)).filter(([, v]) => v !== undefined));
    await run('updateBanner', supabase.from('banners_home').update(payload).eq('id', id));
  },
  deleteBanner: async (id: string) => {
    await run('deleteBanner', supabase.from('banners_home').delete().eq('id', id));
  },
  addVideo: async (v: Omit<HomeVideo, 'id'>) => {
    const { data, error } = await supabase.from('videos_home').insert(videoToDb(v)).select('*').single();
    if (error) throw error;
    return mapVideo(data);
  },
  updateVideo: async (id: string, v: Partial<HomeVideo>) => {
    const payload = Object.fromEntries(Object.entries(videoToDb(v)).filter(([, v2]) => v2 !== undefined));
    await run('updateVideo', supabase.from('videos_home').update(payload).eq('id', id));
  },
  deleteVideo: async (id: string) => {
    await run('deleteVideo', supabase.from('videos_home').delete().eq('id', id));
  },
  addPartner: async (p: Omit<HomePartner, 'id'>) => {
    const { data, error } = await supabase.from('parceiros').insert(partnerToDb(p)).select('*').single();
    if (error) throw error;
    return mapPartner(data);
  },
  updatePartner: async (id: string, p: Partial<HomePartner>) => {
    const payload = Object.fromEntries(Object.entries(partnerToDb(p)).filter(([, v]) => v !== undefined));
    await run('updatePartner', supabase.from('parceiros').update(payload).eq('id', id));
  },
  deletePartner: async (id: string) => {
    await run('deletePartner', supabase.from('parceiros').delete().eq('id', id));
  },
};
