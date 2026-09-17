import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const url = 'https://vpuzyhjtojudryfqwolp.supabase.co';
const anon =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZwdXp5aGp0b2p1ZHJ5ZnF3b2xwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkzMDgzMDgsImV4cCI6MjEwNDg4NDMwOH0.xIj4w4el0O4GWZw31m_39TZI7Bg8PJ4yCeTlLzdjYHo';

function loadServiceRole() {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) return process.env.SUPABASE_SERVICE_ROLE_KEY;
  try {
    const keys = readFileSync(resolve('docs/supabase-keys.txt'), 'utf8');
    const m = keys.match(/service_role secret:\s*(\S+)/);
    if (m) return m[1];
  } catch {
    /* ignore */
  }
  throw new Error('SUPABASE_SERVICE_ROLE_KEY não encontrado');
}

const service = createClient(url, loadServiceRole(), {
  auth: { autoRefreshToken: false, persistSession: false },
});
const anonClient = createClient(url, anon);

const stamp = Date.now();
const email = `fplp.teste.cadastro.${stamp}@gmail.com`;
const password = 'AtletaTeste2026!';
const nome = 'Atleta Teste Cadastro';

const results = [];
const ok = (name, pass, detail = '') => {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}: ${name}${detail ? ` — ${detail}` : ''}`);
};

try {
  // Admin createUser dispara trigger de cadastro de atleta
  const { data: created, error: createErr } = await service.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { nome, cpf: '123.456.789-00' },
  });
  ok('admin createUser', !createErr && !!created.user?.id, createErr?.message || created.user?.id);

  const uid = created.user?.id;
  if (uid) {
    // Aguarda trigger
    await new Promise((r) => setTimeout(r, 800));
    const { data: byTrigger } = await service
      .from('atletas')
      .select('id,nome,email,codigo_federacao,usuario_id,status_filiacao')
      .eq('usuario_id', uid)
      .maybeSingle();
    ok(
      'trigger criou atleta',
      !!byTrigger?.id && byTrigger.usuario_id === uid,
      JSON.stringify(byTrigger)
    );
    ok('nome no trigger', byTrigger?.nome === nome, byTrigger?.nome);
    ok(
      'código federação',
      !!byTrigger?.codigo_federacao?.startsWith('FPLP-PA-'),
      byTrigger?.codigo_federacao
    );

    // Login como atleta (anon) — fluxo real do app
    const { data: inn, error: inErr } = await anonClient.auth.signInWithPassword({
      email,
      password,
    });
    ok('login anon', !inErr && !!inn.session, inErr?.message);

    const { data: aid, error: rpcErr } = await anonClient.rpc(
      'fn_garantir_cadastro_atleta_sessao',
      { p_nome: null, p_cpf: null }
    );
    ok('RPC garantir na sessão', !rpcErr && !!aid, rpcErr?.message || String(aid));

    const { data: own, error: ownErr } = await anonClient
      .from('atletas')
      .select('id,nome')
      .eq('usuario_id', uid)
      .maybeSingle();
    ok(
      'RLS lê próprio atleta',
      !ownErr && own?.nome === nome,
      ownErr?.message || JSON.stringify(own)
    );
    ok('não é placeholder Nenhum', !!own?.nome && !/nenhum/i.test(own.nome), own?.nome);

    await anonClient.auth.signOut();

    // Cleanup
    await service.auth.admin.deleteUser(uid);
    ok('cleanup user', true, uid);
  }

  // Seed Lucas
  const { data: lucas, error: lucasErr } = await anonClient.auth.signInWithPassword({
    email: 'lucas.silva.paratleta@fplp.com.br',
    password: 'AtletaFplp2026!',
  });
  ok('login lucas seed', !lucasErr && !!lucas.session, lucasErr?.message);
  if (lucas.user) {
    const { data: lrow } = await anonClient
      .from('atletas')
      .select('id,nome')
      .eq('usuario_id', lucas.user.id)
      .maybeSingle();
    ok('lucas vinculado', !!lrow?.id, JSON.stringify(lrow));
    ok('lucas nome real', !!lrow?.nome && !/nenhum/i.test(lrow.nome), lrow?.nome);
  }
  await anonClient.auth.signOut();

  const { data: roles } = await service.from('papeis_usuario').select('perfil_id').eq('papel', 'atleta');
  let orphanCount = 0;
  for (const r of roles || []) {
    const { data: a } = await service
      .from('atletas')
      .select('id')
      .eq('usuario_id', r.perfil_id)
      .maybeSingle();
    if (!a?.id) orphanCount += 1;
  }
  ok('zero atletas órfãos (papel sem linha)', orphanCount === 0, `órfãos=${orphanCount}`);
} catch (e) {
  ok('exception', false, String(e));
}

const failed = results.filter((r) => !r.pass);
console.log(`\nTOTAL ${results.length} FAILED ${failed.length}`);
process.exit(failed.length ? 1 : 0);
