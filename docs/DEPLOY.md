# Publicação e operação — portfólio

Revisão: 2026-12-14. **Configuração ativa; V1 publicada.**

## R17C/R17D — V1 publicada em 2026-12-14 (horário de Brasília)

- Produção: https://chmoreira.dev/; Worker `portfolio`, Cloudflare Workers Static Assets, integração Workers Builds com chmoreira12/portfolio. Domínio .dev comprado pelo proprietário na Cloudflare e associado ao domínio raiz, sem subdomínio; acesso HTTPS confirmado pelo proprietário. Custo da compra/renovação não informado.
- R17C: configuração inicial Wrangler e Node em `455a448e24f526eb9e429420ff55d31a676a3ce9`. Primeiro deploy em workers.dev confirmado pelos logs do proprietário: versão `4cc0038b-fed3-4452-a033-d3e5fa41554f`, build `e0e56a89-a2fc-4f58-b206-7b67b6a6642a`. Endereço alternativo https://portfolio.chmoreira12.workers.dev/. Wrangler fixado em 4.173.1 pelo PR [#1](https://github.com/chmoreira12/portfolio/pull/1), head `9377d1bb90e6ee12f27f2927c1fbcea9ac7ea3c7`, merge `6a8383902f27c1db56122c45961fd53112f817fd`; preview aprovado. O primeiro merge disparou o pipeline de produção automaticamente, conforme captura do painel.
- R17D: PR [#2](https://github.com/chmoreira12/portfolio/pull/2), head `2b279c9622ddcd4459b6bcbd5f33ef9d3402bf88`, incluiu custom_domain no Wrangler e política de SEO por branch. Preview Workers Builds concluído com sucesso (build `733f62e9-6e6a-4754-8992-949e39a1f6c6`); proprietário autorizou merge após CI e ChatGPT executou. Merge `ebda9cc4aeb12aab6fe236d87c131eca1ca7ca34`; check Workers Builds de produção concluído com sucesso, build `4aa7fded-2e5a-4b9e-a05f-1282cd51fcfc`, versão `1faeef56-2327-4aea-9920-e61bf0131be2`. Evidência GitHub consultada diretamente. Sem dependências novas ou alterações visuais no PR #2.
- Google Search Console: propriedade de domínio verificada via DNS/Cloudflare em 14/12; sitemap reconhecido na inspeção da URL. Teste em tempo real às 21:51 BRT mostrou URL disponível para o Google e um item válido de Página de perfil. Solicitação de indexação aceita às 21:52 BRT, fila prioritária. Evidência: capturas fornecidas pelo proprietário. Indexação efetiva e posicionamento não confirmados; não reenviar repetidamente. Preservar registro DNS de verificação.
- Limites da validação: não houve inspeção HTTP independente dos headers do PDF/hosts alternativos/previews, teste de rollback ou medição Lighthouse. A política no código e o build aprovado não substituem verificação HTTP. Os previews são públicos se não houver controle de acesso; noindex não torna conteúdo privado. Filtros de build documental configurados conforme painel, mas resultado do primeiro commit exclusivamente documental ainda precisa ser observado. Custo real/termos para negócio futuro não validados.
- V1 publicada e configuração de indexação concluída; manutenção incremental. Próximo projeto pessoal pretendido: Portal do Colaborador, depois LagoaService. Atualizar cards quando existirem releases reais; não inventar demos, links, métricas ou resultados.

## Configuração operacional
| Item | Valor |
| --- | --- |
| Worker | portfolio |
| Repositório | chmoreira12/portfolio |
| Produção / preview | main / develop (previews de branches não produtivas) |
| Root | / |
| Node / npm | 24.18.1 / 11.16.0 (versões declaradas) |
| Wrangler | 4.173.1 (fixado) |
| Build | `npm ci && npm run validate` |
| Deploy | `npx wrangler deploy` |
| Preview | `npx wrangler preview` |
| Assets | dist/portfolio/browser |
| Domínio customizado | chmoreira.dev (custom_domain no wrangler.jsonc) |
| Build watch paths | include *, exclude docs/*, README.md, AGENTS.md (confirmar comportamento real) |

workers_dev e preview_urls habilitados no código. Não há backend Worker próprio. Nenhuma chave necessária no Git. SKIP_DEPENDENCY_INSTALL não foi configurado; não alterar sem necessidade.

## SEO e validação
`scripts/release-policy.mjs` habilita SEO de produção somente quando WORKERS_CI=1 e WORKERS_CI_BRANCH=main. `scripts/prepare-release.mjs` pós-processa HTML e gera robots.txt, _headers e sitemap.xml somente em produção (robots.txt e _headers também nos builds de avaliação). `scripts/release.test.mjs` inclui quatro testes de política; `scripts/check-build.mjs` valida a saída real. Retrato existente em WebP como imagem social. Política planejada de X-Robots-Tag para PDF/hosts alternativos; verificar headers efetivos antes de garantir exclusão.
```bash
npm ci
npm run validate
curl -fsSI https://chmoreira.dev/
curl -fsS https://chmoreira.dev/robots.txt
curl -fsS https://chmoreira.dev/sitemap.xml
curl -fsSI https://chmoreira.dev/curriculo.pdf
curl -fsSI https://portfolio.chmoreira12.workers.dev/
```
Conferir canonical e robots no HTML, headers dos hosts alternativos e de um preview real, download, navegação e console. Não bloquear rastreamento no robots.txt se o objetivo for permitir leitura do noindex. No Search Console, acompanhar a inspeção da URL e preservar o TXT de verificação.

## Manutenção e recuperação
- Alterar develop, validar CI/preview, abrir PR, obter autorização, merge para main e conferir CD. Se CI falhar, corrigir antes do merge. Se CD falhar, verificar logs e estado ativo.
- Para incidentes, identificar versão anterior conhecida e consultar Deployments/rollout no painel; avaliar rollback para versão aprovada, com autorização. Rollback não testado e não reverte automaticamente o Git ou DNS: reconciliar código por PR corretivo para evitar republicar defeito. Não usar versão anterior à configuração do domínio sem verificar impacto.
- Acompanhar consumo de builds e renovação do domínio. Não registrar tokens, credenciais ou TXT de verificação no repositório. Verificar custos e termos vigentes antes de atender clientes.

---

## Histórico de planejamento anterior à publicação (não usar como configuração vigente)

Revisão: 2026-12-14. **Plano, não configuração ativa.** Sem Worker, DNS, domínio ou deploy criados. R00–R15: proprietário relatou validação integrada aprovada; detalhes dos logs não recebidos.

## Gate de release
1. Foto original integrada em public/images/profile/carlos.webp; JSON atualizado. Confirmar renderização e enquadramento após sincronização.
2. Revisar nome, dados profissionais (datas/formação), contato/links públicos autorizados; manter métricas e nomes de projetos institucionais não autorizados fora da aplicação. Currículo público é opcional. Contatos definitivos e currículo original autorizados e integrados em R17A. Conferir conteúdo público e funcionamento dos links.
3. Executar npm run validate (40 recursos locais, 18 testes previstos, build e check:build) e conferir saída estática: `test -f dist/portfolio/browser/index.html`. Verificar desktop/mobile, console, menu e teclado.
4. Proprietário aprova visual e autoriza explicitamente deploy. Noindex não protege acesso; manter durante avaliação. Planejar indexação e proteção de previews conforme necessidade.

## R17C/R17D — sequência de infraestrutura proposta (planejamento anterior R17A–D abaixo; nenhuma configuração ativa)
- R17A: confirmar nome do Worker, diretório de build real e versões; criar config Wrangler e fixar versão compatível da CLI via devDependency/lockfile após autorização. Nenhum segredo no Git. Proposta de configuração, NÃO copiar como arquivo ativo antes de validar:
```json
{
  "name": "portfolio-carlos-moreira",
  "compatibility_date": "2026-12-14",
  "assets": {
    "directory": "./dist/portfolio/browser"
  }
}
```
Nome provisório a confirmar no painel; deve coincidir com o Worker. Sem script Worker e sem bindings desnecessários. Navegação atual por âncoras, sem rotas client-side adicionais; fallback SPA só se necessário. Testar localmente antes de conectar o GitHub.
- R17B: conectar somente este repositório público ao Workers Builds, plano Free inicialmente. Root do repo, produção main, habilitar previews de branches não produtivas (develop). Configurar Node 24.18.1 via NODE_VERSION ou arquivo de versão; packageManager já declara npm@11.16.0. Conferir versões nos logs. Para instalação reproduzível, definir SKIP_DEPENDENCY_INSTALL=1 e build command `npm ci && npm run validate`. Deploy command `npx wrangler deploy`; preview command `npx wrangler preview` após confirmar suporte na versão fixada. Nunca usar deploy de produção no preview. Atenção: conectar e salvar pode publicar imediatamente a main; executar somente após autorização e confirmação do conteúdo.
- R17C: build watch paths: include `*`; exclude `docs/*`, `README.md`, `AGENTS.md`; conferir exceções e testar com commit documental. Usar develop para homologação; previews podem ser acessíveis via URL, proteger quando necessário. Primeiro domínio workers.dev ou domínio próprio somente conforme aprovação do proprietário. Não comprar domínio automaticamente.
- R17D: confirmar HTTPS, status HTTP, assets, navegação, console, mobile, conteúdo público, título/descrição e indexação apropriada; validar pipeline de teste antes do deploy e comportamento em falha. Registrar URL e SHAs reais e procedimento de rollback para versão previamente aprovada.

## Custos e fontes consultadas
Em 2026-12-14, documentação oficial confirma requisições a assets estáticos gratuitas e ilimitadas, e 3.000 minutos mensais de Workers Builds no Free. Sujeitos a limites de plataforma e mudanças. Não há custo real medido. Não afirmar autorização contratual para o negócio comercial futuro; revisar termos antes de vender. Domínio .br e custos devem ser confirmados na contratação.

- Static assets: https://developers.cloudflare.com/workers/static-assets/binding/
- Billing: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Builds: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- Branches/previews: https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- Node/npm e instalação: https://developers.cloudflare.com/workers/ci-cd/builds/build-image/
- Watch paths: https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/
- Limites: https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/

R16A–C alterou identidade e acabamento; revalidar código e visual antes do gate de release. Nome de exibição Carlos Henrique Moreira. Não inferir domínio do e-mail chmoreira12.

R16E: perfil e habilidades unificados. Revalidar com npm run validate (37 recursos locais e 16 testes previstos) antes do aceite.

## SEO de release — R17B
### R17B — SEO e validação de saída estática (implementado; aceite pendente)
- Commit `8617f64`: title com nome/Full Stack Java e Angular; descrição de 146 caracteres; autor, Open Graph (tipo, locale, site_name, title, description), Twitter Card textual e JSON-LD ProfilePage/Person com dados já aprovados. Noscript com apresentação, e-mail e download do currículo. Metadados no HTML inicial, não dependem da execução do Angular.
- noindex, nofollow mantido no HTML da avaliação; não é controle de acesso, não protege o PDF nem arquivos do repositório público. Não bloquear crawl por robots.txt para que buscadores possam ler noindex. Em produção, definir origem HTTPS real, canonical, og:url, imagem de compartilhamento raster com URL absoluta, sitemap e política robots; manter previews não indexáveis, preferencialmente protegidos quando necessário. Considerar X-Robots-Tag: noindex específico para PDF público; decidir antes do deploy. Nenhuma URL de domínio inventada; não prometer ranking ou rich result.
- scripts/check-build.mjs usa jsdom já presente: confere dist/portfolio/browser/index.html, metadados e consistência do perfil, gate noindex, existência de 40 assets no build, assinatura PDF e bundles JS/CSS locais. npm run validate executa assets, 18 testes previstos, build e check:build. Sem dependências novas, sem alteração visual. Revisão remota estática: 40 assets da origem presentes e JSON-LD consistente. Testes/build reais pendentes.
- Próximo: proprietário sincroniza e executa npm run validate, confere visual, contatos, WhatsApp e download. R17C infraestrutura apenas após autorização específica; R17D release e validação HTTPS/indexação. Imagem/URL social e SEO de publicação dependem da origem definitiva. Sem deploy.

Referências oficiais: https://developers.google.com/search/docs/crawling-indexing/block-indexing ; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/appearance/structured-data/profile-page .

### R17B — validação integrada aprovada em 2026-12-14
- Evidência: proprietário forneceu a saída de npm run validate, com 1 arquivo de testes aprovado, 18/18 testes aprovados (21,87 s), build concluído em 6,484 s e check:build OK (metadados, dados estruturados, noindex de avaliação, PDF, 40 recursos locais e 3 bundles referenciados).
- Build em dist/portfolio; saída estática dist/portfolio/browser confirmada pelo check:build. Bundle inicial main-TACDQ4TR.js 200,49 kB (transferência estimada 51,39 kB), styles-2G5GLOUW.css 8,57 kB (2,41 kB estimados); total 209,06 kB bruto, 53,80 kB transferência estimada. Abaixo do orçamento inicial de alerta de 500 kB; não corresponde ao peso de todos os assets nem a uma medição Lighthouse.
- R17B aprovado tecnicamente pelo log do proprietário. Próximo R17C: preparar infraestrutura Cloudflare Workers Static Assets e Workers Builds; confirmar autorização antes de provisionamento/conexão/deploy. Domínio, imagem social, canonical e indexação final pendentes. Nenhum deploy realizado.
