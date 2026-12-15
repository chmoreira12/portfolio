# Projeto — Portfólio profissional

## Objetivo e escopo
Site pessoal de Carlos Henrique da Silva Moreira, em Lagoa Santa/MG, posicionado como Desenvolvedor Full Stack com foco em Java, Spring Boot e Angular. Também será uma demonstração da qualidade de sites que poderá desenvolver para outros profissionais. Implementação do produto comercial e automação de vendas ficam fora do escopo até validar e publicar o próprio site; estratégia inicial de hospedagem e hipótese comercial registradas abaixo.

V1 publicada em https://chmoreira.dev/ em 14/12/2026: página única responsiva, sem backend, banco, formulário funcional ou autenticação. Contatos, links externos de contato e currículo original autorizados em R17A; cards pessoais sem links falsos. Cloudflare Workers Static Assets + Workers Builds, main em produção e develop para previews. Ver DEPLOY.md.

## Estratégia de publicação — planejamento histórico anterior à execução de R17
O planejamento abaixo registra as premissas originais; a configuração ativa e evidências estão em DEPLOY.md. O domínio escolhido foi chmoreira.dev na Cloudflare, não .br; custo não informado.
- Primeira publicação será do portfólio pessoal, somente após aceite da V1 e autorização de deploy. Escolha: Cloudflare Workers com Static Assets e Workers Builds integrado ao GitHub, plano gratuito inicialmente. Não confundir Workers Builds (automação) com hospedagem dos assets. DigitalOcean permanece alternativa; Cloudflare Pages também é tecnicamente possível.
- Estratégia prevista: um projeto por site, main para produção; develop para homologação mediante preview nativo do mesmo Worker, sem duplicar projeto ou contratar domínio/servidor de homologação. Criar branches/configuração de deploy somente em R17; manter main durante construção inicial. Proteger previews quando houver dados não públicos.
- Pipeline prevista: push, instalação reprodutível, testes obrigatórios, build Angular e deploy apenas se sucesso. Confirmar diretório estático (previsto dist/portfolio/browser), versão Node, configuração Wrangler, filtros para commits exclusivamente documentais, rollback e DNS/HTTPS no R17.
- Planejamento discutido: Free Workers até 100 Workers por conta, 3.000 minutos de builds por mês compartilhados, arquivos estáticos sem cobrança por requisições; preview usa franquia de builds, não vaga adicional quando do mesmo Worker. Pages tem franquia distinta de 500 builds/mês. Números são premissas discutidas, revalidar documentação e condições vigentes antes de contratar/publicar; não garantem SLA, capacidade comercial ou preço futuro. Medir builds reais e monitorar franquia. Nenhuma conta, domínio ou hospedagem foi configurada.
- Domínio .br previsto via Registro.br: R$ 40/ano como premissa de planejamento, hospedagem estática R$ 0 dentro de franquias/condições; domínio concreto ainda não escolhido.
- Negócio futuro separado do portfólio pessoal: proprietário pretende criar um único modelo de portfólio para um nicho (advogados como exemplo inicial), personalizar por cliente e vender por cerca de R$ 450/ano, com domínio incluído. Sem backend/BD para este produto. Primeiro validar portfólio próprio; depois construir produto comercial separado. Não implementar funcionalidades comerciais agora. Premissa econômica não é garantia contratual: confirmar termos sobre sites gerenciados de terceiros e uso comercial antes de vender; não contornar bloqueios ou restrições. Se inadequado, avaliar DigitalOcean ou outro provedor. Não prometer hospedagem gratuita permanente.

## Stack aprovada
Angular, TypeScript, Tailwind CSS, SCSS para estilos específicos, animações CSS, Lucide Icons, JSON para dados locais, Git/GitHub. Não adicionar frameworks ou dependências sem motivo. Preferir build estático, sem servidor em produção. React aparece no conteúdo profissional, não na stack do site.

## Conteúdo inicial
Base: currículo fornecido pelo proprietário, originalmente voltado a backend. Reposicionar a apresentação sem inventar experiência. Sugestão de headline: Desenvolvedor Full Stack | Java, Spring Boot e Angular. Texto: desenvolvimento de aplicações corporativas, APIs, integrações e interfaces, com atenção à qualidade e à experiência do usuário.

### Habilidades
Exibir áreas com exploração interativa e tecnologias visíveis, sem porcentagens de domínio. As categorias são organização editorial, não certificação de proficiência.
- Backend: Java, Spring Boot, Spring MVC, Spring Data JPA, Hibernate, Spring Security, REST, JWT.
- Frontend: Angular, React, TypeScript, JavaScript, HTML5, CSS3. React deve aparecer; aprimoramento em andamento. Tailwind CSS pode aparecer como tecnologia aplicada ao portfólio quando implementado.
- Dados: PostgreSQL, MySQL, Flyway.
- Arquitetura e integração: microsserviços, Apache Kafka, mensageria assíncrona, arquitetura orientada a eventos, OpenAPI/Swagger, JSON.
- Qualidade e infraestrutura: JUnit 5, Mockito, Docker, Kubernetes, Linux, Git, GitHub.
- IA: integração de APIs e serviços de IA, IA generativa e aplicações multimodais com base nos projetos relatados.
Não apresentar Redis, CI/CD ou outros itens sugeridos anteriormente como experiência comprovada sem confirmação.

### Projetos pessoais (vitrine)
1. **Portal do Colaborador** — Em desenvolvimento. Plataforma de gestão corporativa voltada à centralização de informações de colaboradores e digitalização de processos internos. Stack prevista/conforme confirmação no projeto: Java, Spring Boot, Angular, PostgreSQL.
2. **LagoaService** — Planejado. Plataforma de descoberta de empresas e prestadores locais, com perfis comerciais, fotos, valores, avaliações, localização e contato. Monetização por anúncios é uma possibilidade futura, não funcionalidade entregue.
3. **BidManager** — Planejado; nome provisório. Sistema para apoiar empresas na organização e acompanhamento de licitações, oportunidades, documentação e prazos.
Cada projeto deve ter ilustração original ou licenciada, descrição breve, status honesto e efeito de elevação do bloco de conteúdo sobre a imagem ao passar o cursor. Não estabelecer links ou navegação ao clicar nos cards. Não sugerir que projetos planejados estão disponíveis.

### Experiência profissional
Força Aérea Brasileira — Instituto de Educação a Distância (IEAD). Desenvolvedor de Software, jul/2021–atual segundo currículo fornecido. Evitar número fixo de anos que fique desatualizado. Atuação em aplicações Java/Spring Boot, APIs REST/OpenAPI, regras de negócio, JPA/Hibernate, PostgreSQL/MySQL/Flyway, JWT/Spring Security, testes JUnit/Mockito, Docker, liderança técnica e integração de IA.
O currículo relata sistemas que atendem cerca de 80 mil usuários em mais de 30 organizações militares. Só publicar métricas, nomes de sistemas, imagens ou detalhes institucionais após validação de autorização pelo proprietário.

Projetos profissionais, separados dos pessoais:
- IEAD System — gestão de fluxos pedagógicos, Java, Spring Boot, React e Docker; concepção e liderança técnica.
- Santos Dumont — experiência interativa com voz, imagem e IA; Node.js, React e TypeScript.
- Tutor Virtual — assistente institucional para dúvidas de alunos e equipe pedagógica.
- Sistemas de Monitoramento — monitoramento de sistemas do IEAD.
Usar conteúdo genérico na V1 se houver dúvida de autorização; manter detalhes pendentes fora do conteúdo público.

### Formação (conforme currículo)
- Bacharelado em Engenharia de Software — em andamento, Faculdade de Tecnologia e Ciências do Norte do Paraná.
- Tecnólogo em Análise e Desenvolvimento de Sistemas — concluído, mesma instituição.
- Especialista em Sistemas de Informação — concluído, Escola de Especialistas da Aeronáutica.
- Técnico em Informática — concluído, Instituto Educacional Renascer Belford Roxo.

### Contato e currículo
R17A substituiu placeholders pelos contatos, WhatsApp e PDF original expressamente autorizados. Não ampliar divulgação sem autorização nem simular envio de formulário.

## Seções
Navbar fixa/discreta com âncoras internas; hero com nome, título, breve apresentação e foto; sobre; habilidades interativas; vitrine dos três projetos; experiência e projetos profissionais (com restrições de divulgação); formação; contato; rodapé. PT-BR padrão e possibilidade de EN prevista. Sem blog nesta V1.

## Arquitetura proposta
public/images/profile e public/images/projects para mídia; src/app/data para JSON; modelos TypeScript; shared/components para componentes reutilizáveis; layout/navbar e footer; features por seção; pages/home para composição; estilos globais e tokens em src/styles ou estrutura equivalente. Criar apenas arquivos necessários. Não exigir backend ou roteamento complexo para uma única página. Preparar metadados, título e descrição, sem indexação pública durante avaliação privada; rever na publicação.

## Aceite da V1
- Executa localmente e build de produção passa.
- Apresentação Full Stack, imagem e três projetos conforme escopo, status claros.
- Layout escuro, limpo, sofisticado e responsivo, sem excesso de cores.
- Habilidades exploráveis; hover de conteúdo nos projetos com alternativa acessível para toque/teclado.
- Sem links externos ativos ou dados de contato reais; sem publicação.
- Componentização, conteúdo e tema separados, sem dependências desnecessárias.
- Registrar testes efetivamente realizados, eventuais placeholders e pendências. Proprietário avalia o resultado antes da próxima versão.

## Ajuste visual solicitado no R16
Nome profissional de exibição: Carlos Henrique Moreira; marca CH. MOREIRA com ponto azul, favicon CH, hero CARLOS HENRIQUE. Retrato ampliado, degradê CSS e tratamento responsivo; brilho/elevação individuais em sobre, habilidades e formação. Contato continua demonstrativo até confirmação do endereço completo e autorização. Sem alteração do escopo funcional ou autorização de deploy.

R16E [9cd0495](https://github.com/chmoreira12/portfolio/commit/9cd0495c0ac2efa881cc7de19d8c334cdf599a94): a pedido do proprietário, sobre mim e habilidades unificados logo após o hero; texto fornecido pelo proprietário reproduzido integralmente no JSON, foco backend Java/Spring Boot, REST, microsserviços, Kafka, Docker e Kubernetes. Hero permanece Full Stack conforme decisão anterior; nenhuma alteração de experiência. Navbar tem cinco destinos, âncora #habilidades preservada dentro de #sobre; seções seguintes renumeradas. Removido componente About e princípios antigos (histórico preservado). 34 habilidades em seis categorias; 31 SVGs distintos, 22 do Devicon na revisão 32fe1d3b3f36ad11f90ab94f7db59738139c2bf6, 9 símbolos próprios; fonte, licença MIT e aviso de marcas em public/images/skills. Spring compartilha marca, Linux versão plain; GitHub/Kafka/Linux adaptados via filtro CSS; ícones decorativos com alt vazio e nomes visíveis. Cards compactos, grade 4/3/2 colunas, menu lateral vira grade acima no mobile, lift e glow individuais, ampliação discreta do ícone respeita redução de movimento. Sem novas dependências ou recursos externos em runtime.


### R18 — redesign baseado no portfólio Bruno Ribeiro (2026-12-15)
- Pedido explícito: substituir toda a direção visual pela do Bruno, mantendo a foto original do Carlos; Sobre/habilidades no lugar de Atuação, categorias acima das tecnologias com logos dinâmicas; Projetos dentro do painel escuro equivalente a Sobre; demais seções adaptadas.
- Implementação [b5736f6](https://github.com/chmoreira12/portfolio/commit/b5736f6b7b9ff3a20fe7b2e8f65f6fc3e5771885), baseada no CSS de chmoreira12/dr-bruno-ribeiro em 6f6fb13df0e0dbada4a310bd2e45383c8a7d2f96 (somente leitura). Grafite/aço/cinza mineral, hero de largura total com máscara lateral e inferior e foto acima do texto no mobile, navbar e footer no padrão Bruno.
- Seletores de habilidades em grade acima das logos e painel dinâmico, glow radial por posição do ponteiro e elevação individual; estados selecionado/foco e reduced motion. Projetos pessoais no painel escuro com ilustrações conceituais, status e tags existentes; experiência e formação em cards claros, contato em painel escuro. Mantidos JSON, foto, assets, links, currículo, WhatsApp flutuante, componentes Angular, lockfile, SEO e infraestrutura de release.
- 20 testes Angular previstos (18 existentes + 2 sobre hero/painel/ordem e iluminação), além dos checks e testes de release existentes. Nenhum teste/build ou revisão visual independente executado nesta sessão. Próximo: homologação develop, conferir Workers Builds/preview e validar desktop/mobile (360, 390, 768, 1024, 1440 px); obter aceite explícito antes de merge para main. Produção permanece intacta.
