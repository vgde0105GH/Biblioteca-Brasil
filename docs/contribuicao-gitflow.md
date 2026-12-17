# Gitflow e revisão

- `main`: versão estável; sem commits ou push direto. Somente PR aprovado por outro integrante do time.
- `develop`: integração das funcionalidades revisadas.
- `feature/<objetivo>`: novas funcionalidades a partir da develop atualizada. Nesta tarefa, o nome solicitado é `feature/correcoes`, reutilizando a branch de correções anterior.
- `fix/<problema>`: correções a partir de develop. `release/<versao>` prepara uma entrega; `hotfix/<problema>` parte de main para uma correção urgente e retorna às duas branches estáveis por PR.
- Commits em inglês, específicos, com o tipo adequado. Não alterar datas para simular trabalho passado nem reescrever commits da equipe sem autorização específica.

Antes de trabalhar, confira `git status`, preserve alterações locais, atualize as refs remotas e integre a develop na branch de trabalho. Resolva os conflitos nessa branch e rode builds/testes. Publique a branch e abra PR com destino develop. A atualização da main é outro PR e exige outro integrante aprovando.

Os nomes e mensagens de commits históricos da equipe foram preservados. Esta correção não renomeia branches de outros integrantes nem altera a autoria do trabalho anterior.

## Proteção da main — ação do responsável

A verificação remota de 16/12/2026 retornou `protected: false` e nenhuma regra aplicável à main. A credencial disponível tem escrita, mas não administração; portanto não pode ativar essa configuração.

O responsável com permissão de administração deve abrir Settings → Branches ou Rules → Rulesets no repositório e criar uma regra para main:

1. Exigir Pull Request antes do merge.
2. Exigir pelo menos uma aprovação de outro integrante com permissão de escrita.
3. Descartar aprovações quando novos commits forem enviados e exigir aprovação da atualização mais recente.
4. Impedir bypass dessa regra por administradores; não criar exceção para push direto.
5. Bloquear force push e exclusão da branch.
6. Após o workflow executar, exigir os checks `validar-api`, `validar-web` e `formatacao`.

Referência: [proteção de branches no GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). Um template ou workflow versionado ajuda a revisão, mas não substitui a proteção configurada no servidor nem a aprovação de uma pessoa.
