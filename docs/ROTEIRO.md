# Roteiro de implementação e estudo — Portfólio

Este é o guia pedagógico e o registro cronológico da construção do projeto. O ROADMAP.md mostra os marcos; este arquivo detalha como executar, validar, versionar e estudar cada incremento. O CONTEXT.md resume o estado atual. AGENTS.md contém as regras de trabalho.

Objetivo: o proprietário deve conseguir reconstruir o raciocínio técnico a partir deste roteiro e do histórico Git, mesmo após receber a V1 completa. Cada etapa abaixo é uma unidade de estudo e um checkpoint de commit. O estado atualizado de cada etapa consta no diário e no ROADMAP.md. A ordem é intencional; adaptações justificadas devem ser registradas, nunca ocultadas.

## Protocolo vigente após publicação
Usar develop → CI/preview → PR → merge autorizado → CD → conferência da produção. Ver AGENTS.md e DEPLOY.md. O protocolo abaixo documenta a construção inicial; não fazer novas alterações de código diretamente na main.

## Protocolo histórico — implementação direta desde R03A

Até R03A, o proprietário implementou manualmente no IntelliJ com orientação do ChatGPT. Em 2026-12-14 autorizou implementação direta pelo ChatGPT no GitHub, para acelerar publicação e estudar depois. Ver HANDOFF.md.
1. Ler documentação e conferir main, checkpoint e evidências; não sobrescrever alterações locais.
2. Implementar por checkpoints coerentes, com commits de código Rxx e documentação separada. Manter diário técnico para estudo posterior.
3. Orientar proprietário a sincronizar com git pull --ff-only origin main (árvore limpa), executar testes/build e validar visualmente conforme etapa. Não confundir revisão estática com execução.
4. Corrigir falhas com novos commits. Registrar resultados reais, SHA, decisões, limitações e próximo passo em ROTEIRO, CONTEXT e ROADMAP. Não marcar checkpoint concluído antes de validação.
5. Preservar histórico (sem squash, reset destrutivo, amend ou force-push). Não incluir segredos, node_modules ou dist. Não fazer deploy sem autorização.

## Sequência planejada

### R00 — Documentação inicial (M00) — concluído
- Ler as especificações; estruturar instruções, design, roadmap, contexto e roteiro.
- Estudar: requisitos, restrições, critérios de aceite, Git como registro de evolução.
- Validação: arquivos de documentação existentes no repositório. Nenhum código Angular ou teste executado nesta fase.
- Commits: documentação inicial já registrada no histórico; este roteiro é um complemento.

### R01 — Ambiente e bootstrap Angular (M01) — concluído
- Conferir node -v, npm -v, git status e versão Angular CLI compatível. Inicializar Angular no repositório existente, sem criar Git aninhado nem sobrescrever docs. Escolher standalone, SCSS, TypeScript estrito, estrutura adequada a uma SPA; documentar opções e versões. Manter lockfile e .gitignore.
- Estudar: Node/npm/CLI, package.json e lockfile, angular.json, tsconfig, bootstrap, componente raiz, ciclo de build.
- Validar: instalar dependências e executar servidor local quando possível e build de produção; registrar comandos reais.
- Commit: `chore(setup): R01 initialize Angular application`.

### R02 — Tailwind e Lucide (M01) — concluído
- Configurar Tailwind de acordo com a versão instalada e integração compatível com Angular/SCSS. Instalar Lucide para Angular, importar somente ícones necessários; demonstrar uso mínimo verificável. Não adicionar outras libs sem motivo.
- Estudar: pipeline CSS/PostCSS conforme versão, classes utilitárias, escopo de estilos, tree shaking.
- Validar: build e renderização de uma classe utilitária e ícone quando possível.
- Commit: `chore(setup): R02 configure Tailwind and Lucide`.

### R03 — Design system (M02) — validação técnica aprovada, visual integrado pendente
- Definir tokens de cores, tipografia, espaçamentos, raios, superfícies, estilos base e foco. Estabelecer layout container e padrões de títulos/botões/cards somente quando reutilizados. Configurar redução de movimento.
- Estudar: variáveis CSS, SCSS, cascata, especificidade, contraste, unidades responsivas e composição com Tailwind.
- Validar: build, contraste e consistência visual dos elementos existentes.
- Commit: `feat(theme): R03 establish design system`.

### R04 — Modelos, conteúdo e estrutura da página (M02) — técnico aprovado conforme relato
- Definir interfaces TypeScript e dados JSON para perfil, habilidades, projetos, experiência, formação e contatos fictícios. Organizar componentes e página home; escolher mecanismo de importação local tipada; não adicionar serviços sem necessidade. Definir âncoras e seções sem criar conteúdo duplicado.
- Estudar: interfaces, arrays, tipos de união para status, imports, separação de responsabilidades, composition.
- Validar: build e tipagem; dados coerentes com PROJECT.md.
- Commit: `feat(content): R04 define typed portfolio content and page structure`.

### R05 — Navbar e navegação (M03) — técnico aprovado conforme relato
- Criar navegação semântica com âncoras internas, menu responsivo e estados de abertura/fechamento. Adotar foco e nomes acessíveis, rolagem suave com alternativa sem movimento; compensar altura do cabeçalho.
- Estudar: eventos e bindings Angular, signals ou estado local, templates, conditional rendering, acessibilidade de navegação.
- Validar: links internos, menu, teclado, viewport estreita; build.
- Commit: `feat(navigation): R05 implement responsive navigation`.

### R06 — Hero e foto profissional (M03) — técnico aprovado; foto pendente
- Criar apresentação Full Stack, título, resumo e CTA interno. Integrar foto original em public/images/profile/carlos.webp se disponível, ou placeholder neutro identificado. Preservar foto, cuidar de proporção e carregamento.
- Estudar: inputs quando úteis, CSS Grid/Flexbox, object-fit, imagens responsivas, prioridade de carregamento.
- Validar: layout desktop/mobile, texto e imagem sem corte indevido, CTA interno, build.
- Commit: `feat(hero): R06 build professional introduction`.

### R07 — Sobre mim (M04) — técnico aprovado conforme relato
- Criar seção com texto baseado no currículo, posicionamento Full Stack e especialização Java/Spring Boot, sem métricas não autorizadas ou repetição excessiva.
- Estudar: componentes standalone, interpolação, semântica e hierarquia de headings.
- Validar: conteúdo e responsividade; build.
- Commit: `feat(about): R07 add professional overview`.

### R08 — Habilidades interativas (M04) — técnico aprovado conforme relato
- Renderizar categorias e tecnologias a partir dos dados; manter categoria selecionada com estado local; prever teclado, toque e feedback de seleção. Incluir React como competência em aprimoramento; sem barras de porcentagem.
- Estudar: signals ou estado local justificado, computed quando necessário, @for/@if conforme versão, eventos, tracking de listas e acessibilidade de controles.
- Validar: todas as categorias, estado ativo, teclado/toque quando disponível; teste de seleção e build.
- Commit: `feat(skills): R08 implement interactive skill categories`.

### R09 — Vitrine de projetos (M05) — técnico aprovado conforme relato
- Criar componente de card reutilizável e seção com Portal do Colaborador, LagoaService, BidManager, status e descrições; ilustrações locais originais/licenciadas, identificadas como conceituais. Não adicionar links.
- Estudar: inputs tipados, composição de componentes, loops, reutilização e renderização de assets.
- Validar: três cards, imagens, status honestos e ausência de navegação externa; build.
- Commit: `feat(projects): R09 add illustrated project showcase`.

### R10 — Efeito de elevação dos projetos (M05) — técnico aprovado conforme relato
- Implementar bloco de texto que se eleva sobre a imagem ao hover, escala discreta, sombra e transição. Conteúdo sempre visível em toque/teclado; sem fake buttons; reduzir movimento quando solicitado.
- Estudar: posicionamento, overflow, stacking context, transform, transition, media queries hover/pointer e prefers-reduced-motion.
- Validar: hover, layout estável, toque, texto legível e redução de movimento; build.
- Commit: `feat(projects): R10 add accessible project hover effect`.

### R11 — Experiência e formação (M06) — técnico aprovado conforme relato
- Criar timeline de experiência, formação e apresentação de projetos profissionais separada dos pessoais, respeitando restrições de divulgação descritas em PROJECT.md.
- Estudar: renderização orientada a dados, composição, listas semânticas, datas e separação de domínios.
- Validar: conteúdo fiel à especificação, sem dados institucionais não autorizados; build.
- Commit: `feat(career): R11 add experience and education sections`.

### R12 — Contato e rodapé (M07) — técnico aprovado conforme relato
- Exibir placeholders claramente fictícios, sem links externos ativos, formulário falso ou download inexistente. Finalizar rodapé e navegação interna. Preparar textos para internacionalização; inglês somente se for viável dentro do escopo e completo, senão registrar pendência.
- Estudar: componentes de layout, estrutura de dados de contato, preparação i18n e semântica.
- Validar: ausência de dados reais e links externos; navegação interna; build.
- Commit: `feat(contact): R12 add placeholder contact and footer`.
- Se implementar tradução real, usar checkpoint separado R12A com commit `feat(i18n): R12A add complete English translation`; explicar estratégia e testar troca de idioma. Caso contrário, não criar commit fictício.

### R13 — Refinamento responsivo e visual (M08) — técnico aprovado conforme relato
- Revisar página completa em larguras representativas (360, 768, 1024, 1440 px quando possível), espaços, tipografia, navegação, contraste e transições. Resolver overflow, layouts quebrados e movimentos excessivos. Evitar reescrever seções sem justificativa.
- Estudar: breakpoints, clamp, Grid/Flexbox, performance de animações, media queries e layout shift.
- Validar: testes visuais reais quando houver navegador; registrar larguras efetivamente testadas e limitações.
- Commit: `style(ui): R13 refine responsive layout and interactions`.

### R14 — SEO e acessibilidade (M09) — técnico aprovado conforme relato
- Configurar title, meta description e idioma; garantir que versão de avaliação não seja publicada/indexada por decisão inadvertida; preparar revisão de indexação para publicação. Conferir landmarks, headings, alt, foco, contraste, navegação por teclado, redução de movimento.
- Estudar: SEO de SPA e limites da renderização cliente, HTML semântico, metadados, WCAG e acessibilidade prática.
- Validar: inspeção do HTML, teclado e ferramentas disponíveis; não alegar conformidade total sem auditoria.
- Commit: `fix(a11y): R14 improve accessibility and metadata`.

### R15 — Testes, build e documentação de execução (M09) — técnico aprovado conforme relato
- Consolidar testes relevantes (renderização de dados, skills, navegação e demais comportamentos conforme runner disponível). Executar instalação limpa quando possível, testes e build de produção. Verificar console, recursos locais, ausência de links externos ativos e contato fictício. Documentar comandos de instalação/execução, versões e limitações no README; registrar estado e evidências.
- Estudar: testes de componentes, assertions, execução headless quando disponível, build de produção, bundle e diagnóstico de falhas.
- Validar: critérios de aceite de PROJECT.md e resultados reais. Não avançar para deploy. Se não houver runner/browser, documentar o que não foi validado.
- Commit: `test(portfolio): R15 validate V1 and document local execution`.
- Se houver correções independentes substanciais, criar checkpoints adicionais identificados (R15A, R15B) com assuntos coerentes e registro; não misturar tudo no commit de testes.

### R16 — Avaliação do proprietário (após V1) — em preparação final
- Apresentar como executar, resumo das decisões, limitações, lista de checkpoints e alterações. Coletar feedback visual e registrar requisitos de refinamento antes de alterar. Para cada ajuste aprovado, criar nova etapa/commit com objetivo claro.
- Sem commit artificial se não houver alteração; commits de feedback somente quando houver mudança real em docs/código.

### R17 — Publicação (M10, futuro)
- Somente com autorização: revisar contatos, currículo, dados institucionais, hospedagem, domínio, custos, SEO e processo de deploy. Seguir estratégia aprovada em PROJECT.md (Cloudflare Workers Static Assets, Workers Builds, preview develop, produção main); revalidar termos/franquias e configurar testes antes do deploy. Definir subetapas e commits antes de começar. Não pertence à primeira entrega.

## Diário real de implementação (preencher durante o trabalho, não depois)

### R00 — Documentação inicial
- Estado: concluído quanto aos documentos iniciais; roteiro acrescentado nesta revisão.
- Data: 2026-12-11.
- O que foi feito: definição de requisitos, stack, identidade visual, regras do agente, roadmap e contexto; adição do roteiro pedagógico.
- Evidência: commits de documentação no histórico Git; nenhum build/teste Angular executado.
- Próximo: R01.

### R01 — Ambiente e bootstrap Angular — concluído
- Data: 2026-12-13 (horário local; logs do Angular já em 2026-12-14 UTC).
- Objetivo: criar uma base Angular reproduzível, sem substituir a documentação nem criar outro repositório Git. Checkpoint concluído com commit de implementação [116e176](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38), assunto `chore(setup): R01 initialize Angular application`. Push confirmado e 18 arquivos conferidos na lista do commit; revisão estática dos arquivos centrais realizada pelo mentor.
- Ambiente relatado: Ubuntu/Linux x64, IntelliJ, Node 24.18.1, npm 11.16.0, Git 2.53.0, Angular CLI 22.3.1 via npx, sem CLI global; package.json declara Angular ^22.3.0 e TypeScript ~6.0.2. Vitest 5.1.2 observado no teste.
- Sequência efetivamente realizada:
  1. `git clone https://github.com/chmoreira12/portfolio.git` falhou enquanto privado (senha HTTPS não suportada); proprietário tornou repo público e repetiu clone com sucesso. `ls -la` confirmou docs e .git; abriu pasta existente no IntelliJ em janela separada.
  2. `node -v`, `npm -v`, `ng version` (ausente no PATH), `git --version`. Não instalar ng-common. `git status` revelou .idea/; criou .gitignore com .idea/ e *.iml, verificou status. `git pull --ff-only origin main` sincronizou docs até 1519267.
  3. `npx --yes --package @angular/cli@22 ng version` confirmou CLI 22.3.1. npx executa pacote sem instalar CLI globalmente.
  4. Na raiz do repo, simulou `npx --yes --package @angular/cli@22.3.1 ng new portfolio --directory=. --standalone --style=scss --routing=false --ssr=false --strict --skip-git --skip-install --package-manager=npm --defaults --dry-run`. Conflito em README.md; não usou --force. Proprietário optou por compartilhar telemetria do Angular no prompt.
  5. Criou pasta irmã com `mkdir ../portfolio-bootstrap`, `cd ../portfolio-bootstrap`; repetiu comando anterior sem --dry-run. Gerou aplicação standalone, SCSS, sem roteamento configurado ou SSR, sem Git aninhado nem instalação automática.
  6. Na pasta temporária: `cp -r src public ../portfolio/`; `cp angular.json package.json tsconfig*.json .editorconfig .prettierrc ../portfolio/`; `printf '\\n# Angular\\n' >> ../portfolio/.gitignore`; `cat .gitignore >> ../portfolio/.gitignore`; `cd ../portfolio`; `ls -la`. Preservou README, AGENTS, docs e Git; não copiou .vscode. Pasta temporária não foi excluída.
  7. Inspecionou package.json; `npm install` adicionou 292 pacotes, auditou 293, relatou 0 vulnerabilidades. Aviso de dts-resolver transitivo descontinuado e avisos allow-scripts de @parcel/watcher, esbuild, lmdb e msgpackr-extract; não aprovou indiscriminadamente. Nenhum bloqueio observado nas validações seguintes.
  8. `npm start` compilou em 3,452 s e iniciou localhost:4200; proprietário confirmou página padrão Angular por captura de tela. Encerrou servidor e executou `npm test -- --watch=false`: 1 arquivo, 2 testes aprovados (criação do App e renderização do título), Vitest 5.1.2, duração 1,57 s.
  9. `npm run build` concluiu em 2,395 s; saída dist/portfolio; total inicial 124,64 kB bruto e 36,99 kB transferência estimada. Esses números são do starter, não da V1 final.
  10. `git status --short` mostrou AM .gitignore e demais arquivos de bootstrap não monitorados, sem dist, node_modules ou .idea. Orientado `git add .` após revisar listagem; `git commit -m "chore(setup): R01 initialize Angular application"` retornou 116e176, 18 arquivos, 8344 inserções.
  11. `ls -la ~/.ssh` mostrou par Ed25519 existente; `ssh -T git@github.com` confirmou autenticação na conta correta. Sem gerar/compartilhar chaves. `git remote set-url origin git@github.com:chmoreira12/portfolio.git`; `git remote -v` confirmou SSH para fetch/push; `git push origin main` orientado e envio verificado pelo mentor via commit remoto.
- Arquivos e conceitos para estudo:
  - package.json: metadados, scripts, dependencies/devDependencies, intervalos SemVer (^ e ~); private:true evita publicação npm, não define visibilidade GitHub. package-lock.json fixa resolução das dependências transitivas; npm ci usa lockfile para instalação reproduzível. node_modules é local e ignorado. Analogia conceitual com pom.xml/Maven.
  - src/main.ts: bootstrapApplication(App, appConfig) inicia o componente raiz e registra configuração; src/app/app.config.ts fornece listeners globais de erro do navegador.
  - src/app/app.ts: classe App com decorator @Component, selector app-root, templateUrl e styleUrl externos; signal('portfolio') representa estado reativo do título. Componentes standalone dispensam NgModule; app.html define a vista e app.scss estilos locais. src/index.html é documento hospedeiro; src/styles.scss é global.
  - angular.json: builder de aplicação, assets de public, SCSS, dev-server, testes e budgets de produção; configurações distintas de desenvolvimento e produção. tsconfig*.json: opções de compilação TypeScript/Angular, configurações de aplicação e testes. .editorconfig/.prettierrc: convenções de formatação.
  - src/app/app.spec.ts: TestBed configura/importa App, cria fixture e verifica instância e h1. Vitest é runner (analogia com JUnit); jsdom simula DOM, não substitui teste visual em navegador.
  - .gitignore combina regras IntelliJ e Angular; duplicação de .idea/ inofensiva. public/favicon.ico e template são assets padrão temporários.
- Revisão e limitações: inspeção remota de package.json, início do lockfile, angular.json, .gitignore, main.ts, app.ts, app.config.ts, app.spec.ts e tsconfig.json. Não foram executados testes pelo mentor; resultados são evidências locais relatadas. Nenhum bloqueio identificado. angular.json inclui identificador pseudônimo de analytics por opção do proprietário; avaliar desativação/remoção do identificador versionado antes de futuras alterações, sem mudar preferência sem acordo. Links e branding do starter ainda não representam a V1; serão substituídos na implementação. Não foi realizado deploy.
- Reprodução: em clone atualizado deste checkpoint, usar Node compatível (ambiente validado acima), `npm ci`, `npm start`, acessar localhost:4200; parar servidor e executar `npm test -- --watch=false` e `npm run build`. Esses são comandos de reprodução; npm ci não foi testado neste checkpoint.
- Próximo: sincronizar commits remotos de documentação (git status e git pull --ff-only origin main se limpo); R02 — Tailwind CSS e Lucide, um subpasso por vez. Não iniciar R03 antes de R02 validado e revisado.

### R02 — Tailwind e Lucide — concluído
- Data: 2026-12-14. Commit de implementação [68d71d4](https://github.com/chmoreira12/portfolio/commit/68d71d403816da8b4afbb2f9aef076d64f7e4b3c): `chore(setup): R02 configure Tailwind and Lucide`. Push confirmado na main; quatro arquivos alterados.
- Objetivo: integrar estilização utilitária e ícones SVG antes do design system, sem dependências de backend.
- Comandos e passos realizados:
  1. `git status` confirmou main limpa; `git pull --ff-only origin main` trouxe documentação R01 até f65084f.
  2. `npm install -D tailwindcss@4 @tailwindcss/postcss@4 postcss@8`: 12 pacotes adicionados, 311 auditados, 0 vulnerabilidades reportadas. Avisos allow-scripts já conhecidos de @parcel/watcher, esbuild, lmdb e msgpackr-extract; nenhuma aprovação indiscriminada.
  3. Criou .postcssrc.json na raiz, com plugin @tailwindcss/postcss. Em src/styles.scss, acrescentou `@use "tailwindcss";`. Integração manual escolhida para estudo.
  4. Em app.html, adicionou temporariamente div com bg-slate-900, p-8, text-center e h2 text-4xl font-bold text-emerald-400. `npm start` e captura do navegador confirmaram Tailwind.
  5. Encerrou servidor e executou `npm install @lucide/angular`: 1 pacote adicionado, 312 auditados, 0 vulnerabilidades reportadas; mesmos avisos de scripts.
  6. Importou temporariamente LucideCircleCheck de @lucide/angular no app.ts, incluindo-o em imports do componente standalone. No template utilizou svg com atributo lucideCircleCheck, bindings [size]="40" e [strokeWidth]="2", classe text-emerald-400; flex, items-center, justify-center e gap-4 para alinhar ícone e mensagem. `npm start` e captura confirmaram renderização conjunta.
  7. Removeu demonstração do app.ts e app.html; na primeira tentativa de limpeza restou div/svg temporário no HTML, identificado pelo mentor ao conferir texto enviado e removido pelo proprietário. Preservou starter e teste original.
  8. `npm test -- --watch=false`: Vitest 5.1.2, 1 arquivo, 2/2 testes aprovados, 1,75 s. `npm run build`: 1,911 s, JavaScript 124,64 kB (mesmo hash main-VT5LVPQC.js), CSS 4,96 kB, total 129,60 kB, transferência estimada 38,51 kB; saída dist/portfolio. Aumento bruto de 3,98% em relação ao R01, decorrente do CSS gerado. Medição pontual, não benchmark de desempenho. 
  9. `git status --short`: AM .postcssrc.json, M package-lock.json, M package.json e M src/styles.scss. Orientado git add . após revisão da lista; proprietário confirmou commit e push. Primeira consulta remota ainda apontava f65084f; nova consulta confirmou o SHA R02 acima e quatro arquivos esperados.
- Arquivos e conceitos: .postcssrc.json configura transformação CSS; styles.scss importa Tailwind globalmente; classes utilitárias compõem layout e estilos, enquanto SCSS atende estilos específicos. package.json declara Tailwind e plugin ^4.3.5 e PostCSS ^8.5.35 como devDependencies; @lucide/angular ^1.91.0 em dependencies. Lockfile versionado, resolução reproduzível. Importação seletiva dos ícones permite tree shaking; igualdade do JS após remoção do ícone é consistente com ausência de código extra no bundle, não prova isolada de tree shaking. Não há tailwind.config obrigatório para este teste Tailwind 4.
- Revisão remota: SHA, lista de arquivos, package.json, .postcssrc.json, styles.scss e início do lockfile conferidos. Testes e build foram executados pelo proprietário, não pelo mentor; testes unitários originais não cobrem diretamente as bibliotecas, validadas visualmente por capturas. Sem deploy.
- Reprodução: npm ci (recomendado, não executado neste checkpoint), npm start, repetir bloco demonstrativo acima se necessário e remover; npm test -- --watch=false e npm run build.
- Próximo: sincronizar docs remotos e iniciar R03 — Design system. M01 concluído.

### R03A / R03 — Design system — implementação remota, validação pendente
- Data: 2026-12-14. Proprietário sincronizou docs (a4a13f6) e criou src/styles/_tokens.scss, _base.scss e imports em src/styles.scss; commit [2bdc2f6](https://github.com/chmoreira12/portfolio/commit/2bdc2f6e548b73d9d6526e3787aa2b95a36563f0) confirmado. Não substituiu app.html nessa fase.
- Alteração de método: proprietário autorizou ChatGPT a implementar diretamente no GitHub; validação local continua com proprietário. Regras registradas em 99a5e1d. 
- Implementação R03: [a3379bf](https://github.com/chmoreira12/portfolio/commit/a3379bfa413bf0735d65082bace2111a6620e849), `feat(theme): R03 establish design system`. Preservados os tokens de cor, fonte, espaçamento, raio e container do proprietário; adicionados duração/easing de transição. _base.scss aplica cores/tipografia, seleção, foco visível, rolagem suave e alternativa prefers-reduced-motion. _layout.scss define site-container (largura responsiva), site-section, eyebrow, section-title, muted-text, surface-panel e site-button. styles.scss agrega partials. app.html substitui o starter por composição inicial com título, painel e âncora para visão geral; app.scss define grid responsivo e escala tipográfica fluida; app.ts remove signal não utilizado. app.spec.ts atualiza teste de título e adiciona verificação de âncora e destino. Sem novas dependências.
- Conceitos: CSS custom properties compartilhadas; partials Sass e @use; escalas rem/clamp, Grid, responsividade, contraste e foco; classes de componentes reutilizáveis. Inter ainda não fornecida localmente, fallback system-ui. Bordas decorativas não substituem indicadores de foco. Tela inicial é validação do tema, não o hero final.
- Validação pendente: revisão estática e commit remoto; não executados testes/build pelo ChatGPT. Proprietário deve sincronizar clone, executar npm test -- --watch=false (3 testes esperados), npm run build e npm start, confirmar aparência desktop/mobile e foco/âncora quando possível. Registrar resultados antes de marcar R03 concluído. Próximo após validação: R04.

### R04–R08 — conteúdo, navegação e apresentação — implementados, validação local pendente
- Data: 2026-12-14. R03: proprietário relatou 3/3 testes aprovados, Vitest 5.1.2 (1,64 s); build 104,05 kB bruto, 31,25 kB transferência estimada, 1,653 s; npm start em 1,348 s, localhost:4200. Redução de aproximadamente 19,71% no bundle bruto frente a R02. Sem captura isolada; usuário autorizou prosseguir e validar visualmente o ciclo integrado.
- R04 R04 [d9aa3f2](https://github.com/chmoreira12/portfolio/commit/d9aa3f2e7afa6e38e5e3c7a54e8f1a9849409158) (Modelos e conteúdo JSON): interfaces Profile, SkillCategory, PersonalProject, Experience, Education, Portfolio em models/portfolio.ts. JSON local e adaptador data/portfolio.ts (validação da união de status), resolveJsonModule no tsconfig. Home como composição; App reduzido ao shell. Dados profissionais conforme PROJECT.md, experiência genérica até autorização de divulgação; projetos com status reais, contato fictício. Sem serviço HTTP.
- R05 R05 [9f780f2](https://github.com/chmoreira12/portfolio/commit/9f780f25c5fa31e4366d415018270fe47e58d528) (Navbar responsiva): Navbar standalone, signal menuOpen, controles de botão e âncoras, fechamento ao clicar e Escape, sticky header, skip link e compensação da altura no scroll. LucideMenu/LucideX importados seletivamente. Somente links para seções existentes.
- R06 R06 [e596e13](https://github.com/chmoreira12/portfolio/commit/e596e130827e8fdb63af9b867d65d52038386459) (Hero): Hero com input.required<Profile>, apresentação editorial, CTA interno, stack em chips, localização com LucideMapPin, LucideArrowDown. Imagem SVG neutra original como placeholder, sem fingir retrato. Foto real deve ser fornecida em public/images/profile/carlos.webp e caminho no JSON alterado; aspect-ratio e object-fit responsivos.
- R07 R07 [1fc1988](https://github.com/chmoreira12/portfolio/commit/1fc1988581456bcd8e1b636c1443b2338bd56d81) (Sobre): About com input tipado e princípios editoriais a partir do JSON, layout de duas colunas e empilhamento no mobile. Assunto real do commit: feat(about): R07 implement professional profile section (variação textual do planejado).
- R08 R08 [6170dd5](https://github.com/chmoreira12/portfolio/commit/6170dd5effc994e2ea710e8571bd94880ee4dc83) (Habilidades): Skills com input tipado, signal de seleção, computed para categoria corrente, botões aria-pressed e painel aria-live; seis categorias, React explicitamente em aprimoramento. Navegação aponta para #habilidades. App.spec.ts tem 5 casos: criação, nome do JSON, destinos de âncoras, menu, seleção Frontend/React. Metadados PT-BR/noindex e favicon local antecipados como preparação de R14; revisão SEO ainda pendente.
- Decisões: sem novas dependências, sem backend, sem imagens externas, sem métricas institucionais não autorizadas. Utilização de tokens e SCSS, estrutura responsiva, componentes e dados separados. Agrupamento do ciclo para acelerar entrega autorizado pelo proprietário; commits individuais preservados.
- Validação: revisão estática e commits remotos via integração GitHub; testes/build das novas etapas ainda não executados. Proprietário deve sincronizar e executar npm test -- --watch=false, npm run build, npm start. Conferir título, navegação, menu mobile, seleção de habilidades, largura 360/768/1440 quando possível. Foto e fonte Inter local ainda pendentes. Não alegar conformidade total de acessibilidade. Sem deploy.
- Próximo após validação: R09–R12.

### R09–R12 — vitrine, experiência, formação e contato — implementação remota, validação pendente
- Data: 2026-12-14. Proprietário reagiu positivamente ao ciclo R04–R08 e autorizou prosseguir. Não foram fornecidos logs/captura novos; não registrar testes como aprovados.
- R09 [d4163c9](https://github.com/chmoreira12/portfolio/commit/d4163c920875b07a40c373b9534e90fd0e50153b) (Vitrine): Projects standalone com input tipado, dados de imagem/alt no JSON e modelo. Três SVGs originais em public/images/projects (portal, lagoa e bid), conceituais e explicitamente identificados; sem capturas reais simuladas como entregas. Cards sem links, status Em desenvolvimento/Planejado, tags, imagem lazy e grid adaptável.
- R10 [5d8ad6a](https://github.com/chmoreira12/portfolio/commit/5d8ad6a0afca69b4e052386bf72d2addfa1ac609) (Animações): project-content com sobreposição inicial e translateY(-12px) no hover, imagem scale(1.035), sombra/borda discretas, somente em hover com ponteiro fino e sem preferência de movimento reduzido. Conteúdo integral em touch/teclado sem controles falsos. Correção de escape XML em lagoa.svg. Teste verifica 3 cards, status, imagens/alt, ausência de links/botões.
- R11 [57b7d38](https://github.com/chmoreira12/portfolio/commit/57b7d38b752123d404e9c720cf5cce609df7a4ab) (Experiência e formação): Experience standalone recebe experiência, formação e áreas profissionais tipadas; timeline e duas colunas adaptáveis. Nome da organização conforme currículo documentado; sem nome de sistemas internos, imagens ou métricas institucionais. Formação conforme PROJECT.md. Confirmar datas/dados antes da publicação.
- R12 [4916652](https://github.com/chmoreira12/portfolio/commit/4916652979c62ca2cf419b5bdeb916de54c6267b) (Contato e rodapé): Contact e Footer standalone; e-mail demonstrativo contato@example.com sem mailto, formulário ou links externos. Rodapé com âncora de retorno. Navbar com seis destinos reais e breakpoint 960px para acomodar os links. App.spec.ts ampliado para 8 casos (incluindo experiência/formação e contato sem falsas ações).
- Decisões: sem dependências novas, SVGs locais em vez de imagens externas, dados centralizados em JSON, SCSS/tokens para interação. EN adiado como opcional. Foto permanece placeholder. Sem publicação.
- Validação: commits remotos confirmados, revisão estática; ainda não executados os testes/build deste ciclo. Sincronizar main limpa, npm test -- --watch=false (8 casos esperados), npm run build, npm start e verificar viewport desktop/mobile, hover, navegação e dados. Próximo R13–R15 após validação.
 
### R13–R15 — refinamento e qualidade — implementação remota, validação final pendente
- Data: 2026-12-14. Feedback positivo do proprietário R09–R12 e autorização de continuidade; não foram recebidos logs técnicos posteriores a R03.
- R13 [0272d37](https://github.com/chmoreira12/portfolio/commit/0272d3775d700bf34fc18555e1805278a1f64d78): ajustes de largura do container, espaçamento e tipografia fluida, hero em telas pequenas, dimensões dos controles mobile, menu com rolagem quando necessário, quebra de texto em cards e formação. Efeito de hover preservado, com preenchimento visual inferior. Sem alterar conteúdo aprovado.
- R14 [47b4464](https://github.com/chmoreira12/portfolio/commit/47b4464d0aa8d447f5744d22276e67377fecdf84): Navbar usa viewChild para devolver foco ao botão no Escape; links do menu aberto fecham e focam a seção de destino, tabindex=-1 nas seções; metadados theme-color, noscript e noindex mantido até publicação autorizada. Sem afirmar conformidade WCAG integral.
- R15 [1d969ab](https://github.com/chmoreira12/portfolio/commit/1d969ab9ccc6eae94e23906bb0c7134307b4d999): 12 casos de App.spec.ts (8 anteriores + landmarks/heading, IDs/links/imagens, Escape, seleção de todas as categorias). scripts/check-assets.mjs confere caminhos relativos dentro de public e existência de arquivos não vazios. npm run validate encadeia verificação de assets, testes e build. Sem novas dependências ou mudança no lockfile. Assunto efetivo: test(portfolio): R15 expand V1 checks and validation command.
- Revisão estática remota: 5 SVGs referenciados existem, sem ampersands XML não escapados; contraste calculado das cores texto principal, secundário e acento sobre fundo/superfície (respectivamente 16,20/14,70; 7,98/7,24; 8,31/7,54). Não é teste de renderização nem auditoria completa. Ambiente do agente sem acesso de rede ao GitHub via terminal; não executou Angular/npm ou navegador. Foto original localizada nos anexos, mantida fora do repo até upload binário pelo proprietário. Nenhuma publicação.
- Validação local: git pull --ff-only origin main com árvore limpa, npm run validate, npm start. Verificar os 12 testes, 5 assets, build, console, teclado, navegação, habilidades, hover e mobile. Próximo R16 após evidência técnica e feedback. R17 requer autorização.
 
### R16 — avaliação e preparação de publicação
- Data: 2026-12-14. Após comando integrado npm run validate (5 assets, 12 testes previstos, build), proprietário confirmou que tudo passou e pediu prosseguimento. Aceite técnico conforme relato; sem transcrição detalhada do terminal, números de bundle ou auditoria visual independente. Feedback anterior positivo.
- Preparado docs/DEPLOY.md com plano verificável de release Cloudflare Workers Static Assets, sem configuração ativa nem provisionamento. Referências oficiais consultadas nesta data. Foto original WebP disponível localmente no contexto da conversa; cópia byte a byte preparada para proprietário enviar ao repo. Não foi feito upload do binário pelo agente.
- Pendências: foto e revisão de conteúdo público; confirmar diretório de build, aceite final e autorização de deploy. Sem alteração de código nesta revisão, sem commit artificial de implementação, sem publicação. Noindex preservado.
- Próximo: proprietário adiciona retrato no caminho documentado, ChatGPT atualiza JSON e orienta nova validação. R17 somente após autorização explícita.

### R16 — integração da fotografia profissional
- Proprietário enviou public/images/profile/carlos.webp em [f3213f2](https://github.com/chmoreira12/portfolio/commit/f3213f2355dd57f270aad02481716aab39a2b70a); ChatGPT integrou imagem via JSON e dimensões HTML em [43bf73e](https://github.com/chmoreira12/portfolio/commit/43bf73e36d21069544cd6602de0c7cfc7c435a10). Blob remoto de 90678 bytes coincide com git hash-object do original local (5af6595652dec393ddbe4b9cabe62492bc4856ee). Nenhuma transformação da foto. Placeholder permanece como recurso não utilizado.
- Validação estática remota e verificação de integridade concluídas. Novo npm run validate e visual do hero ainda pendentes. Revisar dados e contatos públicos antes de autorizar deploy.

### R16A–C — refinamento de identidade e microinterações
- Data: 2026-12-14. Proprietário solicitou CH. MOREIRA no topo, favicon CH, nome reduzido, foto maior com degradê e elevação/iluminação individuais em sobre, habilidades e formação; delegou escolhas de acabamento.
- R16A [e39f4ab](https://github.com/chmoreira12/portfolio/commit/e39f4abe4cfbb54992d465a4ba64b8f69bb64326); R16B [d380a25](https://github.com/chmoreira12/portfolio/commit/d380a25f7819c02edba2eb78e7a5f6a0f4c11b72); R16C [af24f91](https://github.com/chmoreira12/portfolio/commit/af24f9105eab414f65c142830d1d298931f2d28a) e correção [8e56bf8](https://github.com/chmoreira12/portfolio/commit/8e56bf8d1c8eaa2e228923eec986cd9878d72eca). R16A: Profile.brand, nome de exibição Carlos Henrique Moreira, shortName Carlos Henrique, marca CH. MOREIRA; favicon vetorial de traços sem dependência de fonte, cor de acento #77B8DC, metadados/rodapé coerentes. E-mail demonstrativo mantido por não haver domínio confirmado. R16B: grade hero 1:1,05, retrato até 36rem, overlay em gradientes CSS somente nas bordas/base, object-fit cover desktop 4:5, proporção original 3:4 em mobile até 800px, sem manipulação binária. R16C: tokens de hover e glow, classe compartilhada lift-surface, translateY individual de 6/3/5 px (sobre/skills/formação), hover limitado a mouse/ponteiro fino e movimento condicionado a prefers-reduced-motion. Corrigida especificidade contra estilos encapsulados do Angular. Não adicionar tabindex, botão ou cursor pointer a elementos decorativos. 
- Testes: acrescentados 2 casos de identidade visual e classes de interação sem falsa ação (14 no total). Sem dependências novas, sem alterações na lógica das categorias. Revisão estática remota e reprodução estática local do hero em Chromium (HTML/CSS equivalente, não build Angular): 360/390/768/1024/1440 px, nenhum overflow horizontal, imagem carregada em todos; inspeção visual das capturas 360, 390 e 1440. Foto preservada. Testes/build Angular não executados pelo agente. Aguardar npm run validate e revisão visual integrada do proprietário. Sem deploy.

### R16D — ajuste fino do retrato
- R16D [22b571c](https://github.com/chmoreira12/portfolio/commit/22b571cd2d53385851f4f56834193db221578c4c): a pedido do proprietário, retrato ligeiramente ampliado no desktop (grade 1:1,15; máximo 38rem/608px, antes 36rem), degradê somente na base; proporção, enquadramento e regras mobile preservados. Sem alteração do arquivo original. Revisão estática; validação local pendente.
- Validar com npm run validate e npm start; conferir desktop/mobile. Sem deploy.

### R16E — perfil profissional e vitrine de habilidades
- R16E [9cd0495](https://github.com/chmoreira12/portfolio/commit/9cd0495c0ac2efa881cc7de19d8c334cdf599a94): a pedido do proprietário, sobre mim e habilidades unificados logo após o hero; texto fornecido pelo proprietário reproduzido integralmente no JSON, foco backend Java/Spring Boot, REST, microsserviços, Kafka, Docker e Kubernetes. Hero permanece Full Stack conforme decisão anterior; nenhuma alteração de experiência. Navbar tem cinco destinos, âncora #habilidades preservada dentro de #sobre; seções seguintes renumeradas. Removido componente About e princípios antigos (histórico preservado). 34 habilidades em seis categorias; 31 SVGs distintos, 22 do Devicon na revisão 32fe1d3b3f36ad11f90ab94f7db59738139c2bf6, 9 símbolos próprios; fonte, licença MIT e aviso de marcas em public/images/skills. Spring compartilha marca, Linux versão plain; GitHub/Kafka/Linux adaptados via filtro CSS; ícones decorativos com alt vazio e nomes visíveis. Cards compactos, grade 4/3/2 colunas, menu lateral vira grade acima no mobile, lift e glow individuais, ampliação discreta do ícone respeita redução de movimento. Sem novas dependências ou recursos externos em runtime.
- Revisão estática: 37 caminhos referenciados existem no GitHub, nenhum vazio. 16 casos de teste (2 novos e adaptações para semântica e ícones decorativos). Primeira tentativa esbarrou no limite de chamadas; árvore montada em lotes, um commit atômico. Sem teste/build Angular ou validação visual executados pelo agente.
- Validar com npm run validate (37 recursos, 16 testes previstos) e npm start; conferir todos os grupos, mobile e hover. Sem deploy.

### Modelo de entrada (copiar para cada etapa Rxx, em ordem)
- Etapa e data; estado (concluída/parcial/bloqueada).
- Objetivo e dependências: o que será resolvido e por quê.
- Conceitos para estudo: explicação prática ligada ao código, não só lista de nomes.
- Comandos efetivamente executados, na ordem (incluindo opções, diretório e versões relevantes).
- Arquivos e símbolos modificados: caminho, responsabilidade e justificativa; descrever fluxo de dados/eventos quando aplicável.
- Decisões e alternativas: motivo da escolha, trade-offs, erros encontrados e correções.
- Validação: comandos, saída resumida, cenários testados, resultado e limitações.
- Como reproduzir: passos mínimos, comportamento esperado e como inspecionar.
- Commit: assunto exato Rxx; SHA real do commit de código, conferido no GitHub; registrar separadamente o commit de documentação quando pertinente. Se não foi possível commitar, registrar o motivo.
- Próximo passo.

## Como estudar pelo histórico Git

No clone atualizado, use:
- `git log --reverse --oneline` — ver a evolução cronológica.
- `git log --all --oneline --grep=R08` — localizar um checkpoint pelo ID (trocar o ID conforme etapa).
- `git show <sha>` — ler o diff e o registro de uma etapa.
- `git diff <sha-anterior> <sha-atual>` — comparar dois estados.
- `git show <sha>:docs/ROTEIRO.md` — consultar o roteiro na revisão correspondente.
- `git worktree add --detach ../portfolio-estudo <sha>` — abrir uma revisão em outra pasta sem alterar o trabalho atual; nela, instalar dependências conforme lockfile e README daquela revisão, se houver.
- `git worktree remove ../portfolio-estudo` — remover a pasta de estudo quando limpa e não mais necessária.
Nunca usar reset destrutivo para estudar. Não fazer squash/force-push do histórico pedagógico. A V1 será construída em sessões incrementais com o proprietário; preservar os checkpoints reais e os commits de documentação associados.

### R17A — contatos profissionais (implementação parcial)
- Commit `a38d1f2`: contatos autorizados no JSON; mailto e links HTTPS para LinkedIn e GitHub; perfis abrem em nova aba com noopener/noreferrer. Cards responsivos; título “Vamos conversar.”. Retirado contato demonstrativo. Nenhum telefone acrescentado à seção.
- Currículo: proprietário enviou CH FULLSTACK (1).pdf e autorizou avançar. Arquivo binário não transferido pela integração nesta sessão. Botão de download preparado e oculto enquanto contact.resume não estiver configurado. Próximo passo: adicionar PDF original em public/curriculo.pdf; após verificar o arquivo, definir contact.resume como curriculo.pdf. Não publicar PDF diferente, nem inventar URL.
- Ajustados testes de contatos, destinos permitidos e imagens decorativas. 37 recursos atuais encontrados na árvore Git; 16 testes previstos, execução Angular pendente. Com PDF configurado, 38 recursos previstos.
- R16 aprovado visualmente pelo proprietário. Ajustes finais: `3529ded` hero com Microsserviços, `85bb8da` resumo Full Stack com largura total e justificação, `8409180` experiência “Mais de 5 anos de experiência.”, `1795d0a` “Projetos em destaque”.
- Sem deploy, alterações de SEO ou configuração de infraestrutura. Próximo: concluir currículo, validar versão final e preparar R17B; Cloudflare somente com autorização.

### R17A — contatos e currículo concluídos no código
- PDF original enviado pelo proprietário no commit `cc798c5`, integrado por `3ce7f2b`: renomeado de public/CH FULLSTACK (1).pdf para public/curriculo.pdf, mesmo blob ac3fcdfdd406ccc910a10ecac08b91575fbd18db (67.166 bytes), sem edição do conteúdo. contact.resume configurado; botão Baixar currículo (PDF) habilitado.
- Verificação estática: 38 recursos locais referenciados existentes e não vazios na árvore Git. Aguardam npm run validate (16 testes previstos), teste de download no navegador e aceite técnico. R17B: SEO e qualidade final. Sem deploy.

### R17A — refinamento de contato e segurança
- Commit `ff19cfb`: botão WhatsApp fixo, canto inferior direito, responsivo, mensagem pré-preenchida, número do currículo autorizado pelo proprietário, link wa.me gerado a partir do JSON e encodeURIComponent. Ícone SVG próprio, verde com contraste escuro, tooltip no hover/foco, movimento reduzido respeitado, sem scripts de terceiros. Número público no link; mensagem só enviada pelo visitante se ele confirmar no WhatsApp.
- Categoria Segurança após Arquitetura; Spring Security e JWT movidos de Backend, Autenticação e Controle de acesso acrescentados com base no currículo. Dois pictogramas SVG próprios. 36 habilidades, 7 categorias; 33 ícones distintos.
- Dois testes novos e lista de destinos permitidos atualizada. 40 recursos locais presentes e não vazios na árvore Git; 18 testes previstos. Execução Angular e conferência visual/WhatsApp no navegador pendentes. Sem deploy. Próxima etapa: R17B SEO e qualidade final.

### R17B — SEO e validação de saída estática (implementado; aceite pendente)
- Commit `8617f64`: title com nome/Full Stack Java e Angular; descrição de 146 caracteres; autor, Open Graph (tipo, locale, site_name, title, description), Twitter Card textual e JSON-LD ProfilePage/Person com dados já aprovados. Noscript com apresentação, e-mail e download do currículo. Metadados no HTML inicial, não dependem da execução do Angular.
- noindex, nofollow mantido no HTML da avaliação; não é controle de acesso, não protege o PDF nem arquivos do repositório público. Não bloquear crawl por robots.txt para que buscadores possam ler noindex. Em produção, definir origem HTTPS real, canonical, og:url, imagem de compartilhamento raster com URL absoluta, sitemap e política robots; manter previews não indexáveis, preferencialmente protegidos quando necessário. Considerar X-Robots-Tag: noindex específico para PDF público; decidir antes do deploy. Nenhuma URL de domínio inventada; não prometer ranking ou rich result.
- scripts/check-build.mjs usa jsdom já presente: confere dist/portfolio/browser/index.html, metadados e consistência do perfil, gate noindex, existência de 40 assets no build, assinatura PDF e bundles JS/CSS locais. npm run validate executa assets, 18 testes previstos, build e check:build. Sem dependências novas, sem alteração visual. Revisão remota estática: 40 assets da origem presentes e JSON-LD consistente. Testes/build reais pendentes.
- Próximo: proprietário sincroniza e executa npm run validate, confere visual, contatos, WhatsApp e download. R17C infraestrutura apenas após autorização específica; R17D release e validação HTTPS/indexação. Imagem/URL social e SEO de publicação dependem da origem definitiva. Sem deploy.

### R17B — validação integrada aprovada em 2026-12-14
- Evidência: proprietário forneceu a saída de npm run validate, com 1 arquivo de testes aprovado, 18/18 testes aprovados (21,87 s), build concluído em 6,484 s e check:build OK (metadados, dados estruturados, noindex de avaliação, PDF, 40 recursos locais e 3 bundles referenciados).
- Build em dist/portfolio; saída estática dist/portfolio/browser confirmada pelo check:build. Bundle inicial main-TACDQ4TR.js 200,49 kB (transferência estimada 51,39 kB), styles-2G5GLOUW.css 8,57 kB (2,41 kB estimados); total 209,06 kB bruto, 53,80 kB transferência estimada. Abaixo do orçamento inicial de alerta de 500 kB; não corresponde ao peso de todos os assets nem a uma medição Lighthouse.
- R17B aprovado tecnicamente pelo log do proprietário. Próximo R17C: preparar infraestrutura Cloudflare Workers Static Assets e Workers Builds; confirmar autorização antes de provisionamento/conexão/deploy. Domínio, imagem social, canonical e indexação final pendentes. Nenhum deploy realizado.

## R17C/R17D — V1 publicada em 2026-12-14 (horário de Brasília)

- Produção: https://chmoreira.dev/; Worker `portfolio`, Cloudflare Workers Static Assets, integração Workers Builds com chmoreira12/portfolio. Domínio .dev comprado pelo proprietário na Cloudflare e associado ao domínio raiz, sem subdomínio; acesso HTTPS confirmado pelo proprietário. Custo da compra/renovação não informado.
- R17C: configuração inicial Wrangler e Node em `455a448e24f526eb9e429420ff55d31a676a3ce9`. Primeiro deploy em workers.dev confirmado pelos logs do proprietário: versão `4cc0038b-fed3-4452-a033-d3e5fa41554f`, build `e0e56a89-a2fc-4f58-b206-7b67b6a6642a`. Endereço alternativo https://portfolio.chmoreira12.workers.dev/. Wrangler fixado em 4.173.1 pelo PR [#1](https://github.com/chmoreira12/portfolio/pull/1), head `9377d1bb90e6ee12f27f2927c1fbcea9ac7ea3c7`, merge `6a8383902f27c1db56122c45961fd53112f817fd`; preview aprovado. O primeiro merge disparou o pipeline de produção automaticamente, conforme captura do painel.
- R17D: PR [#2](https://github.com/chmoreira12/portfolio/pull/2), head `2b279c9622ddcd4459b6bcbd5f33ef9d3402bf88`, incluiu custom_domain no Wrangler e política de SEO por branch. Preview Workers Builds concluído com sucesso (build `733f62e9-6e6a-4754-8992-949e39a1f6c6`); proprietário autorizou merge após CI e ChatGPT executou. Merge `ebda9cc4aeb12aab6fe236d87c131eca1ca7ca34`; check Workers Builds de produção concluído com sucesso, build `4aa7fded-2e5a-4b9e-a05f-1282cd51fcfc`, versão `1faeef56-2327-4aea-9920-e61bf0131be2`. Evidência GitHub consultada diretamente. Sem dependências novas ou alterações visuais no PR #2.
- Google Search Console: propriedade de domínio verificada via DNS/Cloudflare em 14/12; sitemap reconhecido na inspeção da URL. Teste em tempo real às 21:51 BRT mostrou URL disponível para o Google e um item válido de Página de perfil. Solicitação de indexação aceita às 21:52 BRT, fila prioritária. Evidência: capturas fornecidas pelo proprietário. Indexação efetiva e posicionamento não confirmados; não reenviar repetidamente. Preservar registro DNS de verificação.
- Limites da validação: não houve inspeção HTTP independente dos headers do PDF/hosts alternativos/previews, teste de rollback ou medição Lighthouse. A política no código e o build aprovado não substituem verificação HTTP. Os previews são públicos se não houver controle de acesso; noindex não torna conteúdo privado. Filtros de build documental configurados conforme painel, mas resultado do primeiro commit exclusivamente documental ainda precisa ser observado. Custo real/termos para negócio futuro não validados.
- V1 publicada e configuração de indexação concluída; manutenção incremental. Próximo projeto pessoal pretendido: Portal do Colaborador, depois LagoaService. Atualizar cards quando existirem releases reais; não inventar demos, links, métricas ou resultados.


### R18 — redesign baseado no portfólio Bruno Ribeiro (2026-12-15)
- Pedido explícito: substituir toda a direção visual pela do Bruno, mantendo a foto original do Carlos; Sobre/habilidades no lugar de Atuação, categorias acima das tecnologias com logos dinâmicas; Projetos dentro do painel escuro equivalente a Sobre; demais seções adaptadas.
- Implementação [b5736f6](https://github.com/chmoreira12/portfolio/commit/b5736f6b7b9ff3a20fe7b2e8f65f6fc3e5771885), baseada no CSS de chmoreira12/dr-bruno-ribeiro em 6f6fb13df0e0dbada4a310bd2e45383c8a7d2f96 (somente leitura). Grafite/aço/cinza mineral, hero de largura total com máscara lateral e inferior e foto acima do texto no mobile, navbar e footer no padrão Bruno.
- Seletores de habilidades em grade acima das logos e painel dinâmico, glow radial por posição do ponteiro e elevação individual; estados selecionado/foco e reduced motion. Projetos pessoais no painel escuro com ilustrações conceituais, status e tags existentes; experiência e formação em cards claros, contato em painel escuro. Mantidos JSON, foto, assets, links, currículo, WhatsApp flutuante, componentes Angular, lockfile, SEO e infraestrutura de release.
- 20 testes Angular previstos (18 existentes + 2 sobre hero/painel/ordem e iluminação), além dos checks e testes de release existentes. Nenhum teste/build ou revisão visual independente executado nesta sessão. Próximo: homologação develop, conferir Workers Builds/preview e validar desktop/mobile (360, 390, 768, 1024, 1440 px); obter aceite explícito antes de merge para main. Produção permanece intacta.

### R18B — carrossel de tecnologias (15/12/2026)
- Conforme esboço do proprietário: 01 Atuação, Perfil profissional, descrição original em largura ampla, botões compactos de categorias e uma única faixa horizontal de cards, sem painel de fundo adicional ou subtítulos redundantes visíveis.
- Cards preservam os estilos e a iluminação radial do Bruno. Seis cards visíveis no desktop, quatro/três em larguras intermediárias e dois no mobile; setas laterais com estados de limite, scroll nativo por toque, snap e retorno ao início ao selecionar categoria. Logos, nomes, notas e dados existentes preservados; descrição de categoria disponível a tecnologias assistivas. Respeita redução de movimento.
- Código: f49962bad2b376b757ccaf2788aa330d60ff01cc. Adicionado teste de navegação, limites e reset de categoria; 21 testes Angular previstos. Execução e revisão visual pendentes. Atualização em develop / PR #4, sem merge para main ou publicação em produção.

### R18C — retorno ao padrão de cards (15/12/2026)
- Proprietário não aprovou o carrossel R18B e pediu voltar ao padrão visual mais próximo do Bruno. Restaurados os quatro arquivos de implementação/testes exatamente à revisão anterior ao carrossel (R18, fbea8ea1606a215c0fcf03ee81449dc131e29ba4). Grade responsiva, seleção de categorias, logos, iluminação e elevação preservadas; removidos setas, scroll horizontal e teste específico do carrossel. Demais seções e dados intactos.
- Código: e3d4cde8c1d83705c8f92b57b881f94a3040b17d. 20 testes Angular previstos; execução e aceite visual pendentes. Homologação develop/PR #4, sem merge para main. R18B permanece somente como histórico.

### R18D — altura e enquadramento do hero (15/12/2026)
- Pedido do proprietário: subir a foto e diminuir a altura da apresentação. Retrato original inspecionado e preservado. Ajuste exclusivamente CSS: object-position vertical de 0% para 34%, faixa de altura mínima desktop de 520–680px para 460–560px, espaçamento vertical e tipografia moderadamente reduzidos. Foto mobile de 300–470px para 270–400px, tablet de 480px para 400px. Degradês e conteúdo mantidos; altura real permanece flexível conforme conteúdo.
- Código: 0b5a5df9ace8b1d373506876abe5d087059c3c1f. Validação visual e testes pendentes; develop/PR #4, sem publicação em main.

### R18E — destaque de microsserviços e texto justificado (15/12/2026)
- A pedido do proprietário, apenas Microsserviços recebeu destaque na lista de tecnologias do hero (fundo azul acinzentado, texto escuro em negrito e brilho discreto); demais etiquetas intactas. Parágrafo de Sobre mim justificado, última linha alinhada à esquerda e hifenização automática.
- Código: 9d54ed966964402ff42e70c6008000ddea6208d6. Adicionado teste para verificar destaque exclusivo de Microsserviços; 21 testes Angular previstos. Validação local/visual pendente. Alterações em develop/PR #4, sem merge para main.

### R18F — largura integral do texto Sobre mim (15/12/2026)
- Proprietário esclareceu que o parágrafo deveria ocupar toda a largura útil da seção. Removidos os limites de 790px no cabeçalho e 680px no parágrafo exclusivamente em Sobre mim; mantidos texto justificado, margens responsivas do container e demais seções.
- Código: 41233fecfa3b57f0309abf109aaf20d2b3a0810e. Validação visual/local pendente; develop/PR #4, sem merge para main.

### R18G — correção da marca no cabeçalho (15/12/2026)
- Proprietário relatou logo superior esquerda desconfigurada. Identificada aplicação do grid do monograma Bruno sobre a marca CH. com ponto em elemento separado. Restaurado wordmark original CH. MOREIRA em uma linha, ponto azul, proporções e alinhamento originais, com regras locais no componente Navbar; navegação, menu mobile, favicon e demais seções preservados.
- Código: f9958ba2f79787c3916e6355cea67634e080b186. Revisão estática; testes/build e inspeção visual pendentes. Homologação develop/PR #4, sem merge para main.

### R18H — retrato maior e mais próximo do nome (15/12/2026)
- Após inspeção do print enviado pelo proprietário, ampliada a largura máxima do retrato no hero desktop de 840px para 1080px e de 65% para 74% da viewport. Com object-fit cover, a pessoa ganha escala e a imagem avança em direção ao texto. Posição vertical de 34% para 39%; tablet intermediário e mobile com recortes próprios para preservar o rosto. Máscara lateral, degradê inferior, altura da seção, textos e arquivo original mantidos.
- Código: 6af4c4141b54c9ab464a63cbb0f7e84634dd7af4. Resultado visual após alteração ainda não inspecionado; testes/build pendentes. Alteração em develop/PR #4, sem merge para main.

### R18I — favicon alinhado à marca (15/12/2026)
- Conforme referência visual do proprietário, favicon CH. com letras claras, ponto azul #77b8dc e fundo grafite. Atualizados SVG e ICO (16, 32 e 48px) com geometria equivalente; referência HTML versionada para reduzir cache antigo. Demais metadados e layout preservados.
- Código: bad9482084fa90be880b4c80f603dde870094043. Conferência visual no navegador e validação integrada pendentes. Alteração em develop/PR #4, sem merge para main.
