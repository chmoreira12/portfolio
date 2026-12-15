# Instruções para agentes (Codex e ChatGPT)

## Missão
Construir o portfólio profissional de Carlos Henrique da Silva Moreira, com posicionamento Full Stack e especialização no ecossistema Java/Spring Boot. A V1 foi publicada em 14/12/2026; preservar a aplicação Angular e sua infraestrutura de produção. Não publicar sem autorização.

## Antes de trabalhar
1. Ler este arquivo, [PROJECT](docs/PROJECT.md), [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md), [ROADMAP](docs/ROADMAP.md), [CONTEXT](docs/CONTEXT.md), [ROTEIRO](docs/ROTEIRO.md) e [HANDOFF](docs/HANDOFF.md).
2. Conferir branch, git status, histórico recente, arquivos e scripts existentes. Não sobrescrever alterações do proprietário.
3. Identificar a tarefa solicitada e o marco atual. O código e os resultados verificados prevalecem sobre status desatualizado; registrar divergências.
4. Respeitar decisões aprovadas e não expandir o escopo sem necessidade. Requisitos explícitos mais recentes do proprietário prevalecem; registrar mudanças na documentação.

## Regras técnicas
- Angular com componentes standalone, TypeScript estrito, Tailwind CSS e SCSS quando útil, animações CSS, Lucide Icons, conteúdo local tipado a partir de JSON. Usar versões estáveis e mutuamente compatíveis; registrar versões e requisitos de Node no README. Não migrar versões sem justificativa.
- Frontend estático, sem backend, banco, autenticação, CMS ou API obrigatória. Não usar React na implementação: React é uma competência a apresentar.
- Preferir componentes pequenos, sem duplicação, dados fora dos templates, tokens CSS centralizados e sem dependências supérfluas. Evitar arquitetura cerimonial.
- HTML semântico, navegação por teclado, foco visível, contraste adequado, textos alternativos, respeito a prefers-reduced-motion. Não depender exclusivamente de hover.
- PT-BR padrão; EN como segunda opção prevista. Se implementado, traduzir conteúdo, navegação e acessibilidade, sem mistura de idiomas.
- Não inventar experiências, tecnologias dominadas, links, métricas, datas ou resultados. Dados reais somente após autorização explícita. R17A autorizou e-mail, LinkedIn, GitHub, WhatsApp e currículo original; preservar conteúdo e não ampliar divulgação de dados institucionais restritos.
- Imagens locais, autorizadas ou ilustrações próprias; não hotlinkar. Identificar imagens conceituais e não simular screenshots reais. Preservar a foto de perfil original.
- Cards de projetos sem navegação externa nesta V1. Sem href="#" ou falsas ações; links internos para seções são permitidos. Links de contato expressamente aprovados em R17A e download local são permitidos; não adicionar outros links externos ativos nem formulário que finja enviar mensagens.
- Sem deploy, compra de domínio, serviços pagos ou publicação de dados sem autorização.

## Fluxo vigente após publicação (R17C/R17D)
- `main` é produção; `develop` é homologação. Antes de editar, verificar heads e divergências; avançar develop a partir de main apenas por fast-forward quando seguro. Nunca gravar código diretamente na main.
- Mudanças em develop, commits separados de código/documentação, PR para main; conferir check `Workers Builds: portfolio` no SHA exato, sem conflitos, e preview quando necessário. Merge commit, sem squash/rebase/force. Merge somente com autorização do proprietário (uma autorização condicional explícita vale após o CI aprovado). Sem autorização permanente inferida de PR anterior.
- Cloudflare publica main automaticamente; após merge conferir check de produção, versão e URL pública. Se CI falhar, corrigir em develop; se CD falhar, investigar sem declarar publicação bem-sucedida.
- Documentação isolada segue PR; filtros planejados excluem docs/*, README.md e AGENTS.md. Se não houver CI por exclusão, conferir diff exclusivamente documental e obter autorização de merge; ausência de check não é teste aprovado.
- Sem ações futuras em background implícitas. Não prometer indexação, SLA ou validação que não ocorreu. Ver [DEPLOY.md](docs/DEPLOY.md).

## Histórico — implementação direta durante a construção inicial (até R17C)
O proprietário autorizou explicitamente o ChatGPT a implementar código e documentação diretamente no repositório após seu commit R03A. Prioridade: concluir a V1 e publicar após aprovação; estudo aprofundado pelo histórico posteriormente. Sem Codex por padrão.
- ChatGPT implementa incrementos coerentes, revisa alterações e cria commits de código por checkpoint Rxx (ou subcheckpoint justificado), com documentação separada. Pode escrever na main durante a construção inicial, sem sobrescrever trabalho local. Não publicar nem ativar serviços sem autorização específica.
- Proprietário sincroniza o clone, executa testes/build e avalia a interface nos checkpoints indicados. Não exigir criação manual de cada arquivo; fornecer comandos objetivos de validação. Só considerar checkpoint concluído após evidências suficientes, distinguir implementação remota de validação local pendente.
- Antes de editar, conferir main e o último trabalho local enviado; evitar alterações simultâneas. Sem reset, squash, amend, rebase ou force-push. Preservar commits Rxx reais e lockfile.
- Registrar em ROTEIRO, CONTEXT e ROADMAP decisões, caminhos, SHAs reais, limitações, resultados de testes efetivamente executados e próximo passo. Não inventar validação. Quando não houver ambiente de execução, orientar testes locais e aguardar resultados.
- Após commits remotos, orientar git status e git pull --ff-only origin main quando limpo; resolver divergências sem perda. Agrupar etapas apenas quando coerentes e validadas. Ver HANDOFF.

## Comando de sincronização: “Atualiza o contexto”
Quando solicitado: ler a documentação, inclusive HANDOFF.md, ROTEIRO.md e diário de implementação, na revisão mais recente acessível; verificar repositório, commits, alterações locais disponíveis, scripts e evidências de validação; comparar o estado real com o roadmap; informar objetivo, concluído, pendente, decisões, bloqueios e próximo passo. Atualizar a documentação diretamente quando necessário, conforme autorização vigente, e retomar o próximo checkpoint registrado; avisar sobre commits remotos que precisem de sincronização. Não inventar acesso, execução ou progresso; não pressupor memória de conversas anteriores.
