# Guia de retomada — mentoria do portfólio

Última atualização: 2026-12-13.
Repositório público: https://github.com/chmoreira12/portfolio
Branch de referência: main.

## Comece aqui em uma nova conversa
O proprietário é Carlos Henrique da Silva Moreira. Este projeto é seu portfólio profissional Full Stack e um laboratório de aprendizado Angular. A primeira versão será avaliada localmente antes de qualquer publicação. O método atual é mentoria manual no ChatGPT, sem Codex por padrão.

1. Acesse o repositório indicado usando a integração GitHub autorizada quando disponível (leitura pública também possível); não trate a memória do chat como fonte de verdade.
2. Leia AGENTS.md, este HANDOFF.md, CONTEXT.md, ROADMAP.md, ROTEIRO.md (incluindo diário) e PROJECT.md e DESIGN-SYSTEM.md para requisitos e identidade visual. Confira README.md, commits recentes e os arquivos de código relevantes à etapa, se existirem.
3. Compare o estado registrado com a branch main; identifique último commit pedagógico Rxx, checkpoint atual, subpasso, evidências de execução, pendências e próximo comando/arquivo. Se houver divergência, explique e corrija a documentação com fatos verificados, sem alterar o código.
4. Resuma brevemente o contexto e continue exatamente do subpasso indicado. Não reinicie a aplicação, não repita passos já confirmados, não pule etapas e não solicite novamente dados já registrados.
5. Caso haja alterações locais ainda não enviadas ou resultados de terminal desconhecidos, peça somente a evidência necessária. Não presuma que o GitHub reflete o computador do proprietário. Se não houver acesso ao repo, peça os arquivos relevantes ou a saída de git status/log, sem inventar progresso.

O clone HTTPS público dispensa autenticação de leitura; push ainda exige autenticação autorizada. Não registrar tokens ou chaves na documentação. Como o histórico é público, não incluir dados pessoais não autorizados nem detalhes institucionais restritos.

## Divisão de responsabilidades
- ChatGPT: mentor; explica conceitos e decisões, envia comandos/código com caminhos exatos, ajuda a depurar, indica quando commitar, confere commits e código no GitHub após push. Pode escrever diretamente no repo **somente documentação** (AGENTS.md, README.md e docs/), conforme autorização do proprietário. Não modificar código, iniciar Angular, criar commit de implementação, fazer deploy ou push de código em nome do proprietário neste modo.
- Proprietário: executa comandos no terminal Ubuntu, cria/edita código no IntelliJ local, testa e relata resultados, faz commits de implementação e push quando orientado.
- Codex: não usar por padrão. Se o proprietário decidir mudar o método, registrar antes a nova decisão e suas permissões.

## Fluxo de cada checkpoint
1. Mentor indica um subpasso pequeno: objetivo, conceito, comandos/caminhos e comportamento esperado. Aguardar retorno do proprietário.
2. Proprietário executa; mentor esclarece dúvidas e corrige problemas antes de avançar. Explicar o porquê do código, sem despejar a V1 inteira.
3. Após concluir Rxx, orientar validação local e inspeção do diff, git status e arquivos a incluir. Só indicar commit quando a etapa estiver validada; registrar limitações de teste quando existirem.
4. Proprietário faz commit com mensagem do ROTEIRO e push; informa sucesso ou envia saída de erro. Mentor consulta o commit e revisa código/diff na branch real. Se houver problemas, orientar correção com commit adicional, sem reescrever histórico.
5. Mentor atualiza diretamente ROTEIRO (diário real), CONTEXT (estado e próximo subpasso), ROADMAP (status do marco) e HANDOFF (se houver mudança de procedimento). Referenciar o SHA do commit de código; commits de docs separados são deliberados neste método.
6. Antes de iniciar nova etapa de código, sincronizar a cópia local com os commits de documentação do GitHub (ver abaixo). Avançar somente após confirmação da validação e da sincronização quando necessária.

## Sincronização Git (importante: dois autores)
Preferir que o mentor escreva documentação remota após o push de código e antes do próximo incremento, para evitar divergência. Quando precisar registrar uma pausa no meio de uma etapa, avisar que houve commit remoto e orientar sincronização antes do próximo push.
- Com árvore de trabalho limpa e branch main atual: executar `git status` e `git pull --ff-only origin main`; confirmar `git status` novamente.
- Se houver alterações locais, commits não enviados, branch diferente ou falha de fast-forward: não executar reset, force-push, rebase, stash ou merge automaticamente. Pedir `git status`, `git branch --show-current` e `git log --oneline --graph --decorate --all -12`; orientar resolução segura conforme o estado. Nunca perder código local.
- Evitar `git add .` sem antes revisar arquivos e ignorados; orientar staging explícito quando adequado.
- Preservar commits de estudo. Não squashar, amendar ou reescrever histórico. Commits docs usam prefixo docs: e não substituem commits Rxx de implementação.

## Comando de retomada
O proprietário pode abrir um novo chat e enviar:

> Atualiza o contexto do projeto portfólio: https://github.com/chmoreira12/portfolio. Leia AGENTS.md, docs/HANDOFF.md, docs/CONTEXT.md, docs/ROADMAP.md, docs/ROTEIRO.md, docs/PROJECT.md e docs/DESIGN-SYSTEM.md; confira o histórico e o código atual. Continue nossa mentoria manual no IntelliJ, um subpasso por vez, do ponto registrado. Eu implemento, testo, faço commit e push; você revisa o GitHub e atualiza a documentação diretamente no repo.

O comando curto “Atualiza o contexto”, quando o projeto estiver identificado, tem a mesma finalidade. Não é uma automação em segundo plano: a consulta e atualização ocorrem na conversa, com acesso disponível.

## Estado dinâmico
Consultar CONTEXT.md (fonte do próximo subpasso) e o diário de ROTEIRO.md; não duplicar todo o status aqui. Atualizar esses arquivos também em pausas relevantes, distinguindo código remoto, progresso local relatado e tarefas apenas planejadas.
