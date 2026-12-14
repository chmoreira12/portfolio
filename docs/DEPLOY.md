# Preparação da publicação (R16/R17)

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
