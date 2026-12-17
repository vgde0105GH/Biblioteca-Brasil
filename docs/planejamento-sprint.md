# Trello e cerimônias Scrum

O quadro e a sprint real ainda não foram informados/conectados nesta tarefa. Não há registro de cerimônia realizada nesta documentação. O material abaixo é uma proposta para organizar o trabalho já executado e o que depende do time, não uma evidência de sprint no Trello.

## Objetivo proposto

Adequar a Biblioteca Brasil aos requisitos de permissão, persistência, padronização visual e entrega por PR.

| Tarefa | Critério de aceite | Evidência disponível |
| --- | --- | --- |
| Separar níveis user/admin | User não cadastra livros nem consulta administração; perfil não altera categoria | Testes de guards e API real |
| Persistir perfil e listas | Salvar e recuperar dados da própria conta no MySQL | Verificação real com contas de teste |
| Controlar empréstimos | Limite de 5, prazo até 15 dias, atraso e disponibilidade com concorrência | Testes unitários e requisições simultâneas reais |
| Ampliar inventário físico | Patrimônio único, unidade, conservação e manutenção com permissão Admin | Código e testes sem banco prontos; DDL remoto pendente de autorização |
| Padronizar as telas | Menu compacto no celular, sem overflow e com campos legíveis | Matriz de 124 cenários e 20 interações com respostas simuladas |
| Publicar fluxo de navegação | Arquivo Excalidraw editável e vinculado no README | docs/fluxo-navegacao.excalidraw |
| Validar entrega | Builds, testes e Prettier passam; PR para develop | Workflow e resultados locais |
| Proteger main | PR obrigatório com aprovação de outro integrante | Pendente de administrador do repositório |
| Registrar sprint real | Quadro, responsáveis, período e cerimônias reais vinculados | Pendente de acesso e informações do time |

## Quando o quadro estiver disponível

O time define nome e período da sprint, responsáveis e capacidade no planejamento. Os cartões devem ter os critérios acima, links para os PRs e checklists de verificação. Na daily, registrar o progresso e impedimentos reais; na review, demonstrar os fluxos funcionando; na retrospectiva, registrar as decisões reais de melhoria. Não retroagir datas ou declarar reuniões que não ocorreram.

Faltam o link do quadro, o nome da sprint e a conexão ao Trello para conferir ou atualizar essa parte externa. O arquivo `tarefas-trello.csv` contém somente as tarefas propostas para cadastro/importação conforme as opções disponíveis no quadro.
