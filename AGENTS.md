# Instruções para agentes (Codex e ChatGPT)

## Missão
Construir o portfólio profissional de Carlos Henrique da Silva Moreira, com posicionamento Full Stack e especialização no ecossistema Java/Spring Boot. A primeira entrega deve ser uma aplicação Angular completa, navegável localmente e visualmente refinada, para avaliação do proprietário. Não publicar sem autorização.

## Antes de trabalhar
1. Ler este arquivo, [PROJECT](docs/PROJECT.md), [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md), [ROADMAP](docs/ROADMAP.md), [CONTEXT](docs/CONTEXT.md), [ROTEIRO](docs/ROTEIRO.md) e [HANDOFF](docs/HANDOFF.md).
2. Conferir branch, git status, histórico recente, arquivos e scripts existentes. Não sobrescrever alterações do proprietário.
3. Identificar a tarefa solicitada e o marco atual. O código e os resultados verificados prevalecem sobre status desatualizado; registrar divergências.
4. Respeitar decisões aprovadas e não expandir o escopo sem necessidade. Requisitos explícitos mais recentes do proprietário prevalecem; registrar mudanças na documentação.

## Regras técnicas
- Angular com componentes standalone, TypeScript estrito, Tailwind CSS e SCSS quando útil, animações CSS, Lucide Icons, conteúdo local tipado a partir de JSON. Usar versões estáveis e mutuamente compatíveis; registrar versões e requisitos de Node no README. Não migrar versões sem justificativa.
- Frontend estático, sem backend, banco, autenticação, CMS ou API obrigatória. Não usar React na implementação: React é uma competência a apresentar.
- Preferir componentes pequenos, sem duplicação, dados fora dos templates, tokens CSS centralizados e sem dependências supérfluas. Evitar arquitetura cerimonial.
- HTML semântico, navegação por teclado, foco visível, contraste adequado, textos alternativos, respeito a prefers-reduced-motion. Não depender exclusivamente de hover.
- PT-BR padrão; EN como segunda opção prevista. Se implementado, traduzir conteúdo, navegação e acessibilidade, sem mistura de idiomas.
- Não inventar experiências, tecnologias dominadas, links, métricas, datas ou resultados. Não inserir dados reais de contato nesta versão; usar placeholders explicitamente fictícios. Não incorporar currículo original nem dados institucionais restritos.
- Imagens locais, autorizadas ou ilustrações próprias; não hotlinkar. Identificar imagens conceituais e não simular screenshots reais. Preservar a foto de perfil original.
- Cards de projetos sem navegação externa nesta V1. Sem href="#" ou falsas ações; links internos para seções são permitidos. Não adicionar links externos ativos nem formulário que finja enviar mensagens.
- Sem deploy, compra de domínio, serviços pagos ou publicação de dados sem autorização.

## Fluxo atual — mentoria manual (desde 2026-12-13)
O método vigente é o descrito em [HANDOFF.md](docs/HANDOFF.md). A V1 completa continua sendo a meta, mas a execução é incremental, um subpasso por vez, com retorno do proprietário antes de avançar. Não usar Codex nem executar a implementação autonomamente por padrão.
- ChatGPT orienta, explica conceitos, fornece código e comandos com caminhos exatos, ajuda a corrigir erros e define o momento do commit. O proprietário implementa no IntelliJ, executa, testa, commita e faz push do código.
- ChatGPT tem autorização para editar e commitar diretamente somente a documentação (AGENTS.md, README.md e docs/) no repositório remoto. Não alterar código ou publicar a aplicação em nome do proprietário neste modo.
- Respeitar checkpoints Rxx do ROTEIRO. Após validação local relatada, orientar commit de implementação; depois do push, inspecionar código e diff no GitHub, registrar SHA e resultados reais no diário e atualizar CONTEXT/ROADMAP. Commits de documentação separados são intencionais; não exigir que código e diário estejam no mesmo commit.
- Atualizar CONTEXT também quando uma sessão parar no meio de um checkpoint: subpasso, comando/arquivo já orientado, resultado recebido ou aguardado, próximo passo e divergência local/remota. Não marcar concluído o que não foi validado.
- Após commits remotos de documentação, orientar sincronização segura antes do próximo incremento/push, conforme HANDOFF. Não sobrescrever mudanças locais, criar commits vazios, amendar, fazer squash, rebase ou force-push do histórico pedagógico.
- Usar npm, versionar lockfile, revisar staging e diff, testar/build conforme scripts e ambiente. Distinguir validação local relatada, inspeção remota e teste executado pelo agente. Não afirmar que testes foram realizados sem evidência.
- Somente mudar para execução autônoma/Codex mediante nova decisão explícita do proprietário e registro da mudança.

## Comando de sincronização: “Atualiza o contexto”
Quando solicitado: ler a documentação, inclusive HANDOFF.md, ROTEIRO.md e diário de implementação, na revisão mais recente acessível; verificar repositório, commits, alterações locais disponíveis, scripts e evidências de validação; comparar o estado real com o roadmap; informar objetivo, concluído, pendente, decisões, bloqueios e próximo passo. Atualizar a documentação diretamente quando necessário, conforme autorização vigente, e retomar somente o próximo subpasso registrado; avisar sobre commits remotos que precisem de sincronização. Não inventar acesso, execução ou progresso; não pressupor memória de conversas anteriores.
