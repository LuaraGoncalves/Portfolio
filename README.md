# Portfólio profissional — Next.js, .NET e PostgreSQL

O site apresenta os projetos e o perfil profissional. A interface é feita com
Next.js e React; os projetos são lidos no servidor e vêm de uma API ASP.NET
Core. Essa API consulta o PostgreSQL usando Entity Framework Core.

## Organização

```text
Portfolio/
├── frontend/                       site em Next.js (React + TypeScript)
│   ├── app/                        rotas, metadados, sitemap e imagem de prévia
│   ├── components/
│   │   ├── layout/                 cabeçalho, rodapé, tema, animações, WhatsApp
│   │   ├── sections/               hero, sobre, cursos, projetos, estudos, contato
│   │   └── ui/                     peças visuais reutilizáveis (brilho, janela)
│   ├── lib/
│   │   ├── content/                textos do perfil, cursos e estudos fixos
│   │   ├── api/                    chamadas à API .NET e aos Gists do GitHub
│   │   ├── projects/               filtros e estados da lista de projetos
│   │   └── studies/                conversão de Gist em cartão de estudo
│   ├── styles/                     CSS do portfólio (CSS Module)
│   ├── public/projects/            foto de perfil e imagens dos projetos
│   ├── tests/                      testes de filtros e estudos
│   └── Dockerfile
├── backend/                        API ASP.NET Core (.NET 10), Clean Architecture
│   ├── Portfolio.slnx              solução para o Visual Studio
│   ├── Portfolio.Domain/           entidades e regras centrais
│   ├── Portfolio.Application/      casos de uso e contratos
│   ├── Portfolio.Infrastructure/   PostgreSQL, EF Core e migrações
│   ├── Portfolio.Api/              endpoints HTTP e inicialização
│   ├── Portfolio.Tests/            testes automatizados
│   └── Dockerfile
├── docs/                           DEPLOY, DESIGN e PRODUCT
├── .github/workflows/ci.yml        verificação automática a cada push
├── docker-compose.yml              sobe banco + API + site juntos
└── .env.example                    variáveis de ambiente de exemplo
```

O caminho dos dados é: página Next.js no servidor → API .NET → camada de
aplicação → domínio e repositório → PostgreSQL. O navegador já recebe os
projetos junto com a primeira resposta da página; os botões de filtro continuam
interativos.

## Rodar tudo com Docker

1. Instale e abra o Docker Desktop.
2. Na pasta do projeto, execute:

```bash
docker compose up --build -d
```

3. Abra [http://localhost:3000](http://localhost:3000).
4. Veja se os três serviços estão prontos:

```bash
docker compose ps
```

O primeiro início cria o banco, aplica a migração e cadastra Reelvio e Florae.
O volume `portfolio_data` conserva seus registros quando os containers são
recriados. `docker compose down` para os serviços sem apagar esse volume.

## Alterar ou adicionar um projeto

A API pública oferece somente leitura. Assim ninguém consegue editar os
projetos pela internet sem autorização. Para alterar os dados, abra o terminal
no container do banco:

```bash
docker compose exec database psql -U portfolio -d portfolio
```

A tabela `projects` guarda os campos `Title`, `Image`, `Description`,
`Technologies`, `GithubUrl`, `DemoUrl`, `Status`, `ImagePosition`, `Screenshots`
e `DemoVideoUrl`. Exemplo de novo cadastro (troque cada valor pelo conteúdo
real do seu projeto):

```sql
INSERT INTO projects
  ("Id", "Title", "Image", "Description", "Technologies", "GithubUrl",
   "DemoUrl", "Status", "ImagePosition", "Screenshots", "DemoVideoUrl")
VALUES
  (gen_random_uuid(), 'Nome do projeto', '/projects/capa.png', 'Descrição real',
   ARRAY['React', 'TypeScript'], 'https://github.com/SEU-USUARIO/REPOSITORIO',
   NULL, 'Concluído', NULL,
   ARRAY['/projects/tela-1.png', '/projects/tela-2.png'], NULL);
```

Coloque as imagens em `frontend/public/projects/`; no banco, informe o endereço começando
com `/projects/`. O vídeo pode ser um endereço do YouTube ou Vimeo. Para editar,
use `UPDATE projects SET ... WHERE "Id" = 'ID-DO-PROJETO';`. Para sair do banco,
digite `\q`. Não existe painel administrativo; mantenha o acesso ao banco
restrito.

## Estudos (anotações de código)

A seção Estudos junta duas fontes:

- **Gists do GitHub:** crie um Gist **público** em https://gist.github.com e
  coloque `#estudo` na descrição. Formato da descrição:
  `Título | explicação curta #estudo` (a explicação é opcional). O primeiro
  arquivo de código vira o trecho do cartão e a linguagem vira o filtro.
  O site busca os Gists de novo a cada 1 hora; não precisa recompilar.
- **Arquivo local:** `frontend/lib/content/studies.ts`, para anotações fixas (essas exigem
  `docker compose up --build -d` depois de editar).

Opcional: defina `GITHUB_TOKEN` (token somente leitura) no ambiente do
frontend para aumentar o limite de consultas ao GitHub.

## Testes e verificações

```bash
cd frontend
npm run lint
npm run typecheck
npm test
cd ..
dotnet test backend/Portfolio.slnx
docker compose config --quiet
```

Para rodar só o site em modo de desenvolvimento (com a API rodando em
`http://localhost:5080`): `cd frontend`, `npm install` e `npm run dev`.

O GitHub Actions executa esses testes e compila o frontend e o backend ao abrir
um push ou pull request.

## Perfil, currículo e domínio

- E-mail, nome exibido, links e caminhos pessoais ficam em `frontend/lib/content/portfolio.ts`.
- Para mostrar a foto, coloque seu arquivo em `frontend/public/projects/` e ajuste
  `profile.photoUrl` (hoje `/projects/luara-perfil.jpg`).
- Para mostrar o currículo, coloque o PDF em `frontend/public/curriculo.pdf` e ajuste
  `profile.resumeUrl` para `/curriculo.pdf`.
- O nome está como “Luara” até você confirmar o nome profissional completo.
- Antes de publicar em um domínio, copie `.env.example` para `.env`, preencha
  `NEXT_PUBLIC_SITE_URL` com o endereço real e escolha uma senha forte para o
  banco. Depois gere as imagens novamente com `docker compose up --build -d`.

O site gera uma imagem de prévia para compartilhamento. O domínio real é
necessário para formar links canônicos e um sitemap completo.

## Parar

```bash
docker compose down
```

Para apagar também o banco e todos os projetos salvos, o comando é
`docker compose down -v`. Esse comando apaga os dados do volume; não o use se
quiser manter o banco.

Veja [docs/DEPLOY.md](docs/DEPLOY.md) para a publicação em servidor.
