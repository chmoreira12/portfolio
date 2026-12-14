# Roadmap

Estado atual: R01 e R02 concluídos, ambiente Angular/Tailwind/Lucide validado localmente e commits remotos conferidos. M01 concluído. A V1 completa permanece a meta; desde R03A, ChatGPT implementa diretamente no GitHub e o proprietário valida localmente. O [ROTEIRO.md](ROTEIRO.md) detalha os checkpoints Rxx; o [HANDOFF.md](HANDOFF.md) define a mentoria e a sincronização. O ChatGPT commita código e documentação; o proprietário sincroniza e valida antes de avançar. A avaliação visual final ocorre após a V1, com validações intermediárias.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Concluído — R01 e R02 |
| M02 | Tokens, tipografia, componentes reutilizáveis | R03 técnico aprovado; R04 implementado, validação integrada pendente |
| M03 | Navbar, hero, foto profissional | Implementado R05–R06; foto e validação pendentes |
| M04 | Sobre e habilidades interativas | Implementado R07–R08; validação pendente |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | R09–R10 implementados; validação pendente |
| M06 | Experiência, formação e projetos profissionais | R11 implementado; validação pendente |
| M07 | Contato fictício, rodapé e preparação PT-BR/EN | R12 implementado em PT-BR; EN opcional adiado; validação pendente |
| M08 | Refinamento visual, mobile e microinterações | Pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | Pendente |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R03 técnico aprovado; feedback positivo R04–R08 sem logs novos. R09–R12 implementados: R09 [d4163c9](https://github.com/chmoreira12/portfolio/commit/d4163c920875b07a40c373b9534e90fd0e50153b) (Vitrine); R10 [5d8ad6a](https://github.com/chmoreira12/portfolio/commit/5d8ad6a0afca69b4e052386bf72d2addfa1ac609) (Animações); R11 [57b7d38](https://github.com/chmoreira12/portfolio/commit/57b7d38b752123d404e9c720cf5cce609df7a4ab) (Experiência e formação); R12 [4916652](https://github.com/chmoreira12/portfolio/commit/4916652979c62ca2cf419b5bdeb916de54c6267b) (Contato e rodapé). Validar R04–R12 integrados: git pull --ff-only origin main com árvore limpa, npm test -- --watch=false (8 esperados), npm run build, npm start; verificar interface desktop/mobile. Próximo R13–R15. Sem deploy.

## Pendências externas
- Adicionar foto original ao projeto local.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Hospedagem inicial escolhida: Cloudflare Workers Static Assets + Workers Builds; preview develop e produção main em R17. DigitalOcean alternativa. Definir domínio, confirmar custos/limites/termos e autorizar deploy somente após aprovação visual. Ver PROJECT.md.

## Atualização
A cada checkpoint, o ChatGPT implementa e commita código, e o proprietário sincroniza e valida. O ChatGPT registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.
