# Contexto vivo do projeto

Última revisão: 2026-12-13. Repositório público: chmoreira12/portfolio. Branch principal: main.

## Decisões
- Perfil Full Stack, especialização Java/Spring Boot, Angular como frontend do site; React apresentado como competência em aprimoramento.
- Portfólio é também um teste prático de serviço de sites profissionais, mas discussão comercial adiada.
- Frontend estático, sem backend/banco de dados. Angular + TypeScript + Tailwind + SCSS + animações CSS + Lucide + dados JSON.
- Visual escuro, clean, sofisticado, azul acinzentado suave, foto profissional fornecida pelo proprietário; referências Yudi Ganeko e Matheus Madureira.
- Três projetos pessoais: Portal do Colaborador (em desenvolvimento), LagoaService e BidManager (planejados). Imagens conceituais e efeito de elevação do bloco sobre a imagem no hover. Sem links nos cards.
- Primeira versão completa antes da avaliação; contatos fictícios, sem links externos ativos, sem publicação.
- Cloudflare Pages é candidato; domínio, hospedagem e precificação não definidos.

- Roteiro pedagógico obrigatório. Desde 2026-12-13, mentoria manual no ChatGPT, sem Codex por padrão: proprietário implementa/testa/commita/faz push no IntelliJ local; ChatGPT orienta um subpasso por vez, revisa código remoto e atualiza documentação diretamente no repo. Commits de código e docs separados, preservando histórico para estudo. V1 completa é meta, não uma única execução. Ver HANDOFF.md.

## Estado observado
Antes da criação destes documentos, README.md existente continha somente título e descrição. Não há evidência de instalação Angular, build ou testes neste momento. Documentação é o único escopo desta etapa. Não foi adicionada foto binária; o proprietário deverá colocá-la no clone local.

## Ponto exato de retomada
- Último marco concluído: M00/R00 (documentação). Último commit de implementação: nenhum confirmado.
- Marco atual: M01. Checkpoint: R01 — Ambiente e bootstrap Angular. Subpasso atual: 02 — selecionar e verificar Angular CLI.
- Orientação já enviada ao proprietário: abrir terminal Ubuntu e executar, nesta ordem:
  ```bash
  node -v
  npm -v
  ng version
  git --version
  ```
- Resultado local relatado: Node v24.18.1, npm 11.16.0, Git 2.53.0; ng não encontrado no PATH. Não instalar ng-common (não é Angular CLI). Angular 22.x escolhido por compatibilidade oficial (https://angular.dev/reference/versions), TypeScript 6.0.x previsto; versão exata ainda não confirmada.
- Clone HTTPS inicialmente falhou por autenticação; proprietário tornou repo público (visibilidade confirmada pela API) e clonou com sucesso, listando .git, AGENTS.md, README.md e docs/. Push ainda requer autenticação; resolver antes do primeiro push, sem compartilhar segredos.
- Evidência remota: package.json consultado em 2026-12-13 e não encontrado; nenhum Angular inicializado/validado no repo. Clone local confirmado pelo proprietário; status/branch ainda não conferidos. Foto ainda pendente de inclusão.
- Próximo passo concreto: executar `git status` e, se main limpa, `git pull --ff-only origin main` para obter docs atualizados; executar `npx --yes --package @angular/cli@22 ng version` no clone e enviar saída. Não instalar CLI globalmente por enquanto. Depois, planejar bootstrap preservando README, AGENTS e docs existentes, sem --force. Não repetir perguntas cujas respostas já tenham sido registradas. Não avançar para R02 antes de R01 validado e push conferido.
- Primeiro commit de implementação previsto: `chore(setup): R01 initialize Angular application`.
- Em nova sessão, executar o protocolo do HANDOFF.md; o estado acima é dinâmico e deve ser atualizado após cada retorno relevante.

## Registro para as próximas sessões
Após o push de cada checkpoint, o mentor revisa o commit de código, registra o diário do ROTEIRO.md e faz commits de documentação remotos separados. A cada pausa relevante, atualizar o ponto exato de retomada acima e comunicar necessidade de sincronização. Ao terminar uma tarefa, adicionar entrada com data, escopo, arquivos/commits, comandos e resultados efetivos, limitações, decisões alteradas, próximo passo. Não registrar segredos ou contatos reais. Se mudanças locais não estiverem no GitHub, distinguir explicitamente.

## Histórico inicial
- 2026-12-11 — requisitos, diretrizes do agente, design e roadmap definidos; implementação pendente.
- 2026-12-11 — ROTEIRO.md acrescentado (commit 5c0cc6c9a8a632a17f1d7d086c8ac6684d28df7a); regras de commits incrementais e estudo incorporadas ao AGENTS.md e ROADMAP.md. M00/R00 concluído; próximo R01. Nenhuma implementação Angular realizada nesta revisão.
- 2026-12-13 — proprietário optou por mentoria manual sem Codex, autorizou edição direta de documentação pelo ChatGPT. HANDOFF.md criado (9d01b0c7fb1c4f2b23e20b03290395a8399f2a0f); AGENTS, ROTEIRO e ROADMAP adaptados. R01 subpasso 01 orientado, aguardando versões. Nenhuma implementação ou teste local confirmado.
- 2026-12-13 — clone concluído após tornar repositório público; ambiente local relatado e Angular 22.x selecionado. Aguardando verificação do CLI via npx. Nenhum build ou commit de implementação confirmado.
