# Design system — direção inicial

Estado: V1 publicada; direção inicial abaixo preservada como referência. R16 unificou Sobre/Habilidades e R17A ativou os contatos autorizados. Retrato original em public/images/profile/carlos.webp. Não alterar identidade aprovada sem solicitação.

## Intenção
Clean, sofisticado, escuro, tranquilo e profissional. Poucas cores, espaços generosos, hierarquia tipográfica, movimentos discretos. Evitar neon, gradientes agressivos, excesso de cards, efeitos chamativos, barras de proficiência e aparência de template genérico. Referências fornecidas: https://yudiganeko.com/ e https://matheusmadureira.com/ (inspiração, não copiar layout, textos ou assets).

## Tokens iniciais (proposta refinável)
| Token | Valor | Uso |
| --- | --- | --- |
| --color-background | #0C1015 | Fundo |
| --color-surface | #151B23 | Superfícies |
| --color-border | #28323D | Bordas decorativas |
| --color-primary | #91B0BD | Azul acinzentado suave |
| --color-text | #E8EDF2 | Texto principal |
| --color-text-muted | #9DA9B6 | Texto secundário |

Inter (preferir fonte local ou fallback system-ui, sem depender de CDN); pesos 400, 500, 600, 700. Escala de espaçamento sugerida 4/8/12/16/24/32/48/64/96 px; raios 6/12/20 px. Largura de conteúdo sugerida 1120–1280 px. Usar clamp quando adequado. Confirmar contrastes reais, inclusive foco e bordas de controles; não usar bordas decorativas como única indicação de estado.

## Layout
- Hero editorial com texto à esquerda e foto à direita, em formato retangular maior, sem moldura circular. Preservar fisionomia e imagem, usar crop responsivo e degradê suave apenas na composição CSS. Em mobile, empilhar com foco adequado. Foto oficial já selecionada na conversa, ainda não anexada ao repo: arquivo original 'ChatGPT Image 22 de jul. de 2026, 21_44_27.webp'; destino sugerido public/images/profile/carlos.webp. Se ausente, usar placeholder neutro temporário; nunca gerar retrato substituto como se fosse o proprietário.
- Navbar enxuta com âncoras internas e menu mobile acessível; indicador de seção ativa opcional.
- Skills por categorias interativas, com uma área selecionada e conteúdo acessível sem mouse. Evitar esconder informação importante em tooltips.
- Projetos: cards com imagem conceitual local e bloco de texto que se eleva sobre a imagem no hover, por exemplo translateY(-8px) a (-14px), sombra sutil e escala moderada da imagem (até 1.04), duração 220–320ms. Sem links nos cards; não usar cursor de link nem falsa affordance de botão. Texto, descrição e status sempre legíveis, também em telas touch. Não depender de hover para acessar conteúdo.
- Experiência em timeline visual, formação objetiva e contato com dados autorizados.
- Ilustrações podem ser SVGs locais originais representando interfaces conceituais (portal corporativo, marketplace local e gestão de licitações), identificadas como ilustrativas. Substituir por capturas reais quando autorizadas e disponíveis.

## Interação e acessibilidade
Animações via CSS e APIs nativas quando necessárias, sem biblioteca pesada. Entrada discreta, navegação suave, feedback de foco, menu funcional, categorias exploráveis e eventualmente indicador de rolagem. Suportar prefers-reduced-motion (desativar movimentos não essenciais), teclado, foco visível, semântica e alt. Evitar animações que bloqueiem conteúdo, layout shifts, parallax intenso ou rolagem forçada. Testar mobile, tablet e desktop (sugestão: 360, 768, 1024, 1440 px). Carregar imagens abaixo da dobra de forma eficiente; priorizar a imagem do hero. Ajustes após avaliação visual do proprietário.

## Implementação inicial R03 (validação técnica aprovada)
Tokens do proprietário em src/styles/_tokens.scss; estilos base em _base.scss; padrões reutilizáveis em _layout.scss, agregados por src/styles.scss. Container de 1200px, margens responsivas, títulos fluidos e redução de movimento. Inter declarada com fallback system-ui, sem fonte externa; arquivo da fonte ainda não fornecido. A composição inicial do App demonstra o tema; hero definitivo, foto, navegação e conteúdo tipado são etapas seguintes. Validar contraste visual e teclado antes do aceite.

R05–R08: cabeçalho sticky, hero editorial, imagem placeholder local, sobre em duas colunas e categorias de habilidades selecionáveis por botão. Layout responsivo em SCSS, usando tokens. Foto original e avaliação visual integrada pendentes; não confundir placeholder com foto real. Sem CDN de fontes.

R09–R12: ilustrações vetoriais conceituais locais com legenda, cards em grid de 3/2/1 colunas, conteúdo elevado 12px e imagem escalada 1,035 no hover com ponteiro fino e movimento permitido. Nenhuma informação depende de hover. Timeline, formação em painéis, contato demonstrativo sem ação e footer com retorno ao início. Navbar mobile até 960px. Validação visual e contraste finais pendentes.

R13–R14: container com calc e max-width, títulos balanceados, ajustes hero/menu/skills para mobile, controles de navegação com 44px mínimos, Escape devolve foco ao botão e seleção de âncora do menu aberto transfere foco à seção. Contraste calculado dos tokens de texto/acento sobre superfícies sólidas: 7,24 a 16,20:1. Não representa auditoria de todos os estados, imagens ou dispositivos. Validar visualmente antes do aceite.

R16: foto original integrada em public/images/profile/carlos.webp; hash do blob remoto coincide com original. Validar corte responsivo (object-fit: cover) e enquadramento localmente antes do aceite final.

## Refinamento R16A–C
Marca CH. MOREIRA (ponto #77B8DC), favicon CH, hero CARLOS HENRIQUE. Acento azul para marca e seleção; paleta original preservada. Retrato maior até 576px, degradê somente via CSS, proporção 3:4 em mobile preserva toda a foto; desktop 4:5. Sobre, skills e formação usam lift-surface, tokens de superfície/borda hover e sombra azul discreta; apenas item sob cursor, sem falsa ação ou informação oculta. Movimento condicionado a pointer fine e prefers-reduced-motion. Preview estático do hero sem overflow em 360, 390, 768, 1024 e 1440px; avaliação Angular completa pendente.

R16D [22b571c](https://github.com/chmoreira12/portfolio/commit/22b571cd2d53385851f4f56834193db221578c4c): a pedido do proprietário, retrato ligeiramente ampliado no desktop (grade 1:1,15; máximo 38rem/608px, antes 36rem), degradê somente na base; proporção, enquadramento e regras mobile preservados. Sem alteração do arquivo original. Revisão estática; validação local pendente.

R16E [9cd0495](https://github.com/chmoreira12/portfolio/commit/9cd0495c0ac2efa881cc7de19d8c334cdf599a94): a pedido do proprietário, sobre mim e habilidades unificados logo após o hero; texto fornecido pelo proprietário reproduzido integralmente no JSON, foco backend Java/Spring Boot, REST, microsserviços, Kafka, Docker e Kubernetes. Hero permanece Full Stack conforme decisão anterior; nenhuma alteração de experiência. Navbar tem cinco destinos, âncora #habilidades preservada dentro de #sobre; seções seguintes renumeradas. Removido componente About e princípios antigos (histórico preservado). 34 habilidades em seis categorias; 31 SVGs distintos, 22 do Devicon na revisão 32fe1d3b3f36ad11f90ab94f7db59738139c2bf6, 9 símbolos próprios; fonte, licença MIT e aviso de marcas em public/images/skills. Spring compartilha marca, Linux versão plain; GitHub/Kafka/Linux adaptados via filtro CSS; ícones decorativos com alt vazio e nomes visíveis. Cards compactos, grade 4/3/2 colunas, menu lateral vira grade acima no mobile, lift e glow individuais, ampliação discreta do ícone respeita redução de movimento. Sem novas dependências ou recursos externos em runtime.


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
