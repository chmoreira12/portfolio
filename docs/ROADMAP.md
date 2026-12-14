# Roadmap

Estado atual: R01 e R02 concluídos, ambiente Angular/Tailwind/Lucide validado localmente e commits remotos conferidos. M01 concluído. A V1 completa permanece a meta, mas será construída manualmente com o proprietário no IntelliJ, um subpasso por vez. O [ROTEIRO.md](ROTEIRO.md) detalha os checkpoints Rxx; o [HANDOFF.md](HANDOFF.md) define a mentoria e a sincronização. O proprietário valida, commita e envia código; o mentor revisa e atualiza docs no GitHub antes de avançar. A avaliação visual final ocorre após a V1, com validações intermediárias.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Concluído — R01 e R02 |
| M02 | Tokens, tipografia, componentes reutilizáveis | Próximo — R03 |
| M03 | Navbar, hero, foto profissional | Pendente |
| M04 | Sobre e habilidades interativas | Pendente |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | Pendente |
| M06 | Experiência, formação e projetos profissionais | Pendente |
| M07 | Contato fictício, rodapé e preparação PT-BR/EN | Pendente |
| M08 | Refinamento visual, mobile e microinterações | Pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | Pendente |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R02 concluído: [68d71d4](https://github.com/chmoreira12/portfolio/commit/68d71d403816da8b4afbb2f9aef076d64f7e4b3c); validação visual, 2/2 testes e build de produção. R03 — sincronizar docs e iniciar design system, um subpasso por vez. Consultar DESIGN-SYSTEM.md e ROTEIRO.md. Sem deploy.

## Pendências externas
- Adicionar foto original ao projeto local.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Hospedagem inicial escolhida: Cloudflare Workers Static Assets + Workers Builds; preview develop e produção main em R17. DigitalOcean alternativa. Definir domínio, confirmar custos/limites/termos e autorizar deploy somente após aprovação visual. Ver PROJECT.md.

## Atualização
A cada checkpoint, o proprietário valida, commita e faz push de código. O mentor verifica o commit e registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.
