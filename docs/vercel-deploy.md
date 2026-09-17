# Deploy Vercel — FPLP (`fplp-pa`)

**Conta obrigatória:** `suporte.appeduca@gmail.com`  
**CLI:** `appeduca` · **Time:** `appeducas-projects` · **URL:** https://fplp-pa.vercel.app

Qualquer outra conta (ex.: `ale.inconnext@gmail.com`) **não** deve publicar este projeto.

## Publicar (sempre)

```bash
npm run deploy:vercel
```

O script:

1. Confere `npx vercel whoami` → precisa ser `appeduca`
2. Aborta se a conta estiver errada
3. Copia o projeto para uma pasta **temporária sem `.git`**
4. Publica com `--archive=tgz` **sem metadados de commit** (evita o erro Hobby com `ale.inconnext@gmail.com`)

Deploys via push no GitHub estão **desligados** em `vercel.json` (`git.deploymentEnabled: false`) para o mesmo erro não voltar pelo Git Integration.

## Login correto

```bash
npx vercel whoami
# esperado: appeduca

# se estiver errado:
npx vercel logout
npx vercel login   # suporte.appeduca@gmail.com
```

## Por que o GitHub Deploy falha às vezes?

No plano **Hobby**, a Vercel exige que o **autor do commit** seja membro do time. Commits com `ale.inconnext@gmail.com` geram:

> Fix Git Configuration — The commit author email is not a valid email address…

Por isso o fluxo oficial é **`npm run deploy:vercel`** (CLI + archive), não o push automático com e-mail pessoal.

## Commits Git (opcional, só neste repo)

```bash
git config user.email "suporte.appeduca@gmail.com"
git config user.name "appeduca"
```

Ou pontual:

```bash
git -c user.email="suporte.appeduca@gmail.com" -c user.name="appeduca" commit -m "mensagem"
```

## Não fazer

- Não publicar pela conta pessoal neste projeto Hobby
- Não pular a checagem de `whoami`
- Não usar Deploy via GitHub com commits de e-mail fora do time
