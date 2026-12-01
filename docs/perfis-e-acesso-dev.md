# Perfis e primeiro acesso Dev

| Perfil | Regra |
|---|---|
| Dev | Acessa a área de desenvolvedor. No futuro, cria Admins. |
| Admin | No futuro, cria Funcionários. |
| Funcionário | Terá sua área em uma próxima etapa. |
| Usuário | Criado pelo cadastro público. |

Somente o acesso Dev foi acrescentado nesta etapa. Não há telas nem rotas para
criar Admins ou Funcionários. Não transformar o cadastro público em seletor de perfil.

O banco já possui categoria: dev, admin, funcionario, individual e institucional.
As duas últimas são reconhecidas como perfil usuario, preservando contas antigas.
A sessão informa nome e perfil, mas lê a categoria atual no banco a cada consulta.
O navegador não define permissões. Alterar HTML, localStorage ou o corpo do login
não concede perfil Dev.

## Autorizar sua conta Dev no DBeaver

1. Cadastre sua conta normalmente em http://localhost:3000/cadastro.
2. No DBeaver, selecione o banco MySQL do projeto no alwaysdata.
3. Abra backend/banco/autorizar-primeiro-dev.sql.
4. Na linha SET @email_dev = ''; coloque o e-mail da conta entre as aspas.
   Não coloque a senha no SQL e não publique o arquivo com seu e-mail preenchido.
5. Execute o script inteiro com Alt + X. A consulta final deve mostrar categoria dev.
6. Abra http://localhost:3000/dev/login e entre com o mesmo e-mail e senha.

O script só autoriza uma conta individual existente, selecionada por e-mail único,
e encerra as sessões antigas dessa conta. Não cadastra uma senha padrão e não muda
senhas. Se a consulta não encontrar a conta, confira o cadastro, o e-mail e o banco
selecionado antes de executar novamente. Não é necessário criar tabela nem coluna nova.

## Como conferir

- Sem login, abrir /dev deve voltar ao login Dev.
- Uma conta de Usuário, Admin ou Funcionário não pode acessar a API Dev.
- O login Dev exige senha válida e categoria dev no banco.
- Após entrar, /dev mostra o nome da conta e a confirmação de acesso Dev.
- Recarregar mantém a sessão. Sair encerra a sessão e volta a /dev/login.
- Se a categoria for retirada no banco, a próxima consulta Dev deve ser negada.
- O cadastro público continua criando apenas usuários individuais.

O link Área de desenvolvedores fica no rodapé do login comum. As próximas telas
de criação de contas deverão aplicar as regras Dev → Admin e Admin → Funcionário
também no backend, nunca apenas escondendo botões na interface.
