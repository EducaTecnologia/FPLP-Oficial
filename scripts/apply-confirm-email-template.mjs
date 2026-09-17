/**
 * Aplica o template Confirm signup no Supabase Auth (Management API).
 *
 * Uso:
 *   node scripts/apply-confirm-email-template.mjs
 *
 * Lê automaticamente `.env.local` (SUPABASE_ACCESS_TOKEN, ALSO_FIX_SITE_URL).
 * Token: https://supabase.com/dashboard/account/tokens
 */
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  const text = readFileSync(filePath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = val;
  }
}

loadEnvFile(resolve(ROOT, '.env.local'));
loadEnvFile(resolve(ROOT, '.env'));

const PROJECT_REF = process.env.SUPABASE_PROJECT_REF || 'vpuzyhjtojudryfqwolp';
const SITE_URL = 'https://fplp-pa.vercel.app';
const SUBJECT = 'Confirme seu e-mail — Portal FPLP';

const token = process.env.SUPABASE_ACCESS_TOKEN?.trim();
if (!token) {
  console.error(`
ERRO: defina SUPABASE_ACCESS_TOKEN no .env.local

1. Crie um token em: https://supabase.com/dashboard/account/tokens
2. Adicione: SUPABASE_ACCESS_TOKEN=sbp_...
3. Opcional: ALSO_FIX_SITE_URL=1
4. node scripts/apply-confirm-email-template.mjs
`);
  process.exit(1);
}

const htmlPath = resolve(ROOT, 'docs/email-templates/confirm-signup.html');
let html = readFileSync(htmlPath, 'utf8');

// Remove comentário de cabeçalho do arquivo (não é necessário no template)
html = html.replace(/^<!--[\s\S]*?-->\s*/m, '').trim();

const uriAllowList = [
  `${SITE_URL}`,
  `${SITE_URL}/**`,
  `${SITE_URL}/login`,
  `${SITE_URL}/cadastro`,
  `${SITE_URL}/redefinir-senha`,
  `${SITE_URL}/redefinir-senha?portal=athlete`,
  `${SITE_URL}/redefinir-senha?portal=admin`,
  `${SITE_URL}/admin/login`,
  'http://localhost:5173',
  'http://localhost:5173/**',
  'http://localhost:5173/login',
  'http://localhost:5173/redefinir-senha',
  'http://localhost:5173/redefinir-senha?portal=athlete',
  'http://localhost:5173/redefinir-senha?portal=admin',
  'http://localhost:3000',
  'http://localhost:3000/**',
].join(',');

const APPLY_TEMPLATE = process.env.SKIP_EMAIL_TEMPLATE !== '1';
const FIX_SITE = process.env.ALSO_FIX_SITE_URL === '1';

const body = {};

if (APPLY_TEMPLATE) {
  body.mailer_subjects_confirmation = SUBJECT;
  body.mailer_templates_confirmation_content = html;
}

if (FIX_SITE) {
  body.site_url = SITE_URL;
  body.uri_allow_list = uriAllowList;
}

if (!Object.keys(body).length) {
  console.error('Nada para aplicar. Remova SKIP_EMAIL_TEMPLATE=1 ou defina ALSO_FIX_SITE_URL=1.');
  process.exit(1);
}

const url = `https://api.supabase.com/v1/projects/${PROJECT_REF}/config/auth`;
console.log(`PATCH ${url}`);
if (APPLY_TEMPLATE) {
  console.log(`Subject: ${SUBJECT}`);
  console.log(`Body length: ${html.length} chars`);
}
if (body.site_url) console.log(`Site URL: ${body.site_url}`);

const res = await fetch(url, {
  method: 'PATCH',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});

const text = await res.text();
let json;
try {
  json = JSON.parse(text);
} catch {
  json = { raw: text };
}

if (!res.ok) {
  console.error('FALHA', res.status, json);
  process.exit(1);
}

const subjectOk = !APPLY_TEMPLATE || json.mailer_subjects_confirmation === SUBJECT;
const bodyOk =
  !APPLY_TEMPLATE ||
  (typeof json.mailer_templates_confirmation_content === 'string' &&
    json.mailer_templates_confirmation_content.includes('Portal FPLP') &&
    json.mailer_templates_confirmation_content.includes('{{ .ConfirmationURL }}'));

console.log(APPLY_TEMPLATE ? 'OK — template Confirm signup atualizado' : 'OK — Site URL / redirects atualizados');
if (APPLY_TEMPLATE) {
  console.log(`  subject match: ${subjectOk}`);
  console.log(`  body FPLP + ConfirmationURL: ${bodyOk}`);
}
if (json.site_url) console.log(`  site_url: ${json.site_url}`);
if (json.smtp_sender_name) console.log(`  smtp_sender_name: ${json.smtp_sender_name}`);

if (!subjectOk || !bodyOk) {
  console.warn('Aviso: resposta da API não refletiu o esperado; confira no Dashboard.');
  process.exit(2);
}
