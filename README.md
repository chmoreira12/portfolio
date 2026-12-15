# portfolio
Professional Full Stack Developer Portfolio

Portfólio profissional Full Stack desenvolvido como projeto Angular com documentação versionada, implementação direta no GitHub pelo ChatGPT a partir de R03A e validação local no IntelliJ. **V1 publicada em 14/12/2026: [chmoreira.dev](https://chmoreira.dev/).**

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

O build é gerado em dist/portfolio. R01 foi validado com npm install (npm ci é o comando recomendado para reproduzir a instalação via lockfile), servidor local, 2 testes aprovados e build de produção. [Commit R01](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38). O starter foi substituído; R00–R15 implementados e validação técnica integrada aprovada conforme relato do proprietário. O site está publicado em Cloudflare Workers Static Assets. Para push, usar autenticação própria autorizada; nunca incluir credenciais no repositório.

## Validação integrada da V1
Com dependências já instaladas, execute:

```bash
npm run validate
npm start
```

O comando integrado verifica 40 recursos locais, executa a suíte de testes (18 casos previstos), gera o build e executa `npm run check:build` para conferir HTML, metadados, dados estruturados, PDF e arquivos estáticos em dist/portfolio/browser. R15 foi aprovado conforme relato anterior; a validação integrada final R17B foi aprovada pelo log do proprietário em 2026-12-14 (18/18 testes, build e check:build OK). R16 aprovado visualmente, R17A integra contatos, currículo e WhatsApp. Conferir navegador, console, desktop/mobile, teclado, habilidades e links. R17D acrescentou quatro testes Node de política de release, canonical e sitemap na produção; locais/previews preservam noindex (não é controle de acesso). CI e CD do PR #2 aprovados. Consulte docs/CONTEXT.md.

## Publicação e manutenção
Produção: https://chmoreira.dev/ (main). Homologação: develop, previews nativos do Worker portfolio. Workers Builds executa `npm ci && npm run validate`, publica main com `npx wrangler deploy` e usa `npx wrangler preview` para previews. Wrangler 4.173.1 fixado. Alterações via PR e merge autorizado após CI aprovado. Google Search Console verificado; sitemap reconhecido e indexação solicitada em 14/12/2026, inclusão efetiva pendente. Ver [DEPLOY.md](docs/DEPLOY.md) e [HANDOFF.md](docs/HANDOFF.md).

Habilidades: SVGs locais em public/images/skills, com atribuição e licença Devicon. Símbolos conceituais próprios não representam logos oficiais.

### Histórico — R17B antes da publicação (2026-12-14)
- Evidência: proprietário forneceu a saída de npm run validate, com 1 arquivo de testes aprovado, 18/18 testes aprovados (21,87 s), build concluído em 6,484 s e check:build OK (metadados, dados estruturados, noindex de avaliação, PDF, 40 recursos locais e 3 bundles referenciados).
- Build em dist/portfolio; saída estática dist/portfolio/browser confirmada pelo check:build. Bundle inicial main-TACDQ4TR.js 200,49 kB (transferência estimada 51,39 kB), styles-2G5GLOUW.css 8,57 kB (2,41 kB estimados); total 209,06 kB bruto, 53,80 kB transferência estimada. Abaixo do orçamento inicial de alerta de 500 kB; não corresponde ao peso de todos os assets nem a uma medição Lighthouse.
- R17B aprovado tecnicamente pelo log do proprietário. Próximo R17C: preparar infraestrutura Cloudflare Workers Static Assets e Workers Builds; confirmar autorização antes de provisionamento/conexão/deploy. Domínio, imagem social, canonical e indexação final pendentes. Nenhum deploy realizado.


### R18 — redesign baseado no portfólio Bruno Ribeiro (2026-12-15)
- Pedido explícito: substituir toda a direção visual pela do Bruno, mantendo a foto original do Carlos; Sobre/habilidades no lugar de Atuação, categorias acima das tecnologias com logos dinâmicas; Projetos dentro do painel escuro equivalente a Sobre; demais seções adaptadas.
- Implementação [b5736f6](https://github.com/chmoreira12/portfolio/commit/b5736f6b7b9ff3a20fe7b2e8f65f6fc3e5771885), baseada no CSS de chmoreira12/dr-bruno-ribeiro em 6f6fb13df0e0dbada4a310bd2e45383c8a7d2f96 (somente leitura). Grafite/aço/cinza mineral, hero de largura total com máscara lateral e inferior e foto acima do texto no mobile, navbar e footer no padrão Bruno.
- Seletores de habilidades em grade acima das logos e painel dinâmico, glow radial por posição do ponteiro e elevação individual; estados selecionado/foco e reduced motion. Projetos pessoais no painel escuro com ilustrações conceituais, status e tags existentes; experiência e formação em cards claros, contato em painel escuro. Mantidos JSON, foto, assets, links, currículo, WhatsApp flutuante, componentes Angular, lockfile, SEO e infraestrutura de release.
- 20 testes Angular previstos (18 existentes + 2 sobre hero/painel/ordem e iluminação), além dos checks e testes de release existentes. Nenhum teste/build ou revisão visual independente executado nesta sessão. Próximo: homologação develop, conferir Workers Builds/preview e validar desktop/mobile (360, 390, 768, 1024, 1440 px); obter aceite explícito antes de merge para main. Produção permanece intacta.
