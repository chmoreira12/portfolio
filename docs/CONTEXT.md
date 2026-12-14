# Contexto vivo do projeto

Última revisão: 2026-12-14. Repositório público: chmoreira12/portfolio. Branch principal: main.

## Decisões
- Perfil Full Stack, especialização Java/Spring Boot, Angular como frontend do site; React apresentado como competência em aprimoramento.
- Portfólio pessoal é primeiro teste prático; posteriormente produto comercial separado, modelo único de nicho (advogados como exemplo), preço estimado R$ 450/ano incluindo domínio. Sem implementação comercial nesta V1.
- Frontend estático, sem backend/banco de dados. Angular + TypeScript + Tailwind + SCSS + animações CSS + Lucide + dados JSON.
- Visual escuro, clean, sofisticado, azul acinzentado suave, foto profissional fornecida pelo proprietário; referências Yudi Ganeko e Matheus Madureira.
- Três projetos pessoais: Portal do Colaborador (em desenvolvimento), LagoaService e BidManager (planejados). Imagens conceituais e efeito de elevação do bloco sobre a imagem no hover. Sem links nos cards.
- Primeira versão completa antes da avaliação; contatos fictícios, sem links externos ativos, sem publicação.
- Publicação aprovada em planejamento para R17: Cloudflare Workers Static Assets + Workers Builds/GitHub, preview develop no mesmo projeto, produção main, testes antes do deploy, DigitalOcean alternativa. Domínio .br R$ 40/ano e hospedagem R$ 0 são premissas sujeitas a limites/termos; validar antes de vender. Nenhum deploy/configuração realizado. Ver PROJECT.md.

- Roteiro pedagógico obrigatório. Desde 2026-12-13, mentoria manual no ChatGPT, sem Codex por padrão: proprietário implementa/testa/commita/faz push no IntelliJ local; ChatGPT orienta um subpasso por vez, revisa código remoto e atualiza documentação diretamente no repo. Commits de código e docs separados, preservando histórico para estudo. V1 completa é meta, não uma única execução. Ver HANDOFF.md.

## Estado observado
- R01 concluído: [116e176](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38), commit de implementação confirmado no GitHub na main, 18 arquivos. Ambiente Linux x64/IntelliJ, Node 24.18.1, npm 11.16.0, Git 2.53.0, Angular CLI 22.3.1 via npx, Angular 22.x, TypeScript 6.0.x. Push via SSH já configurado e validado pelo proprietário.
- Starter standalone, SCSS, sem SSR ou roteamento configurado. package-lock.json versionado; .idea, node_modules e dist não incluídos. README e docs preservados. Foto ainda não adicionada. Tailwind e Lucide instalados e validados no R02.
- Validações locais relatadas: npm install (292 pacotes, 0 vulnerabilidades detectadas na ocasião), npm start e tela padrão confirmada por captura; Vitest 5.1.2 com 2/2 testes aprovados; npm run build concluído (124,64 kB inicial bruto; saída dist/portfolio). Mentor realizou revisão estática remota, não executou testes. Avisos de dependências e scripts registrados no diário. Nenhum impedimento observado. Analytics habilitado por escolha no prompt; identificador pseudônimo em angular.json, considerar remoção do identificador versionado com o proprietário. Sem deploy.

- R02 concluído: [68d71d4](https://github.com/chmoreira12/portfolio/commit/68d71d403816da8b4afbb2f9aef076d64f7e4b3c), commit confirmado na main; quatro arquivos (.postcssrc.json, package.json, package-lock.json, src/styles.scss). Tailwind ^4.3.5, plugin ^4.3.5, PostCSS ^8.5.35, @lucide/angular ^1.91.0; validação visual dos dois por capturas, demonstração removida. Testes locais 2/2, build 129,60 kB bruto / 38,51 kB transferência estimada, 1,911 s. Revisão estática pelo mentor, sem execução independente. Avisos npm allow-scripts conhecidos; 0 vulnerabilidades reportadas na instalação. Nenhum bloqueio.

## Ponto exato de retomada
- Último checkpoint concluído: R02. Último marco concluído: M01 — ambiente e ferramentas.
- Próximo: R03 — Design system (M02), subpasso 01: sincronizar clone após docs remotos. Executar `git status`; se main limpa, orientar `git pull --ff-only origin main`. Depois consultar DESIGN-SYSTEM.md e orientar primeiro pequeno passo de tokens/estilos globais. Não avançar sem confirmação do proprietário.
- Commit previsto: `feat(theme): R03 establish design system`. Preservar histórico, não reinstalar ferramentas nem repetir R01/R02. Foto ainda pendente; sem deploy até R17.

## Registro para as próximas sessões
Após o push de cada checkpoint, o mentor revisa o commit de código, registra o diário do ROTEIRO.md e faz commits de documentação remotos separados. A cada pausa relevante, atualizar o ponto exato de retomada acima e comunicar necessidade de sincronização. Ao terminar uma tarefa, adicionar entrada com data, escopo, arquivos/commits, comandos e resultados efetivos, limitações, decisões alteradas, próximo passo. Não registrar segredos ou contatos reais. Se mudanças locais não estiverem no GitHub, distinguir explicitamente.

## Histórico inicial
- 2026-12-11 — requisitos, diretrizes do agente, design e roadmap definidos; implementação pendente.
- 2026-12-11 — ROTEIRO.md acrescentado (commit 5c0cc6c9a8a632a17f1d7d086c8ac6684d28df7a); regras de commits incrementais e estudo incorporadas ao AGENTS.md e ROADMAP.md. M00/R00 concluído; próximo R01. Nenhuma implementação Angular realizada nesta revisão.
- 2026-12-13 — proprietário optou por mentoria manual sem Codex, autorizou edição direta de documentação pelo ChatGPT. HANDOFF.md criado (9d01b0c7fb1c4f2b23e20b03290395a8399f2a0f); AGENTS, ROTEIRO e ROADMAP adaptados. R01 subpasso 01 orientado, aguardando versões. Nenhuma implementação ou teste local confirmado.
- 2026-12-13 — clone concluído após tornar repositório público; ambiente local relatado e Angular 22.x selecionado. Aguardando verificação do CLI via npx. Nenhum build ou commit de implementação confirmado.
- 2026-12-13 — R01 concluído, testes/build locais validados pelo proprietário e commit 116e176ff874f75f1c0b36e804372ecbd1da9b38 conferido remotamente. ROTEIRO, ROADMAP e README atualizados; próximo R02, sincronização de docs. Nenhum código alterado pelo mentor.
- 2026-12-14 — R02 concluído (68d71d403816da8b4afbb2f9aef076d64f7e4b3c), documentação atualizada, estratégia Cloudflare aprovada em planejamento; próximo R03. Mentor não alterou código.
