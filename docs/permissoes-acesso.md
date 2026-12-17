# Permissões e sessões

O projeto tem dois níveis operacionais: `user` e `admin`. O backend calcula o nível a partir da categoria atual da conta no banco a cada consulta de sessão. Não aceita o nível ou a identidade enviados pelo navegador.

| Categoria existente | Nível operacional | Acesso |
| --- | --- | --- |
| individual / institucional / funcionario | user | Acervo e dados da própria conta |
| admin | admin | Funções do leitor, cadastro de livros e controle de empréstimos |
| dev | admin | Funções administrativas e acesso técnico legado `/dev` |

As categorias antigas não foram apagadas. O acesso técnico Dev foi preservado para não bloquear contas existentes; ele não cria outro nível operacional de autorização do acervo. A regra anterior de criação de Admins/Funcionários não é uma funcionalidade pronta nesta versão: não há cadastro público ou painel para promover contas.

## Primeiro Admin

Cadastre a pessoa pela tela pública, usando sua própria senha. Um responsável já autorizado pelo banco pode executar `backend/banco/autorizar-primeiro-admin.sql`, preenchendo o e-mail dessa conta no script. O valor inicial está vazio e não promove ninguém. Essa ação deve ser feita conscientemente pelo responsável; não foi promovida automaticamente nenhuma conta existente nesta correção.

Em `/login`, escolha **User** ou **Admin**. O servidor exige uma conta Admin ou Dev para entrar pela opção Admin. O login comum continua direcionando os leitores ao acervo e os administradores ao painel.

Em **Contas e leitores**, procure o e-mail de uma conta individual cadastrada e confirme **Tornar administrador**. Para revogar, confirme **Remover acesso admin**. A conta retorna à categoria individual e mantém seu histórico. A API encerra as sessões da conta alterada nas duas operações. O próprio acesso e as categorias Dev, funcionário e institucional ficam protegidos. Não há senha padrão no código.

## Proteções implementadas

- Senhas com scrypt, sal aleatório e comparação resistente a diferenças de tempo.
- Token aleatório de 32 bytes, armazenado no banco somente como hash SHA-256, com validade de 24 horas.
- Cookie HttpOnly, SameSite Strict e caminho `/api`; a resposta de login não contém token nem hash.
- Novo login com cookie anterior rotaciona essa sessão. Logout remove a sessão e limpa o cookie.
- Guards Nest validam sessão, nível Admin e origem das mutações. Dados pessoais e listas usam a identidade obtida da sessão.
- Tentativas de login são limitadas a 10 por minuto por IP; cadastro a 5; demais rotas a 120. O armazenamento do limitador é local ao processo. Uma instalação com várias réplicas precisará de armazenamento compartilhado.
- CORS limitado a `http://localhost:3000`, com credenciais habilitadas. Requisições mutáveis de origem diferente são rejeitadas.
- Respostas de perfil e listas não são armazenadas em cache; falhas de banco não retornam consultas SQL ou parâmetros pessoais.

## HTTPS de produção

Localhost usa HTTP. Em produção, configure HTTPS antes de receber usuários reais. `COOKIE_SEGURO=true` força Secure; `CONFIAR_PROXY=true` só deve ser usado se houver um proxy confiável na frente da API. O host deve impedir acesso direto que permita falsificar cabeçalhos desse proxy. CORS e a URL de build do frontend também precisarão ser adequados ao domínio real.

Essas opções não comprovam uma configuração HTTPS pronta. A versão local foi testada; o ambiente de publicação não foi disponibilizado nesta tarefa. A autenticação continua usando sessões opacas, não JWT.

## Bibliotecária e inventário

O nível Admin permite cadastrar títulos, registrar exemplares físicos, conferir inventário por unidade, acompanhar retiradas/devoluções e pesquisar contatos mínimos dos leitores. Funcionário legado permanece user; uma conta não é promovida automaticamente por ocupar um cargo. O responsável deve autorizar a bibliotecária pelo procedimento de primeiro Admin.

A estrutura por exemplar foi verificada no alwaysdata em 17/12/2026. Consulte configuracao-banco.md.
