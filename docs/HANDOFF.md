# Guia de retomada — portfólio

Última atualização: 2026-12-14.
Repositório público: https://github.com/chmoreira12/portfolio
Produção: https://chmoreira.dev/ (main). Homologação: develop.

## Método vigente
V1 publicada. ChatGPT autorizado a implementar diretamente no GitHub desde R03A; agora trabalhar em develop e PR. O proprietário autoriza cada publicação; validar CI no SHA exato antes de merge e CD depois. A autorização condicional para PR #2 foi cumprida, não implica autorização permanente.

## Retomada
1. Ler AGENTS.md, CONTEXT.md, ROTEIRO.md, ROADMAP.md, PROJECT.md, DESIGN-SYSTEM.md, DEPLOY.md e README.md; conferir heads, histórico, PRs e checks no GitHub.
2. Distinguir código remoto, evidência local, testes no pipeline, validação HTTP e tarefas planejadas. Não reiniciar o projeto.
3. Implementar apenas o pedido, em develop, mantendo commits de código e docs separados; revisar diff, criar PR, conferir CI e preview. Obter autorização do merge; conferir CD após merge.
4. Registrar SHAs reais, resultados e pendências. Noindex não controla acesso; não publicar segredos ou dados novos não autorizados.
5. Se CI/CD falhar, não declarar sucesso. Corrigir por novos commits, sem reescrever histórico.

## Sincronização segura
Com árvore local limpa:
```bash
git status
git fetch origin
git switch main
git merge --ff-only origin/main
git switch develop
git merge --ff-only origin/develop
```
Se develop ainda não existir localmente, usar `git switch --track origin/develop`. Para novo trabalho, conferir comparação entre main e develop e avançar develop por fast-forward de origin/main somente se não houver divergências; push de código dispara preview. Não executar merge destrutivo, reset, rebase, squash, amend, stash ou force-push automaticamente. Se houver trabalho local não enviado ou divergência, preservar e reconciliar. O ChatGPT não verifica árvore local sem evidência do proprietário.

## Validação
`npm ci` e `npm run validate`; `npm start` para conferir visual. Pipeline Cloudflare também usa validate; produção habilita SEO somente conforme política de release. Ver DEPLOY.md para conferência e recuperação.

## Comando de retomada
> Atualiza o contexto do projeto portfólio: https://github.com/chmoreira12/portfolio. Confira main/develop, documentação e último CI/CD. Implemente somente o incremento solicitado via develop e PR, sem publicar sem autorização.

Não há trabalho em segundo plano. Próximo projeto separado: Portal do Colaborador.
