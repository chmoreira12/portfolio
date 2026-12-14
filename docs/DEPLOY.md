# Preparação da publicação (R16/R17)

Revisão: 2026-12-14. **Plano, não configuração ativa.** Sem Worker, DNS, domínio ou deploy criados. R00–R15: proprietário relatou validação integrada aprovada; detalhes dos logs não recebidos.

## Gate de release
1. Foto original integrada em public/images/profile/carlos.webp; JSON atualizado. Confirmar renderização e enquadramento após sincronização.
2. Revisar nome, dados profissionais (datas/formação), contato/links públicos autorizados; manter métricas e nomes de projetos institucionais não autorizados fora da aplicação. Currículo público é opcional. Não divulgar o endereço demonstrativo como real.
3. Executar npm run validate e conferir saída estática: `test -f dist/portfolio/browser/index.html`. Verificar desktop/mobile, console, menu e teclado.
4. Proprietário aprova visual e autoriza explicitamente deploy. Noindex não protege acesso; manter durante avaliação. Planejar indexação e proteção de previews conforme necessidade.

## R17 — sequência proposta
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
