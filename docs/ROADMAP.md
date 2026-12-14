# Roadmap

Estado atual: R01 e R02 concluídos, ambiente Angular/Tailwind/Lucide validado localmente e commits remotos conferidos. M01 concluído. A V1 completa permanece a meta; desde R03A, ChatGPT implementa diretamente no GitHub e o proprietário valida localmente. O [ROTEIRO.md](ROTEIRO.md) detalha os checkpoints Rxx; o [HANDOFF.md](HANDOFF.md) define a mentoria e a sincronização. O ChatGPT commita código e documentação; o proprietário sincroniza e valida antes de avançar. A avaliação visual final ocorre após a V1, com validações intermediárias.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Concluído — R01 e R02 |
| M02 | Tokens, tipografia, componentes reutilizáveis | R03 técnico aprovado; R04 implementado, validação integrada pendente |
| M03 | Navbar, hero, foto profissional | Implementado R05–R06; foto e validação pendentes |
| M04 | Sobre e habilidades interativas | Implementado R07–R08; validação pendente |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | Pendente |
| M06 | Experiência, formação e projetos profissionais | Pendente |
| M07 | Contato fictício, rodapé e preparação PT-BR/EN | Pendente |
| M08 | Refinamento visual, mobile e microinterações | Pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | Pendente |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R03 aprovado em testes/build/serve locais, visual integrado pendente. R04–R08 implementados: R04 [d9aa3f2](https://github.com/chmoreira12/portfolio/commit/d9aa3f2e7afa6e38e5e3c7a54e8f1a9849409158) (Modelos e conteúdo JSON); R05 [9f780f2](https://github.com/chmoreira12/portfolio/commit/9f780f25c5fa31e4366d415018270fe47e58d528) (Navbar responsiva); R06 [e596e13](https://github.com/chmoreira12/portfolio/commit/e596e130827e8fdb63af9b867d65d52038386459) (Hero); R07 [1fc1988](https://github.com/chmoreira12/portfolio/commit/1fc1988581456bcd8e1b636c1443b2338bd56d81) (Sobre); R08 [6170dd5](https://github.com/chmoreira12/portfolio/commit/6170dd5effc994e2ea710e8571bd94880ee4dc83) (Habilidades). Sincronizar clone e validar testes (5 esperados), build, interface, menu e habilidades. Após validação, implementar R09–R12. Sem deploy.

## Pendências externas
- Adicionar foto original ao projeto local.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Hospedagem inicial escolhida: Cloudflare Workers Static Assets + Workers Builds; preview develop e produção main em R17. DigitalOcean alternativa. Definir domínio, confirmar custos/limites/termos e autorizar deploy somente após aprovação visual. Ver PROJECT.md.

## Atualização
A cada checkpoint, o ChatGPT implementa e commita código, e o proprietário sincroniza e valida. O ChatGPT registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.
