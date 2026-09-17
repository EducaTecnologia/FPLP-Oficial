# Configurar SMTP e e-mail no Supabase (FPLP)

Guia prático para o projeto **fplp** (`vpuzyhjtojudryfqwolp`) enviar e-mails reais de:

- cadastro / confirmação de conta
- recuperação de senha (`/esqueceu-senha`)
- **convite de administrador** (Edge Function `convidar-admin`)

Documentação oficial: [Send emails with custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp).

---

## Por que configurar SMTP próprio?

O e-mail embutido do Supabase **não é para produção**:

| Limitação | Valor típico |
|-----------|----------------|
| Destinatários | Só e-mails da equipe do projeto (Organization → Team) |
| Taxa | ~**2 e-mails/hora** |
| SLA | Sem garantia de entrega |

Sem SMTP customizado, convites, reset de senha e confirmações para usuários externos falham com erros do tipo **"Email address not authorized"** ou simplesmente não chegam.

Com SMTP próprio, o Auth passa a enviar para **qualquer endereço**. Após ativar, o limite inicial costuma ser ~**30 e-mails/hora** (ajuste em Rate Limits).

---

## O que o portal FPLP dispara por e-mail

| Fluxo no app | Endpoint / ação Supabase | Template Auth |
|--------------|--------------------------|---------------|
| Cadastro (`/cadastro`) | `signUp` | Confirm signup |
| Esqueci a senha (`/esqueceu-senha`) | `resetPasswordForEmail` | Reset password |
| Convidar admin (Admin → Configurações → Usuários) | `inviteUserByEmail` (Edge Function) | Invite user |

Redirects usados pelo frontend (BrowserRouter):

- Login após convite/reset: `{origem_do_site}/login`  
  Ex.: `http://localhost:5173/login` ou `https://seudominio.com.br/login`

---

## Passo 1 — Escolher um provedor SMTP

Qualquer serviço com SMTP serve. Opções comuns:

- [Resend](https://resend.com)
- [Brevo](https://www.brevo.com) (ex-Sendinblue)
- [Amazon SES](https://aws.amazon.com/ses/)
- [Postmark](https://postmarkapp.com)
- [Twilio SendGrid](https://sendgrid.com)

Você vai precisar de:

1. **Host** SMTP (ex.: `smtp.resend.com`)
2. **Porta** (preferir `587` com STARTTLS; alguns usam `465` SSL)
3. **Usuário** e **senha** (ou API key como senha)
4. **E-mail remetente** verificado (ex.: `noreply@fplp.com.br`)
5. **Nome do remetente** (ex.: `FPLP Portal`)

### DNS do domínio (obrigatório em produção)

No provedor do domínio (`fplp.com.br` ou subdomínio tipo `mail.fplp.com.br`), configure o que o provedor SMTP pedir:

- **SPF**
- **DKIM**
- **DMARC** (recomendado)

Sem isso, os e-mails caem em spam ou são rejeitados.

**Boa prática:** use domínio separado para Auth e marketing, por exemplo:

- Auth: `noreply@auth.fplp.com.br`
- Marketing: `comunicacao@fplp.com.br`

---

## Passo 2 — Ativar SMTP no Dashboard Supabase

1. Abra o projeto: [Dashboard Supabase](https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp)
2. Vá em **Authentication** → **SMTP Settings**  
   (atalho direto: `https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp/auth/smtp`)
3. Ative **Enable Custom SMTP**
4. Preencha:

| Campo | Exemplo |
|-------|---------|
| Sender email | `noreply@fplp.com.br` |
| Sender name | `FPLP Portal` |
| Host | `smtp.resend.com` |
| Port | `587` |
| Username | (usuário do provedor) |
| Password | (senha / API key) |
| Minimum TLS version | `1.2` (recomendado) |

5. Salve.

A partir daí, cadastro, reset e convites usam esse SMTP.

### Alternativa via Management API

```bash
export SUPABASE_ACCESS_TOKEN="seu-token"   # https://supabase.com/dashboard/account/tokens
export PROJECT_REF="vpuzyhjtojudryfqwolp"

curl -X PATCH "https://api.supabase.com/v1/projects/$PROJECT_REF/config/auth" \
  -H "Authorization: Bearer $SUPABASE_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "external_email_enabled": true,
    "mailer_secure_email_change_enabled": true,
    "mailer_autoconfirm": false,
    "smtp_admin_email": "noreply@fplp.com.br",
    "smtp_host": "smtp.resend.com",
    "smtp_port": "587",
    "smtp_user": "seu-usuario",
    "smtp_pass": "sua-senha",
    "smtp_sender_name": "FPLP Portal"
  }'
```

---

## Passo 3 — URL do site e Redirect URLs

Necessário para os links dos e-mails abrirem o portal certo (`/login` ou `/admin/login`).

1. **Authentication** → **URL Configuration**  
   `https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp/auth/url-configuration`
2. Defina:

| Campo | Desenvolvimento | Produção |
|-------|-----------------|----------|
| Site URL | `http://localhost:5173` | `https://fplp-pa.vercel.app` |
| Redirect URLs | `http://localhost:5173/**` | `https://fplp-pa.vercel.app/**` |

Inclua também as rotas explicitamente:

- `http://localhost:5173/login`
- `http://localhost:5173/admin/login`
- `http://localhost:5173/redefinir-senha`
- `http://localhost:5173/redefinir-senha?portal=admin`
- `http://localhost:5173/redefinir-senha?portal=athlete`
- `https://fplp-pa.vercel.app/login`
- `https://fplp-pa.vercel.app/admin/login`
- `https://fplp-pa.vercel.app/redefinir-senha`
- `https://fplp-pa.vercel.app/redefinir-senha?portal=admin`
- `https://fplp-pa.vercel.app/redefinir-senha?portal=athlete`

A Edge Function `convidar-admin` e o “Esqueci a senha” redirecionam para `/redefinir-senha?portal=admin` (ou `athlete`), onde o usuário define a nova senha antes de entrar.

---

## Passo 4 — Templates de e-mail (obrigatório em produção)

Templates prontos com a identidade FPLP:

- Confirmação de cadastro: [`docs/email-templates/confirm-signup.html`](./email-templates/confirm-signup.html)
- Instruções + assunto: [`docs/email-templates/README.md`](./email-templates/README.md)

1. **Authentication** → **Email Templates**
2. Personalize pelo menos:

| Template | Uso no FPLP | Assunto sugerido |
|----------|-------------|------------------|
| **Confirm signup** | Cadastro de atleta/filiado | `Confirme seu e-mail — Portal FPLP` |
| **Invite user** | Convite de administrador | `Convite de acesso — Portal FPLP Admin` |
| **Reset password** | Esqueci a senha | `Redefinir senha — Portal FPLP` |

Variáveis úteis do Auth: `{{ .ConfirmationURL }}`, `{{ .SiteURL }}`, `{{ .Email }}`.

No body, **não** deixe textos padrão com “Supabase” — use a marca FPLP.

---

## Passo 5 — Rate limits

Após SMTP customizado:

1. **Authentication** → **Rate Limits**  
   `https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp/auth/rate-limits`
2. Ajuste o limite de e-mails/hora conforme o volume esperado (filiações + convites + resets).

---

## Passo 6 — Confirmar se o e-mail está habilitado

Em **Authentication** → **Providers** → **Email**:

- **Enable Email provider** = ligado
- **Confirm email** = ligado em produção (recomendado)  
  - Se desligar, o cadastro entra sem confirmação (útil só em testes locais)
- **Secure email change** = ligado (recomendado)

---

## Como testar no FPLP

### A) Recuperação de senha

1. Garanta `.env.local` com URL e anon key do projeto.
2. Suba o app (`npm run dev`).
3. Abra `/esqueceu-senha?portal=admin` (admin) ou `/esqueceu-senha` (atleta).
4. Confira a caixa de entrada (e spam).
5. O link deve abrir `/redefinir-senha?portal=...` para definir a nova senha.
6. Depois, faça login em `/admin/login` ou `/login`.

### B) Convite de admin

1. Login com `admin@fplp.com.br` (ou outro `super_admin`) em `/admin/login`.
2. Admin → **Configurações** → aba **Usuários** → **Convidar Administrador**.
3. Informe nome, e-mail e perfil.
4. O convidado recebe o e-mail **Invite**, abre `/redefinir-senha?portal=admin`, define a senha e entra no admin.
5. O papel já estará em `papeis_usuario`.

### Checklist de entrega ao cliente (Admin)

- [ ] Site URL + Redirect URLs com `/admin/login` e `/redefinir-senha*`
- [ ] SMTP customizado ativo (e-mails de invite/reset)
- [ ] Edge Function `convidar-admin` publicada
- [ ] Pelo menos um `super_admin` ativo
- [ ] Teste: login admin, convite, reset de senha, salvar Configurações

### C) Cadastro público

1. `/cadastro` com e-mail novo.
2. Se “Confirm email” estiver ativo, a conta só autentica após o clique no link.

---

## Exemplos de credenciais SMTP (referência)

Valores ilustrativos — use os do seu painel do provedor.

### Resend

| Campo | Valor típico |
|-------|----------------|
| Host | `smtp.resend.com` |
| Port | `465` ou `587` |
| Username | `resend` |
| Password | API key `re_...` |
| Sender | domínio verificado no Resend |

### Brevo

| Campo | Valor típico |
|-------|----------------|
| Host | `smtp-relay.brevo.com` |
| Port | `587` |
| Username | e-mail da conta Brevo |
| Password | SMTP key gerada no Brevo |

### Amazon SES

| Campo | Valor típico |
|-------|----------------|
| Host | `email-smtp.sa-east-1.amazonaws.com` (região do SES) |
| Port | `587` |
| Username / Password | credenciais SMTP do IAM/SES |
| Sender | identidade/domínio verificado no SES |

---

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---------|----------------|-------------|
| `Email address not authorized` | Ainda no SMTP padrão | Ativar Custom SMTP |
| E-mail não chega | DNS SPF/DKIM incompleto ou spam | Verificar DNS no provedor; checar spam |
| Link do e-mail abre domínio errado | Site URL / Redirect URLs | Ajustar URL Configuration |
| Convite OK no Admin, sem e-mail | SMTP ou rate limit | Ver Auth logs e Rate Limits |
| Cadastro “ok” mas não loga | Confirm email ligado | Usuário precisa clicar no link |
| Muitos e-mails / abuso | Bots no signup | CAPTCHA no Auth + rate limits |

Logs úteis:

- **Authentication** → **Users** (status do usuário / last sign in)
- **Logs** do projeto (Auth / Edge Functions) para `convidar-admin`

---

## Checklist rápido (produção)

- [ ] Domínio remetente verificado no provedor SMTP
- [ ] SPF + DKIM (+ DMARC) publicados
- [ ] Custom SMTP salvo no projeto `vpuzyhjtojudryfqwolp`
- [ ] Site URL e Redirect URLs apontando para o domínio real
- [ ] Templates Invite / Reset / Confirm revisados
- [ ] Rate limit de e-mail adequado
- [ ] Teste de reset de senha com e-mail externo à equipe
- [ ] Teste de **Convidar Administrador** com e-mail externo
- [ ] Confirm email ativo (se for a política desejada)

---

## Referências

- [Send emails with custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
- [Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits)
- [URL configuration](https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp/auth/url-configuration)
- Edge Function do portal: `supabase/functions/convidar-admin/index.ts`
