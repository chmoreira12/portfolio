# Roadmap

Estado atual: R00–R15 implementados; R03 técnico aprovado, R04–R15 aguardam validação integrada. V1 em avaliação, sem deploy. O ChatGPT implementa código e documentação; o proprietário sincroniza e valida. Ver ROTEIRO, HANDOFF e CONTEXT.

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
| M08 | Refinamento visual, mobile e microinterações | R13 implementado; validação visual pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | R14–R15 implementados; execução local pendente |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R00–R15 implementados; R13 [0272d37](https://github.com/chmoreira12/portfolio/commit/0272d3775d700bf34fc18555e1805278a1f64d78); R14 [47b4464](https://github.com/chmoreira12/portfolio/commit/47b4464d0aa8d447f5744d22276e67377fecdf84); R15 [1d969ab](https://github.com/chmoreira12/portfolio/commit/1d969ab9ccc6eae94e23906bb0c7134307b4d999). R03 último teste/build local comprovado. Sincronizar e executar npm run validate (5 assets, 12 testes e build esperados), npm start; validar interface. R16 avaliação/aprovação após evidências. R17 depende de autorização explícita, sem deploy até então.

## Pendências externas
- Adicionar foto original ao projeto local.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Hospedagem inicial escolhida: Cloudflare Workers Static Assets + Workers Builds; preview develop e produção main em R17. DigitalOcean alternativa. Definir domínio, confirmar custos/limites/termos e autorizar deploy somente após aprovação visual. Ver PROJECT.md.

## Atualização
A cada checkpoint, o ChatGPT implementa e commita código, e o proprietário sincroniza e valida. O ChatGPT registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.
