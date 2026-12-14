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

- Desde 2026-12-14, após R03A, proprietário autorizou implementação direta de código e documentação pelo ChatGPT no GitHub. Proprietário sincroniza e valida localmente; prioridade é concluir e publicar após aprovação, estudo posterior pelo histórico. Sem Codex por padrão. Ver HANDOFF.md.

## Estado observado
- R01 concluído: [116e176](https://github.com/chmoreira12/portfolio/commit/116e176ff874f75f1c0b36e804372ecbd1da9b38), commit de implementação confirmado no GitHub na main, 18 arquivos. Ambiente Linux x64/IntelliJ, Node 24.18.1, npm 11.16.0, Git 2.53.0, Angular CLI 22.3.1 via npx, Angular 22.x, TypeScript 6.0.x. Push via SSH já configurado e validado pelo proprietário.
- Starter standalone, SCSS, sem SSR ou roteamento configurado. package-lock.json versionado; .idea, node_modules e dist não incluídos. README e docs preservados. Foto ainda não adicionada. Tailwind e Lucide instalados e validados no R02.
- Validações locais relatadas: npm install (292 pacotes, 0 vulnerabilidades detectadas na ocasião), npm start e tela padrão confirmada por captura; Vitest 5.1.2 com 2/2 testes aprovados; npm run build concluído (124,64 kB inicial bruto; saída dist/portfolio). Mentor realizou revisão estática remota, não executou testes. Avisos de dependências e scripts registrados no diário. Nenhum impedimento observado. Analytics habilitado por escolha no prompt; identificador pseudônimo em angular.json, considerar remoção do identificador versionado com o proprietário. Sem deploy.

- R02 concluído: [68d71d4](https://github.com/chmoreira12/portfolio/commit/68d71d403816da8b4afbb2f9aef076d64f7e4b3c), commit confirmado na main; quatro arquivos (.postcssrc.json, package.json, package-lock.json, src/styles.scss). Tailwind ^4.3.5, plugin ^4.3.5, PostCSS ^8.5.35, @lucide/angular ^1.91.0; validação visual dos dois por capturas, demonstração removida. Testes locais 2/2, build 129,60 kB bruto / 38,51 kB transferência estimada, 1,911 s. Revisão estática pelo mentor, sem execução independente. Avisos npm allow-scripts conhecidos; 0 vulnerabilidades reportadas na instalação. Nenhum bloqueio.

- R03A: [2bdc2f6](https://github.com/chmoreira12/portfolio/commit/2bdc2f6e548b73d9d6526e3787aa2b95a36563f0), tokens e estilos base criados pelo proprietário; commit remoto conferido.
- R03 implementado remotamente em [a3379bf](https://github.com/chmoreira12/portfolio/commit/a3379bfa413bf0735d65082bace2111a6620e849): tokens preservados, layout global reutilizável, foco e movimento reduzido, substituição do starter por composição visual inicial e 3 testes do App (criação, título profissional e âncora). Validação local ainda pendente. Não é o hero final; sem foto, sem navegação definitiva. Nenhum deploy.

## Ponto exato de retomada
- Último checkpoint validado: R02 (M01). R03/M02 implementado no GitHub, aguardando validação.
- Proprietário: `git status`; se main limpa, `git pull --ff-only origin main`; depois `npm test -- --watch=false`, `npm run build`, `npm start` e captura do navegador em localhost:4200. Esperado: 3 testes aprovados, build sem erros e interface escura com nome, painel de especialização e âncora. Validar também largura móvel, foco por teclado quando possível. Não é necessário reinstalar dependências (inalteradas).
- ChatGPT: receber evidências, corrigir se necessário, registrar resultado real e avançar R04 (modelos, dados e estrutura) após validação. Não pedir implementação manual arquivo por arquivo. Foto original ainda pendente. Sem deploy até R17.

## Registro para as próximas sessões
ChatGPT implementa código e docs diretamente por checkpoints, registra SHAs e diário; proprietário sincroniza, testa e avalia. Atualizar CONTEXT/ROADMAP/ROTEIRO com evidências reais e pendências; preservar histórico, não sobrescrever trabalho local e não registrar segredos. Em pausas, indicar próximo comando e diferença entre implementação remota e validação local.

## Histórico inicial
- 2026-12-11 — requisitos, diretrizes do agente, design e roadmap definidos; implementação pendente.
- 2026-12-11 — ROTEIRO.md acrescentado (commit 5c0cc6c9a8a632a17f1d7d086c8ac6684d28df7a); regras de commits incrementais e estudo incorporadas ao AGENTS.md e ROADMAP.md. M00/R00 concluído; próximo R01. Nenhuma implementação Angular realizada nesta revisão.
- 2026-12-13 — proprietário optou por mentoria manual sem Codex, autorizou edição direta de documentação pelo ChatGPT. HANDOFF.md criado (9d01b0c7fb1c4f2b23e20b03290395a8399f2a0f); AGENTS, ROTEIRO e ROADMAP adaptados. R01 subpasso 01 orientado, aguardando versões. Nenhuma implementação ou teste local confirmado.
- 2026-12-13 — clone concluído após tornar repositório público; ambiente local relatado e Angular 22.x selecionado. Aguardando verificação do CLI via npx. Nenhum build ou commit de implementação confirmado.
- 2026-12-13 — R01 concluído, testes/build locais validados pelo proprietário e commit 116e176ff874f75f1c0b36e804372ecbd1da9b38 conferido remotamente. ROTEIRO, ROADMAP e README atualizados; próximo R02, sincronização de docs. Nenhum código alterado pelo mentor.
- 2026-12-14 — R02 concluído (68d71d403816da8b4afbb2f9aef076d64f7e4b3c), documentação atualizada, estratégia Cloudflare aprovada em planejamento; próximo R03. Mentor não alterou código.
- 2026-12-14 — R03A enviado pelo proprietário; novo método autorizado, registrado em AGENTS/HANDOFF (99a5e1d). R03 implementado pelo ChatGPT em a3379bfa413bf0735d65082bace2111a6620e849; aguardando validação local.
