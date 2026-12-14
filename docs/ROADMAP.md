# Roadmap

Estado atual: R00–R15 implementados e tecnicamente validados conforme relato anterior. R16A–C refinamento visual implementado, nova validação pendente; sem deploy. Ver CONTEXT, ROTEIRO e DEPLOY.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Concluído — R01 e R02 |
| M02 | Tokens, tipografia, componentes reutilizáveis | R03–R04 técnico aprovado conforme relato |
| M03 | Navbar, hero, foto profissional | R05–R06 técnico aprovado; foto definitiva integrada; revisar enquadramento |
| M04 | Sobre e habilidades interativas | R07–R08 técnico aprovado conforme relato |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | R09–R10 técnico aprovado conforme relato |
| M06 | Experiência, formação e projetos profissionais | R11 técnico aprovado; revisar conteúdo público |
| M07 | Contato fictício, rodapé e preparação PT-BR/EN | R12 técnico aprovado; contato definitivo pendente, EN opcional adiado |
| M08 | Refinamento visual, mobile e microinterações | R13 técnico aprovado; revisão visual final pendente |
| M09 | Build, testes, acessibilidade, SEO e performance | R14–R15 técnico aprovado conforme relato; auditoria visual/teclado não comprovada |
| M10 | Publicação, domínio, custo real e validação comercial | Futuro; somente após aprovação |

## Próxima execução
R16A–C: R16A [e39f4ab](https://github.com/chmoreira12/portfolio/commit/e39f4abe4cfbb54992d465a4ba64b8f69bb64326); R16B [d380a25](https://github.com/chmoreira12/portfolio/commit/d380a25f7819c02edba2eb78e7a5f6a0f4c11b72); R16C [af24f91](https://github.com/chmoreira12/portfolio/commit/af24f9105eab414f65c142830d1d298931f2d28a) e correção [8e56bf8](https://github.com/chmoreira12/portfolio/commit/8e56bf8d1c8eaa2e228923eec986cd9878d72eca). Sincronizar e executar npm run validate (14 testes esperados), npm start, revisar hero/mobile e hovers. Confirmar conteúdo e contatos; R17 somente com autorização explícita. Sem deploy.

## Pendências externas
- Confirmar visual do retrato original já integrado.
- Validar contatos e links antes de ativá-los; obter currículo autorizado para download.
- Confirmar autorização para divulgar projetos/métricas institucionais.
- Avaliar se tradução EN será incluída já na V1 ou no refinamento; manter estrutura preparada.
- Hospedagem inicial escolhida: Cloudflare Workers Static Assets + Workers Builds; preview develop e produção main em R17. DigitalOcean alternativa. Definir domínio, confirmar custos/limites/termos e autorizar deploy somente após aprovação visual. Ver PROJECT.md.

## Atualização
A cada checkpoint, o ChatGPT implementa e commita código, e o proprietário sincroniza e valida. O ChatGPT registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.

R16D [22b571c](https://github.com/chmoreira12/portfolio/commit/22b571cd2d53385851f4f56834193db221578c4c): a pedido do proprietário, retrato ligeiramente ampliado no desktop (grade 1:1,15; máximo 38rem/608px, antes 36rem), degradê somente na base; proporção, enquadramento e regras mobile preservados. Sem alteração do arquivo original. Revisão estática; validação local pendente.
