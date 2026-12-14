# portfolio
Professional Full Stack Developer Portfolio

Portfólio profissional Full Stack desenvolvido como projeto Angular com documentação versionada, implementação direta no GitHub pelo ChatGPT a partir de R03A e validação local no IntelliJ. A V1 será avaliada localmente antes de publicação.

## Documentação e continuidade
- [AGENTS.md](AGENTS.md) — regras do projeto e responsabilidades.
- [HANDOFF.md](docs/HANDOFF.md) — como retomar a implementação em uma nova conversa e sincronizar Git.
- [CONTEXT.md](docs/CONTEXT.md) — estado atual, checkpoint e próximo comando.
- [ROTEIRO.md](docs/ROTEIRO.md) — sequência de implementação, estudo, commits e diário real.
- [ROADMAP.md](docs/ROADMAP.md) — marcos e progresso.
- [PROJECT.md](docs/PROJECT.md) — escopo, stack e requisitos.
- [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — identidade visual e interação.

Para retomar: informe ao ChatGPT o repositório e diga “Atualiza o contexto”. O ChatGPT implementa código e documentação diretamente no GitHub; o proprietário sincroniza e valida localmente. Consulte o HANDOFF para evitar conflitos entre commits remotos de docs e código local.

## Stack atual
Angular 22.x, TypeScript 6.0.x, SCSS, Tailwind CSS ^4.3.5, @tailwindcss/postcss ^4.3.5, PostCSS ^8.5.35 e @lucide/angular ^1.91.0. Versões declaradas em package.json; lockfile registra resolução. R02 validado visualmente (Tailwind e Lucide), 2 testes aprovados e build de produção. [Commit R02](https://github.com/chmoreira12/portfolio/commit/68d71d403816da8b4afbb2f9aef076d64f7e4b3c).

## Ambiente e execução local
Ambiente validado em R01: Linux x64, Node.js 24.18.1, npm 11.16.0, Angular CLI 22.3.1 (bootstrap via npx), Angular 22.x, TypeScript 6.0.x e Vitest 5.1.2. Conferir compatibilidade na documentação oficial Angular se usar outras versões. CLI global não é necessário.

```bash
git clone https://github.com/chmoreira12/portfolio.git
cd portfolio
npm ci
npm start
```

Acessar http://localhost:4200/. Para validar, encerrar o servidor (Ctrl+C) e executar:

```bash
npm test -- --watch=false
npm run build
```

O build é gerado em dist/portfolio. R01 foi validado com npm install (npm ci é o comando recomendado para reproduzir a instalação via lockfile), servidor local, 2 testes aprovados e build de produção. [Commit R01](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38). O starter foi substituído; R00–R15 implementados e validação técnica integrada aprovada conforme relato do proprietário. O site não foi publicado. Para push, usar autenticação própria autorizada; nunca incluir credenciais no repositório.

## Validação integrada da V1
Com dependências já instaladas, execute:

```bash
npm run validate
npm start
```

O comando integrado verifica 40 recursos locais, executa a suíte de testes (18 casos previstos), gera o build e executa `npm run check:build` para conferir HTML, metadados, dados estruturados, PDF e arquivos estáticos em dist/portfolio/browser. R15 foi aprovado conforme relato anterior; a validação integrada final R17B ainda é pendente. R16 aprovado visualmente, R17A integra contatos, currículo e WhatsApp. Conferir navegador, console, desktop/mobile, teclado, habilidades e links. Sem deploy; noindex de avaliação preservado (não é controle de acesso). URLs canônicas e imagem social serão configuradas quando houver origem pública confirmada. Consulte docs/CONTEXT.md.

## Publicação planejada
Cloudflare Workers Static Assets + Workers Builds/GitHub, preview develop e produção main; DigitalOcean como alternativa. Ainda não há deploy. Configuração e confirmação de franquias/termos em R17, após aprovação final e autorização explícita. Ver [DEPLOY.md](docs/DEPLOY.md) e PROJECT.md.

Habilidades: SVGs locais em public/images/skills, com atribuição e licença Devicon. Símbolos conceituais próprios não representam logos oficiais.
