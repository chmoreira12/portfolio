# portfolio
Professional Full Stack Developer Portfolio

Portfólio profissional Full Stack desenvolvido como projeto de mentoria Angular, com implementação local no IntelliJ e documentação versionada. A V1 será avaliada localmente antes de publicação.

## Documentação e continuidade
- [AGENTS.md](AGENTS.md) — regras do projeto e responsabilidades.
- [HANDOFF.md](docs/HANDOFF.md) — como retomar a mentoria em uma nova conversa e sincronizar Git.
- [CONTEXT.md](docs/CONTEXT.md) — estado atual, subpasso e próximo comando.
- [ROTEIRO.md](docs/ROTEIRO.md) — sequência de implementação, estudo, commits e diário real.
- [ROADMAP.md](docs/ROADMAP.md) — marcos e progresso.
- [PROJECT.md](docs/PROJECT.md) — escopo, stack e requisitos.
- [DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — identidade visual e interação.

Para retomar: informe ao ChatGPT o repositório e diga “Atualiza o contexto”. O proprietário implementa e envia código; o mentor revisa e mantém a documentação no GitHub. Consulte o HANDOFF para evitar conflitos entre commits remotos de docs e código local.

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

O build é gerado em dist/portfolio. R01 foi validado com npm install (npm ci é o comando recomendado para reproduzir a instalação via lockfile), servidor local, 2 testes aprovados e build de produção. [Commit R01](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38). O projeto ainda contém o starter Angular e não foi publicado. Para push, usar autenticação própria autorizada; nunca incluir credenciais no repositório.
