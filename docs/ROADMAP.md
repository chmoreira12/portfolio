# Roadmap

Estado atual: V1 publicada em https://chmoreira.dev/ em 14/12/2026. R00–R17 concluídos para publicação; CI/CD do PR #2 aprovados, Search Console verificado, sitemap reconhecido e solicitação de indexação aceita. Indexação efetiva pendente.

| Marco | Escopo | Estado |
| --- | --- | --- |
| M00 | Documentação inicial e contexto | Concluído — documentação e roteiro no Git |
| M01 | Angular, TypeScript, Tailwind, SCSS, Lucide, scripts e Git | Concluído — R01 e R02 |
| M02 | Tokens, tipografia, componentes reutilizáveis | R03–R04 técnico aprovado conforme relato |
| M03 | Navbar, hero, foto profissional | R05–R06 técnico aprovado; foto definitiva integrada; revisar enquadramento |
| M04 | Sobre e habilidades interativas | R07–R08 técnico aprovado conforme relato |
| M05 | Vitrine com Portal do Colaborador, LagoaService, BidManager, ilustrações e hover | R09–R10 técnico aprovado conforme relato |
| M06 | Experiência, formação e projetos profissionais | R11 técnico aprovado; revisar conteúdo público |
| M07 | Contatos, currículo, WhatsApp, rodapé e PT-BR/EN | R17A implementado e aprovado visualmente; EN opcional adiado |
| M08 | Refinamento visual, mobile e microinterações | R16 aprovado visualmente pelo proprietário |
| M09 | Build, testes, acessibilidade, SEO e performance | R17B validado (18 testes, build e check:build aprovados) |
| M10 | Publicação, domínio, custo real e validação comercial | Publicação e domínio concluídos; custos/validação comercial não aferidos |

## Próxima execução
Manutenção da V1 por develop/PR; acompanhar indexação efetiva no Search Console. Próximo projeto separado: Portal do Colaborador, depois LagoaService. Não iniciar produto comercial automaticamente.

## Pendências externas
- Acompanhar indexação efetiva e revisar métricas após dados reais.
- Verificar headers HTTP em produção/alternativos/previews e filtros de docs; rollback e Lighthouse ainda não testados.
- EN opcional adiado; atualização de cards após releases reais.
- Custos/renovação do domínio e termos comerciais não aferidos.

## Atualização
A cada checkpoint, o ChatGPT implementa e commita código, e o proprietário sincroniza e valida. O ChatGPT registra o diário de implementação e estado, data, evidência (commit, comando/teste) e pendências em CONTEXT.md, por meio de commits docs separados. Sincronizar clone antes de avançar conforme HANDOFF. Registrar também pausas dentro de uma etapa em CONTEXT. Não marcar concluído por intenção. Após feedback, registrar mudanças de escopo e nova prioridade.

R16D [22b571c](https://github.com/chmoreira12/portfolio/commit/22b571cd2d53385851f4f56834193db221578c4c): a pedido do proprietário, retrato ligeiramente ampliado no desktop (grade 1:1,15; máximo 38rem/608px, antes 36rem), degradê somente na base; proporção, enquadramento e regras mobile preservados. Sem alteração do arquivo original. Revisão estática; validação local pendente.

### R17A — contatos profissionais (implementação parcial)
- Commit `a38d1f2`: contatos autorizados no JSON; mailto e links HTTPS para LinkedIn e GitHub; perfis abrem em nova aba com noopener/noreferrer. Cards responsivos; título “Vamos conversar.”. Retirado contato demonstrativo. Nenhum telefone acrescentado à seção.
- Currículo: proprietário enviou CH FULLSTACK (1).pdf e autorizou avançar. Arquivo binário não transferido pela integração nesta sessão. Botão de download preparado e oculto enquanto contact.resume não estiver configurado. Próximo passo: adicionar PDF original em public/curriculo.pdf; após verificar o arquivo, definir contact.resume como curriculo.pdf. Não publicar PDF diferente, nem inventar URL.
- Ajustados testes de contatos, destinos permitidos e imagens decorativas. 37 recursos atuais encontrados na árvore Git; 16 testes previstos, execução Angular pendente. Com PDF configurado, 38 recursos previstos.
- R16 aprovado visualmente pelo proprietário. Ajustes finais: `3529ded` hero com Microsserviços, `85bb8da` resumo Full Stack com largura total e justificação, `8409180` experiência “Mais de 5 anos de experiência.”, `1795d0a` “Projetos em destaque”.
- Sem deploy, alterações de SEO ou configuração de infraestrutura. Próximo: concluir currículo, validar versão final e preparar R17B; Cloudflare somente com autorização.

### R17A — contatos e currículo concluídos no código
- PDF original enviado pelo proprietário no commit `cc798c5`, integrado por `3ce7f2b`: renomeado de public/CH FULLSTACK (1).pdf para public/curriculo.pdf, mesmo blob ac3fcdfdd406ccc910a10ecac08b91575fbd18db (67.166 bytes), sem edição do conteúdo. contact.resume configurado; botão Baixar currículo (PDF) habilitado.
- Verificação estática: 38 recursos locais referenciados existentes e não vazios na árvore Git. Aguardam npm run validate (16 testes previstos), teste de download no navegador e aceite técnico. R17B: SEO e qualidade final. Sem deploy.

### R17A — refinamento de contato e segurança
- Commit `ff19cfb`: botão WhatsApp fixo, canto inferior direito, responsivo, mensagem pré-preenchida, número do currículo autorizado pelo proprietário, link wa.me gerado a partir do JSON e encodeURIComponent. Ícone SVG próprio, verde com contraste escuro, tooltip no hover/foco, movimento reduzido respeitado, sem scripts de terceiros. Número público no link; mensagem só enviada pelo visitante se ele confirmar no WhatsApp.
- Categoria Segurança após Arquitetura; Spring Security e JWT movidos de Backend, Autenticação e Controle de acesso acrescentados com base no currículo. Dois pictogramas SVG próprios. 36 habilidades, 7 categorias; 33 ícones distintos.
- Dois testes novos e lista de destinos permitidos atualizada. 40 recursos locais presentes e não vazios na árvore Git; 18 testes previstos. Execução Angular e conferência visual/WhatsApp no navegador pendentes. Sem deploy. Próxima etapa: R17B SEO e qualidade final.

### R17B — SEO e validação de saída estática (implementado; aceite pendente)
- Commit `8617f64`: title com nome/Full Stack Java e Angular; descrição de 146 caracteres; autor, Open Graph (tipo, locale, site_name, title, description), Twitter Card textual e JSON-LD ProfilePage/Person com dados já aprovados. Noscript com apresentação, e-mail e download do currículo. Metadados no HTML inicial, não dependem da execução do Angular.
- noindex, nofollow mantido no HTML da avaliação; não é controle de acesso, não protege o PDF nem arquivos do repositório público. Não bloquear crawl por robots.txt para que buscadores possam ler noindex. Em produção, definir origem HTTPS real, canonical, og:url, imagem de compartilhamento raster com URL absoluta, sitemap e política robots; manter previews não indexáveis, preferencialmente protegidos quando necessário. Considerar X-Robots-Tag: noindex específico para PDF público; decidir antes do deploy. Nenhuma URL de domínio inventada; não prometer ranking ou rich result.
- scripts/check-build.mjs usa jsdom já presente: confere dist/portfolio/browser/index.html, metadados e consistência do perfil, gate noindex, existência de 40 assets no build, assinatura PDF e bundles JS/CSS locais. npm run validate executa assets, 18 testes previstos, build e check:build. Sem dependências novas, sem alteração visual. Revisão remota estática: 40 assets da origem presentes e JSON-LD consistente. Testes/build reais pendentes.
- Próximo: proprietário sincroniza e executa npm run validate, confere visual, contatos, WhatsApp e download. R17C infraestrutura apenas após autorização específica; R17D release e validação HTTPS/indexação. Imagem/URL social e SEO de publicação dependem da origem definitiva. Sem deploy.

### R17B — validação integrada aprovada em 2026-12-14
- Evidência: proprietário forneceu a saída de npm run validate, com 1 arquivo de testes aprovado, 18/18 testes aprovados (21,87 s), build concluído em 6,484 s e check:build OK (metadados, dados estruturados, noindex de avaliação, PDF, 40 recursos locais e 3 bundles referenciados).
- Build em dist/portfolio; saída estática dist/portfolio/browser confirmada pelo check:build. Bundle inicial main-TACDQ4TR.js 200,49 kB (transferência estimada 51,39 kB), styles-2G5GLOUW.css 8,57 kB (2,41 kB estimados); total 209,06 kB bruto, 53,80 kB transferência estimada. Abaixo do orçamento inicial de alerta de 500 kB; não corresponde ao peso de todos os assets nem a uma medição Lighthouse.
- R17B aprovado tecnicamente pelo log do proprietário. Próximo R17C: preparar infraestrutura Cloudflare Workers Static Assets e Workers Builds; confirmar autorização antes de provisionamento/conexão/deploy. Domínio, imagem social, canonical e indexação final pendentes. Nenhum deploy realizado.

## R17C/R17D — V1 publicada em 2026-12-14 (horário de Brasília)

- Produção: https://chmoreira.dev/; Worker `portfolio`, Cloudflare Workers Static Assets, integração Workers Builds com chmoreira12/portfolio. Domínio .dev comprado pelo proprietário na Cloudflare e associado ao domínio raiz, sem subdomínio; acesso HTTPS confirmado pelo proprietário. Custo da compra/renovação não informado.
- R17C: configuração inicial Wrangler e Node em `455a448e24f526eb9e429420ff55d31a676a3ce9`. Primeiro deploy em workers.dev confirmado pelos logs do proprietário: versão `4cc0038b-fed3-4452-a033-d3e5fa41554f`, build `e0e56a89-a2fc-4f58-b206-7b67b6a6642a`. Endereço alternativo https://portfolio.chmoreira12.workers.dev/. Wrangler fixado em 4.173.1 pelo PR [#1](https://github.com/chmoreira12/portfolio/pull/1), head `9377d1bb90e6ee12f27f2927c1fbcea9ac7ea3c7`, merge `6a8383902f27c1db56122c45961fd53112f817fd`; preview aprovado. O primeiro merge disparou o pipeline de produção automaticamente, conforme captura do painel.
- R17D: PR [#2](https://github.com/chmoreira12/portfolio/pull/2), head `2b279c9622ddcd4459b6bcbd5f33ef9d3402bf88`, incluiu custom_domain no Wrangler e política de SEO por branch. Preview Workers Builds concluído com sucesso (build `733f62e9-6e6a-4754-8992-949e39a1f6c6`); proprietário autorizou merge após CI e ChatGPT executou. Merge `ebda9cc4aeb12aab6fe236d87c131eca1ca7ca34`; check Workers Builds de produção concluído com sucesso, build `4aa7fded-2e5a-4b9e-a05f-1282cd51fcfc`, versão `1faeef56-2327-4aea-9920-e61bf0131be2`. Evidência GitHub consultada diretamente. Sem dependências novas ou alterações visuais no PR #2.
- Google Search Console: propriedade de domínio verificada via DNS/Cloudflare em 14/12; sitemap reconhecido na inspeção da URL. Teste em tempo real às 21:51 BRT mostrou URL disponível para o Google e um item válido de Página de perfil. Solicitação de indexação aceita às 21:52 BRT, fila prioritária. Evidência: capturas fornecidas pelo proprietário. Indexação efetiva e posicionamento não confirmados; não reenviar repetidamente. Preservar registro DNS de verificação.
- Limites da validação: não houve inspeção HTTP independente dos headers do PDF/hosts alternativos/previews, teste de rollback ou medição Lighthouse. A política no código e o build aprovado não substituem verificação HTTP. Os previews são públicos se não houver controle de acesso; noindex não torna conteúdo privado. Filtros de build documental configurados conforme painel, mas resultado do primeiro commit exclusivamente documental ainda precisa ser observado. Custo real/termos para negócio futuro não validados.
- V1 publicada e configuração de indexação concluída; manutenção incremental. Próximo projeto pessoal pretendido: Portal do Colaborador, depois LagoaService. Atualizar cards quando existirem releases reais; não inventar demos, links, métricas ou resultados.


### R18 — redesign baseado no portfólio Bruno Ribeiro (2026-12-15)
- Pedido explícito: substituir toda a direção visual pela do Bruno, mantendo a foto original do Carlos; Sobre/habilidades no lugar de Atuação, categorias acima das tecnologias com logos dinâmicas; Projetos dentro do painel escuro equivalente a Sobre; demais seções adaptadas.
- Implementação [b5736f6](https://github.com/chmoreira12/portfolio/commit/b5736f6b7b9ff3a20fe7b2e8f65f6fc3e5771885), baseada no CSS de chmoreira12/dr-bruno-ribeiro em 6f6fb13df0e0dbada4a310bd2e45383c8a7d2f96 (somente leitura). Grafite/aço/cinza mineral, hero de largura total com máscara lateral e inferior e foto acima do texto no mobile, navbar e footer no padrão Bruno.
- Seletores de habilidades em grade acima das logos e painel dinâmico, glow radial por posição do ponteiro e elevação individual; estados selecionado/foco e reduced motion. Projetos pessoais no painel escuro com ilustrações conceituais, status e tags existentes; experiência e formação em cards claros, contato em painel escuro. Mantidos JSON, foto, assets, links, currículo, WhatsApp flutuante, componentes Angular, lockfile, SEO e infraestrutura de release.
- 20 testes Angular previstos (18 existentes + 2 sobre hero/painel/ordem e iluminação), além dos checks e testes de release existentes. Nenhum teste/build ou revisão visual independente executado nesta sessão. Próximo: homologação develop, conferir Workers Builds/preview e validar desktop/mobile (360, 390, 768, 1024, 1440 px); obter aceite explícito antes de merge para main. Produção permanece intacta.

### R18B — carrossel de tecnologias (15/12/2026)
- Conforme esboço do proprietário: 01 Atuação, Perfil profissional, descrição original em largura ampla, botões compactos de categorias e uma única faixa horizontal de cards, sem painel de fundo adicional ou subtítulos redundantes visíveis.
- Cards preservam os estilos e a iluminação radial do Bruno. Seis cards visíveis no desktop, quatro/três em larguras intermediárias e dois no mobile; setas laterais com estados de limite, scroll nativo por toque, snap e retorno ao início ao selecionar categoria. Logos, nomes, notas e dados existentes preservados; descrição de categoria disponível a tecnologias assistivas. Respeita redução de movimento.
- Código: f49962bad2b376b757ccaf2788aa330d60ff01cc. Adicionado teste de navegação, limites e reset de categoria; 21 testes Angular previstos. Execução e revisão visual pendentes. Atualização em develop / PR #4, sem merge para main ou publicação em produção.

### R18C — retorno ao padrão de cards (15/12/2026)
- Proprietário não aprovou o carrossel R18B e pediu voltar ao padrão visual mais próximo do Bruno. Restaurados os quatro arquivos de implementação/testes exatamente à revisão anterior ao carrossel (R18, fbea8ea1606a215c0fcf03ee81449dc131e29ba4). Grade responsiva, seleção de categorias, logos, iluminação e elevação preservadas; removidos setas, scroll horizontal e teste específico do carrossel. Demais seções e dados intactos.
- Código: e3d4cde8c1d83705c8f92b57b881f94a3040b17d. 20 testes Angular previstos; execução e aceite visual pendentes. Homologação develop/PR #4, sem merge para main. R18B permanece somente como histórico.

### R18D — altura e enquadramento do hero (15/12/2026)
- Pedido do proprietário: subir a foto e diminuir a altura da apresentação. Retrato original inspecionado e preservado. Ajuste exclusivamente CSS: object-position vertical de 0% para 34%, faixa de altura mínima desktop de 520–680px para 460–560px, espaçamento vertical e tipografia moderadamente reduzidos. Foto mobile de 300–470px para 270–400px, tablet de 480px para 400px. Degradês e conteúdo mantidos; altura real permanece flexível conforme conteúdo.
- Código: 0b5a5df9ace8b1d373506876abe5d087059c3c1f. Validação visual e testes pendentes; develop/PR #4, sem publicação em main.

### R18E — destaque de microsserviços e texto justificado (15/12/2026)
- A pedido do proprietário, apenas Microsserviços recebeu destaque na lista de tecnologias do hero (fundo azul acinzentado, texto escuro em negrito e brilho discreto); demais etiquetas intactas. Parágrafo de Sobre mim justificado, última linha alinhada à esquerda e hifenização automática.
- Código: 9d54ed966964402ff42e70c6008000ddea6208d6. Adicionado teste para verificar destaque exclusivo de Microsserviços; 21 testes Angular previstos. Validação local/visual pendente. Alterações em develop/PR #4, sem merge para main.

### R18F — largura integral do texto Sobre mim (15/12/2026)
- Proprietário esclareceu que o parágrafo deveria ocupar toda a largura útil da seção. Removidos os limites de 790px no cabeçalho e 680px no parágrafo exclusivamente em Sobre mim; mantidos texto justificado, margens responsivas do container e demais seções.
- Código: 41233fecfa3b57f0309abf109aaf20d2b3a0810e. Validação visual/local pendente; develop/PR #4, sem merge para main.

### R18G — correção da marca no cabeçalho (15/12/2026)
- Proprietário relatou logo superior esquerda desconfigurada. Identificada aplicação do grid do monograma Bruno sobre a marca CH. com ponto em elemento separado. Restaurado wordmark original CH. MOREIRA em uma linha, ponto azul, proporções e alinhamento originais, com regras locais no componente Navbar; navegação, menu mobile, favicon e demais seções preservados.
- Código: f9958ba2f79787c3916e6355cea67634e080b186. Revisão estática; testes/build e inspeção visual pendentes. Homologação develop/PR #4, sem merge para main.

### R18H — retrato maior e mais próximo do nome (15/12/2026)
- Após inspeção do print enviado pelo proprietário, ampliada a largura máxima do retrato no hero desktop de 840px para 1080px e de 65% para 74% da viewport. Com object-fit cover, a pessoa ganha escala e a imagem avança em direção ao texto. Posição vertical de 34% para 39%; tablet intermediário e mobile com recortes próprios para preservar o rosto. Máscara lateral, degradê inferior, altura da seção, textos e arquivo original mantidos.
- Código: 6af4c4141b54c9ab464a63cbb0f7e84634dd7af4. Resultado visual após alteração ainda não inspecionado; testes/build pendentes. Alteração em develop/PR #4, sem merge para main.

### R18I — favicon alinhado à marca (15/12/2026)
- Conforme referência visual do proprietário, favicon CH. com letras claras, ponto azul #77b8dc e fundo grafite. Atualizados SVG e ICO (16, 32 e 48px) com geometria equivalente; referência HTML versionada para reduzir cache antigo. Demais metadados e layout preservados.
- Código: bad9482084fa90be880b4c80f603dde870094043. Conferência visual no navegador e validação integrada pendentes. Alteração em develop/PR #4, sem merge para main.
