# Templates de e-mail Auth — Portal FPLP

Identidade visual: azul `#0D47A1`, vermelho `#D32F2F`, header `#050511`, logo oficial.

Cole cada HTML em [Authentication → Email Templates](https://supabase.com/dashboard/project/vpuzyhjtojudryfqwolp/auth/templates).  
**Não use** a marca “Supabase” no assunto nem no corpo.

| Template no Dashboard | Arquivo | Assunto sugerido |
|-----------------------|---------|------------------|
| **Confirm sign up** | [`confirm-signup.html`](./confirm-signup.html) | `Confirme seu e-mail — Portal FPLP` |
| **Invite user** | [`invite-user.html`](./invite-user.html) | `Convite de acesso — Portal FPLP` |
| **Magic Link** | [`magic-link.html`](./magic-link.html) | `Seu link de acesso — Portal FPLP` |
| **Change Email Address** | [`change-email.html`](./change-email.html) | `Confirme seu novo e-mail — Portal FPLP` |
| **Reset Password** | [`reset-password.html`](./reset-password.html) | `Redefinir senha — Portal FPLP` |
| **Reauthentication** | [`reauthentication.html`](./reauthentication.html) | `{{ .Token }} é seu código de verificação — FPLP` |

## Variáveis principais

| Variável | Uso |
|----------|-----|
| `{{ .ConfirmationURL }}` | Link de ação (confirmar, convite, reset, magic link) |
| `{{ .Token }}` | OTP de 6 dígitos (magic link / reautenticação) |
| `{{ .SiteURL }}` | Site URL do projeto |
| `{{ .Email }}` | E-mail atual |
| `{{ .NewEmail }}` | Novo e-mail (change email) |
| `{{ .Data }}` | Metadata (`nome`, etc.) — usado no convite |

## Site URL

Para os links abrirem o domínio hospedado (não `localhost`):

- **Site URL:** `https://fplp-pa.vercel.app`
- **Redirect URLs:** `https://fplp-pa.vercel.app/**` (+ rotas `/login`, `/redefinir-senha*`, `/admin/login`)

## Aplicar via script

`confirm-signup` (e Site URL) via Management API:

```powershell
node scripts/apply-confirm-email-template.mjs
```

Requer `SUPABASE_ACCESS_TOKEN` no `.env.local`. No plano Free, customizar body só funciona com **SMTP próprio** — veja `docs/supabase-smtp-email.md`.
