# Projeto — Portfólio profissional

## Objetivo e escopo
Site pessoal de Carlos Henrique da Silva Moreira, em Lagoa Santa/MG, posicionado como Desenvolvedor Full Stack com foco em Java, Spring Boot e Angular. Também será uma demonstração da qualidade de sites que poderá desenvolver para outros profissionais. Modelo de negócio, preços, planos e automação comercial ficam fora do escopo até validar e publicar o próprio site.

V1: site completo para avaliação local, página principal única, responsiva, com navegação por seções. Sem backend, banco de dados, formulário funcional, autenticação ou links externos ativos. Dados de contato fictícios e sem ações que enviem mensagens. Não publicar nesta fase. Hospedagem e domínio serão avaliados depois (Cloudflare Pages é candidato, não decisão final).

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
Usar texto fictício claramente demonstrativo (ex.: contato@example.com, perfis “em breve”), sem links externos, telefone real, PDF do currículo ou informações pessoais desnecessárias. A ação de download só deve ser habilitada após receber o PDF autorizado para publicação. Não simular envio de formulário.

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
