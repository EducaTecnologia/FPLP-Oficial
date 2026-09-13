# Deploy Vercel — FPLP (`fplp-pa`)

Conta obrigatória: **suporte.appeduca@gmail.com** (CLI: `appeduca` / time `appeducas-projects`).

## Por que o build é bloqueado?

No plano **Hobby**, a Vercel exige que o **e-mail do autor do commit Git** seja de um membro do time.

Se o commit local estiver com `ale.inconnext@gmail.com` (ou outro e-mail fora do time), aparece:

> Fix Git Configuration — The commit author email is not a valid email address…

A conta logada na Vercel pode estar correta (`suporte.appeduca@gmail.com`) e mesmo assim o deploy falha por causa do **autor do Git**.

## Como publicar (recomendado)

```bash
npm run deploy:vercel
```

O script usa `--archive=tgz`, então o deploy é atribuído à **conta Vercel logada**, não ao e-mail do commit.

Confirme antes:

```bash
npx vercel whoami
# deve mostrar: appeduca
```

URL de produção: https://fplp-pa.vercel.app

## Se quiser commits Git também com o e-mail da conta

Só neste repositório (ajuste manual, se quiser):

```bash
git config user.email "suporte.appeduca@gmail.com"
git config user.name "appeduca"
```

Ou em um commit pontual, sem mudar a config:

```bash
git -c user.email="suporte.appeduca@gmail.com" -c user.name="appeduca" commit -m "sua mensagem"
```

## Não fazer

- Não publicar pela conta pessoal `ale.inconnext@gmail.com` neste projeto Hobby
- Não depender de “Deploy via GitHub” com commits de outro e-mail — será bloqueado
