# MySQL no alwaysdata

O MySQL é hospedado no alwaysdata. TypeORM faz as consultas e pode executar atualizações explícitas de estrutura. DBeaver é um cliente opcional para consultar o mesmo servidor; não é outro banco. Não criar MySQL local ou container de banco.

## Estrutura conferida

Na conexão verificada em 16/12/2026 existem seis tabelas:

| Tabela | Dados |
| --- | --- |
| `usuarios` | Cadastro, endereço e categoria da conta |
| `sessoes_usuarios` | Hash e expiração da sessão |
| `perfis_usuarios` | Bio e descrição da própria conta |
| `livros` | Catálogo de títulos |
| `leituras` | Favoritos e lidos por conta, sem duplicidade |
| `emprestimos` | Solicitações, datas, contatos e histórico |

As quatro últimas foram criadas nesta revisão, preservando as contas anteriores. As verificações reais dessa etapa passaram e seus registros de teste foram removidos.

## Ampliação preparada, pendente de autorização

O código novo do inventário precisa de três tabelas adicionais e de colunas opcionais em livros/emprestimos. **Essa atualização não foi aplicada**: a revisão automática rejeitou a execução de DDL no banco compartilhado sem confirmação explícita. Não recrie os serviços com a imagem ampliada como entrega concluída antes de aplicar o esquema e verificar os fluxos reais.

| Tabela preparada | Finalidade |
| --- | --- |
| `bibliotecas` | Identificador único, nome e situação das três unidades |
| `acervo_livros` | Vínculo único entre biblioteca e título |
| `exemplares` | Cada cópia física, patrimônio único, localização, conservação e situação |

O comando TypeORM está em `backend/src/banco/atualizar-inventario.ts`. Ele verifica a existência de colunas antes de adicionar, amplia título para 255, cria índice ISBN e referência nullable de empréstimo para exemplar. Lê o SQL controlado de `backend/banco/bibliotecas-acervo-exemplares.sql`. Não apaga tabelas, contas ou históricos e não cadastra livros/exemplares fictícios. A inicialização da API mantém `synchronize: false`.

**Somente após autorização explícita para esta atualização concreta**, o responsável poderá executar:

```powershell
docker compose build api
docker compose run --rm --no-deps api node dist/banco/atualizar-inventario.js --aplicar
```

DDL MySQL não tem rollback integral: faça backup pelo painel do provedor e reserve uma janela de manutenção. Se uma instrução falhar, confira a estrutura antes de continuar. O comando adiciona somente itens ausentes; não faz conversão destrutiva automática. Depois, confira as nove tabelas e teste os fluxos novos antes de integrar/deployar.

A contagem antiga `livros.exemplares` é preservada, mas o estoque novo usa registros físicos. Empréstimos antigos sem exemplar permanecem no histórico; uma solicitação antiga deve ser revisada antes da retirada. Não inventar patrimônios para representar quantidades antigas.

## Instalação nova

1. Copiar `.env.example` para `.env` apenas se não existir; preencher no editor com os dados do alwaysdata. Não compartilhar seu conteúdo.
2. Selecionar o banco online existente. Executar `usuarios.sql`, `sessoes-usuarios.sql` e `acervo-leituras-emprestimos.sql`, nesta ordem, em `backend/banco`.
3. Aplicar a ampliação acima depois de revisar e autorizar. Os scripts `CREATE TABLE IF NOT EXISTS` não corrigem tabelas incompatíveis já existentes.
4. Subir os serviços e cadastrar a conta pela tela para gerar o hash da senha. Seguir [permissões](permissoes-acesso.md) para o primeiro Admin; não inserir senha manualmente.

`adicionar-endereco-usuarios.sql` serve somente para tabelas antigas sem endereço. `adicionar-dados-catalogo.sql` é referência manual de execução única; não repetir ALTER de colunas já existentes. Preferir o comando idempotente de atualização para a ampliação.

## Conferir no DBeaver

Atualize a árvore de tabelas. Para ver cadastros sem expor hashes, use `backend/banco/consultar-usuarios.sql`. Não compartilhe senhas, hashes, cookies ou documentos em apresentações. Cadastro realizado na API aparece no mesmo MySQL consultado pelo DBeaver.

`ECONNREFUSED` exige conferir host/porta no painel do alwaysdata; falha de autenticação exige conferir credenciais/permissões. Nunca publique o .env. Após mudar o ambiente, recrie a API quando a estrutura estiver compatível com a versão do código.
