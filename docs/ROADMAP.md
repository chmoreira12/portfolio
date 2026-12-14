# Roadmap

Estado inicial: documentação criada; implementação Angular ainda não iniciada/validada. A V1 completa permanece a meta, mas será construída manualmente com o proprietário no IntelliJ, um subpasso por vez. O [ROTEIRO.md](ROTEIRO.md) detalha os checkpoints Rxx; o [HANDOFF.md](HANDOFF.md) define a mentoria e a sincronização. O proprietário valida, commita e envia código; o mentor revisa e atualiza docs no GitHub antes de avançar. A avaliação visual final ocorre após a V1, com validações intermediárias.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Em andamento — R01, seleção e verificação do Angular CLI |
| M02 | Tokens, tipografia, componentes reutilizáveis | Pendente |
| M03 | Navbar, hero, foto profissional | Pendente |
| M04 | Sobre e habilidades interativas | Pendente |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | Pendente |
| M06 | Experiência, formação e projetos profissionais | Pendente |
| M07 | Contato fictício, rodapé e preparação PT-BR/EN | Pendente |
| M08 | Refinamento visual, mobile e microinterações | Pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | Pendente |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R01, subpasso 02: ambiente verificado pelo proprietário (Node 24.18.1, npm 11.16.0, Git 2.53.0, ng ausente no PATH); Angular 22.x selecionado por compatibilidade. Verificar CLI via npx sem instalação global e aguardar saída antes do bootstrap. Depois, seguir R01–R15 (M01–M09) em mentoria manual para criar V1 navegável completa para avaliação, sem deploy. Priorizar coerência visual e funcional, não funcionalidades extras. Se a foto não estiver disponível, usar placeholder e indicar a troca pendente.

## Pendências externas
- Adicionar foto original ao projeto local.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Escolher hospedagem/domínio e apurar custos somente após aprovação visual.

## Atualização
A cada checkpoint, o proprietário valida, commita e faz push de código. O mentor verifica o commit e registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.
