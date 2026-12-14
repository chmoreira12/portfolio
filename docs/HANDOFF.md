# Guia de retomada — portfólio

Última atualização: 2026-12-14.
Repositório público: https://github.com/chmoreira12/portfolio
Branch de referência: main.

## Método vigente
A partir do commit R03A (2bdc2f6), Carlos autorizou o ChatGPT a implementar diretamente código e documentação no GitHub. O objetivo imediato é finalizar e publicar o portfólio após avaliação; aprofundamento teórico fica para depois. A mentoria manual foi o método de R01–R03A e permanece registrada no diário. Não usar Codex por padrão.

## Retomada
1. Ler AGENTS.md, CONTEXT.md, ROTEIRO.md (diário), ROADMAP.md, PROJECT.md, DESIGN-SYSTEM.md e README.md; conferir main, histórico e arquivos relevantes usando integração GitHub.
2. Distinguir trabalho local relatado, código remoto, testes efetivamente executados e tarefas planejadas. Não reiniciar etapas nem inventar acesso/progresso. Identificar próximo checkpoint.
3. ChatGPT implementa código e docs por etapas, commits Rxx separados por responsabilidade e diário pedagógico atualizado. Conferir o head antes de gravar; preservar alterações do proprietário.
4. Proprietário valida no IntelliJ/Ubuntu após sincronização, com comandos objetivos (testes, build, navegador). Corrigir falhas em novos commits. Não declarar validação sem evidência. Após validação, atualizar estado e continuar.
5. Não publicar sem aceite e autorização do proprietário. Configurar Cloudflare, preview develop e produção main somente na etapa R17.

## Sincronização segura (dois autores)
- Proprietário deve manter alterações locais enviadas antes de o ChatGPT alterar os mesmos arquivos. Com main limpa: git status, git pull --ff-only origin main e git status. Se houver alterações locais ou divergência, não sobrescrever; solicitar evidências e reconciliar com segurança.
- Não fazer reset, force-push, amend, rebase, squash ou stash automaticamente. Commits de código e documentação separados; não criar commits artificiais. Não registrar chaves, tokens ou dados não autorizados no repo público.
- Usar npm ci quando necessário, executar npm test -- --watch=false, npm run build e npm start conforme a etapa; registrar saídas e evidências reais.
- ChatGPT avisa sempre que publicar commits remotos e indica o próximo comando. Se execução independente não for possível, declarar revisão estática e aguardar validação local.

## Comando de retomada
> Atualiza o contexto do projeto portfólio: https://github.com/chmoreira12/portfolio. Leia AGENTS.md e docs/HANDOFF.md, CONTEXT.md, ROADMAP.md, ROTEIRO.md, PROJECT.md e DESIGN-SYSTEM.md. Confira a main e continue do checkpoint registrado. Você implementa diretamente no GitHub, eu sincronizo e valido localmente. Prioridade: finalizar e publicar após aprovação.

Consultar CONTEXT.md para estado dinâmico. Não há trabalho em segundo plano.
