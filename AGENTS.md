# Instruções para agentes (Codex e ChatGPT)

## Missão
Construir o portfólio profissional de Carlos Henrique da Silva Moreira, com posicionamento Full Stack e especialização no ecossistema Java/Spring Boot. A primeira entrega deve ser uma aplicação Angular completa, navegável localmente e visualmente refinada, para avaliação do proprietário. Não publicar sem autorização.

## Antes de trabalhar
1. Ler este arquivo, [PROJECT](docs/PROJECT.md), [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md), [ROADMAP](docs/ROADMAP.md) [CONTEXT](docs/CONTEXT.md) e [ROTEIRO](docs/ROTEIRO.md).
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

## Fluxo
O proprietário quer avaliar a V1 inteira antes do refinamento, portanto implementar em blocos coerentes, não interromper a cada seção. Se a tarefa for menor, limitar-se a ela.
- Inspecionar antes de editar; usar npm e versionar lockfile.
- Executar instalação, build e testes disponíveis; validar também responsividade e interações no navegador se houver ferramenta. Não afirmar testes não realizados.
- Corrigir regressões dentro do escopo. Registrar comandos, resultados, limitações e arquivos alterados.
- O [ROTEIRO](docs/ROTEIRO.md) é obrigatório: executar cada checkpoint Rxx na ordem, validar, registrar o diário pedagógico com comandos, arquivos, conceitos, decisões e resultados reais, e fazer o commit local imediatamente antes de iniciar a etapa seguinte. Código e registro da etapa devem estar no mesmo commit. O proprietário autoriza esses commits locais durante a implementação; não pedir confirmação entre checkpoints. Não concentrar a V1 em um commit, criar commits retroativos/vazios, fazer squash, rebase, amend ou reescrever histórico pedagógico. Usar Conventional Commits com ID Rxx, sem segredos, node_modules ou artefatos gerados. Não fazer push/merge/deploy sem autorização aplicável.
- Ao concluir cada bloco, atualizar ROADMAP e CONTEXT com fatos verificados. Não marcar concluído o que apenas foi planejado.

## Comando de sincronização: “Atualiza o contexto”
Quando solicitado: ler a documentação, inclusive ROTEIRO.md e diário de implementação, na revisão mais recente acessível; verificar repositório, commits, alterações locais disponíveis, scripts e evidências de validação; comparar o estado real com o roadmap; informar objetivo, concluído, pendente, decisões, bloqueios e próximo passo. Atualizar os documentos se autorizado a escrever. Não inventar acesso, execução ou progresso; não pressupor memória de conversas anteriores.
