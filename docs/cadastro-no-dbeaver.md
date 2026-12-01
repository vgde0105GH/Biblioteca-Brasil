# Cadastro do site e consulta no DBeaver

O formulário Vue envia os dados para POST /api/usuarios. A API Nest valida o cadastro,
protege a senha e grava na tabela usuarios do MySQL online no alwaysdata.
O DBeaver mostra os registros desse mesmo banco.

## Como conferir seus cadastros

1. Mantenha Docker Desktop aberto e o projeto rodando com docker compose up --build.
2. No DBeaver, use a conexão MySQL do alwaysdata configurada com os mesmos valores
   de DB_HOST, DB_PORT, DB_USER, DB_PASSWORD e DB_NAME do .env da raiz.
   Os valores continuam só no .env; não devem ser colocados no código nem enviados em mensagens.
3. Na conexão do projeto, abra um editor SQL e execute backend/banco/consultar-usuarios.sql.
   A primeira consulta mostra o banco selecionado; a segunda mostra as contas cadastradas.
4. Preencha as duas etapas em http://localhost:3000/cadastro e conclua o cadastro.
5. Execute novamente a consulta no DBeaver ou atualize a aba Dados da tabela usuarios.
   Um resultado que já estava aberto não é atualizado automaticamente pelo site.

A senha fica protegida em senha_hash. A consulta de contas mostra somente id, nome, e-mail
e categoria, sem precisar expor esse hash, CPF, telefone ou endereço.

## Tabelas e perfis

As duas tabelas já existem no banco conferido. Não repetir os scripts de criação ou de endereço.

| Tabela | Uso |
|---|---|
| usuarios | Dados das contas de todos os perfis |
| sessoes_usuarios | Sessões de login, relacionadas ao usuário |

| Perfil | Categoria em usuarios |
|---|---|
| Usuário | individual |
| Dev | dev |
| Admin | admin |
| Funcionário | funcionario |

Contas antigas com categoria institucional também são reconhecidas como Usuário.
Não são necessárias tabelas devs, admins ou funcionarios nesta etapa.
O cadastro público cria somente individual. A primeira conta Dev é autorizada com
backend/banco/autorizar-primeiro-dev.sql, conforme docs/perfis-e-acesso-dev.md.
As próximas telas devem seguir: Dev cria Admins; Admin cria Funcionários.
Essas telas de criação continuam pendentes da próxima solicitação.

## Conferência realizada em 01/12/2026

Conexão real, tabelas e colunas conferidas sem abrir o .env ou mostrar dados pessoais.
O cadastro em duas etapas foi testado pela interface com API e MySQL reais:
HTTP 201, registro persistido, categoria individual e senha protegida.
Login, sessão após recarga e logout também foram confirmados no banco.
A conta fictícia foi removida ao final, preservando a conta que já existia.
