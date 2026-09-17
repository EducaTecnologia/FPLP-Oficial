import { supabase, isSupabaseConfigured } from './supabase';
import type { AthleteData } from '../data/mockAthleteData';
import {
  mapAthlete,
  athleteCoreToDb,
  mapModalityRow,
  modalityRowToDb,
  mapMedalRow,
  medalToDb,
  mapDocRow,
  athleteDocToDb,
  mapEmergency,
  emergencyToDb,
  mapStats,
  mapProfessional,
  professionalToDb,
  mapEventRow,
  mapEntryRow,
  entryToDb,
  mapTransaction,
  mapFeeRow,
  feeToDb,
  mapSponsorship,
  mapNotification,
  mapTicket,
  ticketToDb,
  mapMedicalRecord,
  medicalRecordToDb,
  type MedicalRecordRow,
  type CompetitionEntryRow,
  type FeeRecordRow,
  type SupportTicketRow,
} from './athletesMappers';
import type { MedicalDocument } from '../types';

const logErr = (scope: string, error: unknown) => {
  console.error(`[FPLP Atletas] ${scope}`, error);
};

const sanitizeFileName = (name: string) =>
  name.replace(/[^\w.\-()+ ]+/g, '_').replace(/\s+/g, '_').slice(0, 80);

const formatFileSize = (bytes: number) => {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
};

export type AthletesBundle = {
  athletes: AthleteData[];
  medicalRecords: MedicalRecordRow[];
  competitionEntries: CompetitionEntryRow[];
  feeRecords: FeeRecordRow[];
  supportTickets: SupportTicketRow[];
};

export async function loadAthletesBundle(): Promise<AthletesBundle | null> {
  if (!isSupabaseConfigured) return null;

  const [
    athletesRes,
    modsRes,
    medalsRes,
    docsRes,
    emergRes,
    statsRes,
    profRes,
    eventsRes,
    feesRes,
    bolsasRes,
    notifRes,
    ticketsRes,
  ] = await Promise.all([
    supabase.from('atletas').select('*').order('criado_em', { ascending: false }),
    supabase.from('atleta_modalidades').select('*'),
    supabase.from('medalhas').select('*'),
    supabase.from('documentos_medicos').select('*').order('criado_em', { ascending: false }),
    supabase.from('info_emergencia').select('*'),
    supabase.from('estatisticas_atleta').select('*'),
    supabase.from('perfil_profissional').select('*'),
    supabase.from('inscricoes_competicao').select('*').order('criado_em', { ascending: false }),
    supabase.from('cobrancas').select('*').order('criado_em', { ascending: false }),
    supabase.from('bolsas_patrocinios').select('*'),
    supabase.from('notificacoes').select('*').order('criado_em', { ascending: false }),
    supabase.from('tickets_suporte').select('*').order('criado_em', { ascending: false }),
  ]);

  const errors = [
    athletesRes.error, modsRes.error, medalsRes.error, docsRes.error, emergRes.error,
    statsRes.error, profRes.error, eventsRes.error, feesRes.error, bolsasRes.error,
    notifRes.error, ticketsRes.error,
  ].filter(Boolean);

  if (errors.length) {
    logErr('loadAthletesBundle', errors);
    return null;
  }

  const athleteRows = athletesRes.data || [];
  const byAthlete = <T extends { atleta_id?: string }>(rows: T[] | null) => {
    const map = new Map<string, T[]>();
    (rows || []).forEach((r) => {
      const id = (r as any).atleta_id as string;
      if (!id) return;
      const list = map.get(id) || [];
      list.push(r);
      map.set(id, list);
    });
    return map;
  };

  const modsMap = byAthlete(modsRes.data);
  const medalsMap = byAthlete(medalsRes.data);
  const docsMap = byAthlete(docsRes.data);
  const eventsMap = byAthlete(eventsRes.data);
  const feesMap = byAthlete(feesRes.data);
  const bolsasMap = byAthlete(bolsasRes.data);
  const notifMap = byAthlete(notifRes.data);
  const emergMap = new Map((emergRes.data || []).map((e: any) => [e.atleta_id, e]));
  const statsMap = new Map((statsRes.data || []).map((e: any) => [e.atleta_id, e]));
  const profMap = new Map((profRes.data || []).map((e: any) => [e.atleta_id, e]));
  const athleteIndex = new Map(athleteRows.map((a: any) => [a.id, a]));

  const athletes = athleteRows.map((row: any) =>
    mapAthlete(row, {
      modalities: (modsMap.get(row.id) || []).map(mapModalityRow),
      medals: (medalsMap.get(row.id) || []).map(mapMedalRow),
      documents: (docsMap.get(row.id) || []).map(mapDocRow),
      emergency: mapEmergency(emergMap.get(row.id) || null),
      events: (eventsMap.get(row.id) || []).map(mapEventRow),
      transactions: (feesMap.get(row.id) || []).map(mapTransaction),
      sponsorships: (bolsasMap.get(row.id) || []).map(mapSponsorship),
      notifications: (notifMap.get(row.id) || []).map(mapNotification),
      stats: mapStats(statsMap.get(row.id) || null),
      professional: mapProfessional(profMap.get(row.id) || null),
    })
  );

  const medicalRecords = (docsRes.data || []).map((d: any) =>
    mapMedicalRecord(d, athleteIndex.get(d.atleta_id))
  );
  const competitionEntries = (eventsRes.data || []).map((e: any) => {
    const ath = athleteIndex.get(e.atleta_id);
    return {
      ...mapEntryRow(e, ath),
      club: ath?.clube || '',
      isParathlete: Boolean(ath?.eh_paratleta),
      functionalClass: ath?.classe_funcional || '',
    };
  });
  const feeRecords = (feesRes.data || []).map((f: any) =>
    mapFeeRow(f, athleteIndex.get(f.atleta_id))
  );
  const supportTickets = (ticketsRes.data || []).map(mapTicket);

  return { athletes, medicalRecords, competitionEntries, feeRecords, supportTickets };
}

export const athletesApi = {
  createAthlete: async (input: any): Promise<AthleteData> => {
    const code =
      input.federationCode ||
      input.registrationNumber ||
      `FPLP-PA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const core = athleteCoreToDb({
      ...input,
      federationCode: code,
      name: input.name,
      photoUrl: input.photoUrl || input.avatar || '',
      affiliationStatus: input.affiliationStatus || input.status || 'pending',
    });

    const { data, error } = await supabase.from('atletas').insert(core as any).select('*').single();
    if (error) throw error;

    const atletaId = data.id as string;

    await supabase.from('info_emergencia').upsert(
      emergencyToDb(
        input.emergencyInfo || {
          mobilityType: 'Nenhuma',
          requiresGuideOrStaff: false,
          bloodType: input.bloodType || 'O+',
          allergies: [],
          medications: [],
          emergencyContactName: input.emergencyContactName || 'Contato de Emergência',
          emergencyContactRelation: input.emergencyContactRelation || 'Familiar',
          emergencyContactPhone: input.emergencyContactPhone || '',
        },
        atletaId
      )
    );

    await supabase.from('estatisticas_atleta').upsert({
      atleta_id: atletaId,
      total_lutas: 0,
      vitorias: 0,
      derrotas: 0,
      taxa_vitoria: '0%',
      medalhas_ouro: 0,
      medalhas_prata: 0,
      medalhas_bronze: 0,
    });

    if (input.modality || input.modalities?.[0]) {
      const m = input.modalities?.[0] || {
        name: input.modality,
        isPara: Boolean(input.isParathlete),
        category: 'Sênior',
        beltOrGrade: input.belt || 'Faixa Branca',
        rankPosition: 1,
        totalPoints: input.points || 0,
        functionalClass: input.functionalClassification || 'Convencional',
        classStatus: 'pending',
        academy: input.club || '',
        coach: input.coach || '',
        rankingHistory: [],
      };
      await supabase.from('atleta_modalidades').insert(modalityRowToDb(m, atletaId));
    }

    const bundle = await loadAthletesBundle();
    const created = bundle?.athletes.find((a) => a.id === atletaId);
    if (!created) throw new Error('Atleta criado, mas não encontrado no reload');
    return created;
  },

  updateAthlete: async (id: string, updated: Partial<AthleteData> | any) => {
    const payload = Object.fromEntries(
      Object.entries(athleteCoreToDb(updated)).filter(([, v]) => v !== undefined)
    );
    if (Object.keys(payload).length) {
      const { error } = await supabase.from('atletas').update(payload).eq('id', id);
      if (error) throw error;
    }

    if (updated.emergencyInfo) {
      const { error } = await supabase
        .from('info_emergencia')
        .upsert(emergencyToDb(updated.emergencyInfo, id));
      if (error) throw error;
    }

    if (updated.professionalProfile) {
      const { error } = await supabase
        .from('perfil_profissional')
        .upsert(professionalToDb(updated.professionalProfile, id));
      if (error) throw error;
    }

    if (updated.stats) {
      const { error } = await supabase.from('estatisticas_atleta').upsert({
        atleta_id: id,
        total_lutas: updated.stats.totalFights,
        vitorias: updated.stats.victories,
        derrotas: updated.stats.losses,
        taxa_vitoria: updated.stats.winRate,
        medalhas_ouro: updated.stats.goldMedals,
        medalhas_prata: updated.stats.silverMedals,
        medalhas_bronze: updated.stats.bronzeMedals,
      });
      if (error) throw error;
    }

    // Replace modalities/medals when full arrays provided
    if (Array.isArray(updated.modalities)) {
      await supabase.from('atleta_modalidades').delete().eq('atleta_id', id);
      if (updated.modalities.length) {
        await supabase
          .from('atleta_modalidades')
          .insert(updated.modalities.map((m: any) => modalityRowToDb(m, id)));
      }
    }
    if (Array.isArray(updated.medals)) {
      await supabase.from('medalhas').delete().eq('atleta_id', id);
      if (updated.medals.length) {
        await supabase.from('medalhas').insert(updated.medals.map((m: any) => medalToDb(m, id)));
      }
    }
  },

  /** Garante cadastro de atleta para a sessão (cria ou vincula por e-mail). */
  ensureAthleteLinked: async (): Promise<string | null> => {
    const { data, error } = await supabase.rpc('fn_garantir_cadastro_atleta_sessao', {
      p_nome: null,
      p_cpf: null,
    });
    if (error) {
      logErr('ensureAthleteLinked', error);
      throw error;
    }
    return (data as string | null) || null;
  },

  uploadAthletePhoto: async (athleteId: string, file: File): Promise<string> => {
    if (!file.type.startsWith('image/')) {
      throw new Error('Envie uma imagem (JPG, PNG ou WEBP).');
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('A foto deve ter no máximo 5 MB.');
    }
    const ext = file.name.includes('.') ? file.name.split('.').pop() : 'jpg';
    const path = `${athleteId}/avatar-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('fotos-atletas').upload(path, file, {
      cacheControl: '3600',
      upsert: true,
      contentType: file.type || 'image/jpeg',
    });
    if (error) {
      logErr('uploadAthletePhoto', error);
      throw error;
    }
    const { data } = supabase.storage.from('fotos-atletas').getPublicUrl(path);
    return data.publicUrl;
  },

  uploadMedicalDocumentFile: async (athleteId: string, file: File): Promise<{ url: string; path: string; sizeLabel: string }> => {
    const allowed =
      file.type === 'application/pdf' ||
      file.type.startsWith('image/') ||
      /\.(pdf|png|jpe?g|webp)$/i.test(file.name);
    if (!allowed) {
      throw new Error('Envie PDF ou imagem (JPG/PNG/WEBP).');
    }
    if (file.size > 10 * 1024 * 1024) {
      throw new Error('O arquivo deve ter no máximo 10 MB.');
    }
    const path = `${athleteId}/${Date.now()}-${sanitizeFileName(file.name)}`;
    const { error } = await supabase.storage.from('documentos-medicos').upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type || undefined,
    });
    if (error) {
      logErr('uploadMedicalDocumentFile', error);
      throw error;
    }

    const { data: signed, error: signErr } = await supabase.storage
      .from('documentos-medicos')
      .createSignedUrl(path, 60 * 60 * 24 * 365);
    if (signErr) {
      logErr('signMedicalDocument', signErr);
    }

    return {
      url: signed?.signedUrl || path,
      path,
      sizeLabel: `${formatFileSize(file.size)}${file.type.includes('pdf') || file.name.toLowerCase().endsWith('.pdf') ? ' PDF' : ''}`,
    };
  },

  addAthleteDocument: async (
    athleteId: string,
    doc: Omit<MedicalDocument, 'id'> & { file?: File }
  ): Promise<MedicalDocument> => {
    let fileUrl = doc.fileUrl || '';
    let fileSize = doc.fileSize || '';
    if (doc.file) {
      const uploaded = await athletesApi.uploadMedicalDocumentFile(athleteId, doc.file);
      fileUrl = uploaded.url;
      fileSize = uploaded.sizeLabel;
    }
    const { data, error } = await supabase
      .from('documentos_medicos')
      .insert(
        athleteDocToDb({
          ...doc,
          athleteId,
          fileUrl,
          fileSize,
          status: doc.status || 'pending',
        })
      )
      .select('*')
      .single();
    if (error) throw error;
    return mapDocRow(data);
  },

  updateAthleteDocument: async (athleteId: string, doc: MedicalDocument): Promise<void> => {
    const payload = {
      titulo: doc.title,
      categoria: doc.category,
      status: doc.status,
      data_emissao: doc.issueDate,
      data_validade: doc.expiryDate,
      crm_medico: doc.crmOrDoctor,
      nome_medico: doc.crmOrDoctor,
      tamanho_arquivo: doc.fileSize,
      arquivo_url: doc.fileUrl || '',
    };
    const { error } = await supabase
      .from('documentos_medicos')
      .update(payload)
      .eq('id', doc.id)
      .eq('atleta_id', athleteId);
    if (error) throw error;
  },

  deleteAthleteDocument: async (athleteId: string, docId: string): Promise<void> => {
    const { error } = await supabase
      .from('documentos_medicos')
      .delete()
      .eq('id', docId)
      .eq('atleta_id', athleteId);
    if (error) throw error;
  },

  deleteAthlete: async (id: string) => {
    const { error } = await supabase.from('atletas').delete().eq('id', id);
    if (error) throw error;
  },

  approveMedicalDocument: async (athleteId: string, docId: string) => {
    const { error } = await supabase
      .from('documentos_medicos')
      .update({ status: 'approved' })
      .eq('id', docId)
      .eq('atleta_id', athleteId);
    if (error) throw error;
  },

  // Medical board
  addMedicalRecord: async (record: Omit<MedicalRecordRow, 'id'>) => {
    const { data, error } = await supabase
      .from('documentos_medicos')
      .insert(medicalRecordToDb(record))
      .select('*')
      .single();
    if (error) throw error;
    return mapMedicalRecord(data, {
      nome: record.athleteName,
      codigo_federacao: record.federationCode,
      modalidade_principal: record.modality,
    });
  },
  updateMedicalRecord: async (id: string, record: Partial<MedicalRecordRow>) => {
    const payload = Object.fromEntries(
      Object.entries(medicalRecordToDb({ ...record, athleteId: record.athleteId || '' } as any)).filter(
        ([k, v]) => k !== 'atleta_id' && v !== undefined
      )
    );
    const { error } = await supabase.from('documentos_medicos').update(payload).eq('id', id);
    if (error) throw error;
  },
  deleteMedicalRecord: async (id: string) => {
    const { error } = await supabase.from('documentos_medicos').delete().eq('id', id);
    if (error) throw error;
  },

  // Competition entries
  addCompetitionEntry: async (entry: Omit<CompetitionEntryRow, 'id'>) => {
    const { data, error } = await supabase.from('inscricoes_competicao').insert(entryToDb(entry)).select('*').single();
    if (error) throw error;
    return mapEntryRow(data, { nome: entry.athleteName, codigo_federacao: entry.federationCode });
  },
  updateCompetitionEntry: async (id: string, entry: Partial<CompetitionEntryRow>) => {
    const payload: Record<string, unknown> = {};
    if (entry.competitionName !== undefined) payload.titulo = entry.competitionName;
    if (entry.modality !== undefined) payload.modalidade = entry.modality;
    if (entry.category !== undefined) payload.categoria = entry.category;
    if (entry.belt !== undefined) payload.faixa = entry.belt;
    if (entry.weightClass !== undefined) payload.classe_peso = entry.weightClass;
    if (entry.weighInStatus !== undefined) payload.status_pesagem = entry.weighInStatus;
    if (entry.officialWeight !== undefined) payload.peso_oficial = entry.officialWeight;
    const { error } = await supabase.from('inscricoes_competicao').update(payload).eq('id', id);
    if (error) throw error;
  },
  deleteCompetitionEntry: async (id: string) => {
    const { error } = await supabase.from('inscricoes_competicao').delete().eq('id', id);
    if (error) throw error;
  },

  // Fees
  addFeeRecord: async (fee: Omit<FeeRecordRow, 'id'>) => {
    const { data, error } = await supabase.from('cobrancas').insert(feeToDb(fee)).select('*').single();
    if (error) throw error;
    return mapFeeRow(data, { nome: fee.athleteName, codigo_federacao: fee.federationCode });
  },
  updateFeeRecord: async (id: string, fee: Partial<FeeRecordRow>) => {
    const payload: Record<string, unknown> = {};
    if (fee.description !== undefined) payload.descricao = fee.description;
    if (fee.amount !== undefined) payload.valor = fee.amount;
    if (fee.dueDate !== undefined) payload.data_vencimento = fee.dueDate;
    if (fee.paidDate !== undefined) payload.data_pagamento = fee.paidDate;
    if (fee.status !== undefined) payload.status = fee.status;
    if (fee.paymentMethod !== undefined) payload.metodo_pagamento = fee.paymentMethod;
    if (fee.pixCode !== undefined) payload.codigo_pix = fee.pixCode;
    if (fee.receiptNumber !== undefined) payload.codigo_recibo = fee.receiptNumber;
    if (fee.scholarshipGrant !== undefined) payload.bolsa_concedida = fee.scholarshipGrant;
    const { error } = await supabase.from('cobrancas').update(payload).eq('id', id);
    if (error) throw error;
  },
  deleteFeeRecord: async (id: string) => {
    const { error } = await supabase.from('cobrancas').delete().eq('id', id);
    if (error) throw error;
  },

  // Tickets
  addSupportTicket: async (ticket: Omit<SupportTicketRow, 'id' | 'createdAt'>) => {
    const { data, error } = await supabase.from('tickets_suporte').insert(ticketToDb(ticket)).select('*').single();
    if (error) throw error;
    return mapTicket(data);
  },
  updateSupportTicket: async (id: string, ticket: Partial<SupportTicketRow>) => {
    const payload = Object.fromEntries(
      Object.entries(ticketToDb(ticket)).filter(([, v]) => v !== undefined)
    );
    const { error } = await supabase.from('tickets_suporte').update(payload).eq('id', id);
    if (error) throw error;
  },
  deleteSupportTicket: async (id: string) => {
    const { error } = await supabase.from('tickets_suporte').delete().eq('id', id);
    if (error) throw error;
  },
};
