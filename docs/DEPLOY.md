# Publicar o portfólio

O portfólio tem três partes. Na hospedagem gratuita, cada uma fica em um lugar:

| Parte | Onde | O que é |
|---|---|---|
| Banco PostgreSQL | **Neon** (neon.tech) | guarda os projetos |
| API ASP.NET Core | **Render** (render.com) | lê os projetos do banco |
| Site Next.js | **Vercel** (vercel.com) | o que as pessoas visitam |

Faça na ordem: **banco → API → site**. Cada etapa usa um endereço da anterior.

> Antes de começar: as três plataformas publicam a partir do GitHub. Envie seu
> código (`git push`) e junte a branch de trabalho na `main` (pull request no
> GitHub). Elas vão publicar o que estiver na `main`.

## 1. Banco de dados no Neon

1. Acesse https://neon.tech e entre com sua conta do GitHub.
2. Crie um projeto (**New Project**):
   - Name: `portfolio`
   - Postgres version: a mais recente
   - Region: **AWS US East 2 (Ohio)** (perto da API no Render)
3. Ao terminar, clique em **Connect** e copie a **connection string**. Ela
   começa com `postgresql://` e termina com `?sslmode=require`.
   Guarde-a: é a senha do seu banco, não publique em lugar nenhum.

## 2. API no Render

1. Acesse https://render.com e entre com sua conta do GitHub.
2. **New → Web Service** e escolha o repositório `Portfolio`.
3. Preencha:
   - Name: `portfolio-api` (vira `https://portfolio-api-xxxx.onrender.com`)
   - Language: **Docker**
   - Branch: `main`
   - Region: **Ohio (US East)**
   - Root Directory: `backend`
   - Dockerfile Path: `./Dockerfile`
   - Instance Type: **Free**
4. Em **Environment Variables**, adicione:
   - `DATABASE_URL` = a connection string do Neon (passo 1.3)
   - `PORT` = `8080`
5. Em **Advanced → Health Check Path**, coloque `/health`.
6. Clique em **Deploy Web Service** e espere o log mostrar que está no ar
   (a primeira vez leva alguns minutos).
7. Teste no navegador: `https://SEU-ENDERECO.onrender.com/api/v1/projects`.
   Deve aparecer o JSON com Florae e Reelvio. Na primeira inicialização a API
   cria as tabelas e cadastra esses projetos sozinha.

> No plano grátis a API "dorme" depois de 15 minutos sem visitas e leva cerca
> de 1 minuto para acordar. O site já sabe lidar com isso: mostra "Acordando o
> servidor…" e carrega os projetos assim que ela responde.

## 3. Site na Vercel

1. Acesse https://vercel.com e entre com sua conta do GitHub.
2. **Add New → Project** e importe o repositório `Portfolio`.
3. Framework Preset: **Next.js** (detectado sozinho). Root Directory: clique em
   **Edit** e escolha a pasta **`frontend`**.
4. Em **Environment Variables**, adicione:
   - `BACKEND_API_URL` = o endereço da API do Render, **sem barra no final**
     (ex.: `https://portfolio-api-xxxx.onrender.com`)
   - `NEXT_PUBLIC_SITE_URL` = deixe para o passo 6
5. Clique em **Deploy**. Ao terminar, a Vercel mostra o endereço do site
   (ex.: `https://portfolio-luara.vercel.app`).
6. Volte em **Settings → Environment Variables**, crie
   `NEXT_PUBLIC_SITE_URL` com esse endereço e faça **Deployments → ⋯ →
   Redeploy**. Isso corrige links de compartilhamento e o sitemap.

Para trocar o nome do endereço: **Settings → Domains** na Vercel. Se um dia
comprar um domínio próprio, é ali também que ele é ligado.

## Atualizar depois

- **Mudou o código?** Faça `git push` para a `main`. A Vercel e o Render
  publicam sozinhos a nova versão.
- **Novo estudo?** Crie um Gist público com `#estudo` (veja o [README](../README.md)). Aparece
  em até 1 hora, sem publicar nada.
- **Novo projeto ou alteração de projeto?** No painel do Neon, abra
  **SQL Editor** e rode o `INSERT` ou `UPDATE` (exemplo no [README](../README.md)). As imagens
  vão em `frontend/public/projects/` e precisam de `git push`.

## Problemas comuns

| Sintoma | O que conferir |
|---|---|
| Projetos não carregam nunca | `BACKEND_API_URL` na Vercel está certo e sem `/` no final? Abra `https://SUA-API.onrender.com/health`. |
| Render falha ao iniciar | `DATABASE_URL` copiada inteira, com `?sslmode=require`? Veja o log em **Logs**. |
| Vercel falha no build | Veja o log do deploy; rode `npm run check` dentro de `frontend/` antes do push. |

---

## Alternativa: servidor próprio com Docker

Em um servidor Linux (VPS) com Docker, o `docker-compose.yml` sobe as três
partes juntas:

```bash
cp .env.example .env   # preencha NEXT_PUBLIC_SITE_URL e uma senha forte em POSTGRES_PASSWORD
docker compose up --build -d
```

Configure DNS e HTTPS com um proxy reverso (ex.: Caddy) apontando para a porta
`3000`. O banco usa o volume `portfolio_data`: `docker compose down` mantém os
dados; `docker compose down -v` apaga tudo. Para backup, use `pg_dump` dentro
do container do PostgreSQL.
