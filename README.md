# Biblioteca Brasil — Cadastro de usuários

Esta etapa contém tela inicial, cadastro de leitores com dados pessoais e endereço, e login.
O frontend usa Vue 3, TypeScript e Axios; a API usa NestJS 11, TypeORM e mysql2.
Livros e retiradas continuam fora desta etapa. O login usa sessões por cookie HttpOnly.

## Executar e conferir

Abra o Docker Desktop e execute na raiz:

```powershell
docker compose up --build
```

Início: http://localhost:3000
Cadastro: http://localhost:3000/cadastro
Login: http://localhost:3000/login
API: http://localhost:8080/api
Swagger: http://localhost:8080/api/docs

Builds: docker compose build api web.
Não usar npm install no computador. Dependências são instaladas pelo Docker.
Manter node_modules local para o VS Code reconhecer tipos; a pasta fica fora do Git.
## DBeaver: usuários e sessões

O banco MySQL continua no alwaysdata. Não criar um banco local.
Selecione o banco do projeto no DBeaver e execute backend/banco/usuarios.sql (Alt + X).
Esse script cria usuarios com os dados pessoais, endereço e senha protegida.
Ele não apaga nem altera tabelas existentes.

Se usuarios já existe sem os campos de endereço, execute uma única vez
backend/banco/adicionar-endereco-usuarios.sql. Não repita se as colunas já existirem.
O login também precisa de sessoes_usuarios: execute sessoes-usuarios.sql. Não criar livros ou retiradas.
Não apagar tabelas antigas que já contenham dados: elas apenas deixaram de ser usadas.

Os dados da conexão ficam somente no .env da raiz. Não publicar seu conteúdo.
O TypeORM usa synchronize: false; nenhuma mudança de tabela é automática.
Primeiro nome e sobrenome são enviados juntos em nome. A confirmação da senha
é validada, mas não é gravada; apenas senha_hash é armazenada.

## Organização

- backend/src/usuarios/: entidade, DTO, validação, service, controller e module.
- backend/banco/: criação da tabela e atualização de endereço para bancos antigos.
- frontend/src/views/: início, cadastro, login comum, AcessoDesenvolvedor.vue e AreaDesenvolvedor.vue.
- frontend/src/components/AcessoConta.vue e composables/usarAcessoConta.ts: formulário e lógica de login compartilhados, sem duplicar os campos.
- backend/src/usuarios/perfil-conta.ts e acesso-dev.guard.ts: perfis e proteção da área Dev.
- frontend/src/composables/: usarCadastroUsuario.ts controla etapas e envio; usarEnderecoCadastro.ts controla consulta de CEP e correção dos erros de endereço.
- frontend/src/interfaces/cadastro-usuario.interface.ts: tipos dos dados e erros.
- frontend/src/assets/: estrutura-conta.css (página e banner), formulario-conta.css (cartões e etapas), campos-conta.css (inputs e erros), botoes-conta.css (ações) e animacoes-conta.css (movimentos).
- frontend/src/components/: layout, formulário e campos reutilizáveis.
- frontend/src/components/cadastro/: EtapaDadosPessoais.vue e EtapaEndereco.vue, com os campos de cada etapa.
- frontend/src/services/api.ts: chamadas HTTP do cadastro, CEP, login e sessão.
- frontend/src/validacoes/: máscaras e validações.
- docs/: referências das aulas e instruções de configuração, incluindo os perfis e o primeiro acesso Dev.

## Navegação do site

| Caminho | Tela |
|---|---|
| / | Início com opções Entrar e Cadastrar |
| /login | Acesso à conta |
| /cadastro | Cadastro em duas etapas |
| /termos-de-uso | Termos de uso e privacidade |
| /dev/login | Login de desenvolvedores |
| /dev | Área protegida de desenvolvedor |

A marca e o link Voltar para o início retornam à página inicial.

## Rotas

| Verbo | Rota | Finalidade |
|---|---|---|
| GET | /api | Conferir se a API está no ar |
| POST | /api/usuarios | Cadastrar leitor individual |
| POST | /api/usuarios/sessao | Entrar |
| GET | /api/usuarios/sessao | Consultar sessão |
| DELETE | /api/usuarios/sessao | Sair |
| POST | /api/desenvolvedores/sessao | Entrar como Dev autorizado |
| GET | /api/desenvolvedores/sessao | Consultar sessão exclusiva de Dev |
| GET | /api/docs | Documentação Swagger |

Exemplos: backend/usuarios.http.

## Como testar

1. Envie os dados pessoais vazios: o primeiro erro deve receber foco.
2. Preencha os dados e avance com o botão ou Enter.
3. Informe um CEP e use Buscar CEP, ou preencha o endereço manualmente.
4. O complemento é opcional. Voltar mantém os dados pessoais.
5. Conclua para ver a confirmação na própria tela.
6. CPF ou e-mail repetidos devem mostrar um erro sem apagar o formulário.

A busca de CEP usa BrasilAPI e pode falhar por indisponibilidade da rede.
O preenchimento manual continua disponível.
## Identidade visual

Bandeira em frontend/src/assets/bandeira-brasil.svg, armazenada localmente.
Fonte: https://commons.wikimedia.org/wiki/File:Flag_of_Brazil.svg (domínio público).
A bandeira SVG inteira é usada junto da marca no celular. No desktop, o fundo ilustrado traz a bandeira em tecido, conforme a referência.
As animações de entrada rodam uma vez ao carregar a página; transições continuam
nas interações. Não há botão de pausa nem animações contínuas.
## Login adicionado

O cadastro agora tem o botão Já tenho cadastro, que abre /login.
Para habilitar sessões no banco existente, execute backend/banco/sessoes-usuarios.sql
uma vez no DBeaver, após usuarios.sql. Nenhum SQL é executado automaticamente.
Login verifica a senha protegida e cria cookie HttpOnly; o token é armazenado no banco
somente como hash, com validade de 24 horas. O logout encerra a sessão.


Foram removidos os textos fixos sobre senha e CPF/telefone da tela.
A senha curta mostra o campo vermelho e a mensagem enquanto estiver inválida.
A reorganização dos arquivos não altera as tabelas nem exige executar SQL novamente no DBeaver.

## Acesso por e-mail e senha

Login comum e Dev usam e-mail e senha, com sessões por cookie HttpOnly.
A integração de login com Google foi removida. Não há SDK, rotas ou configuração Google a ativar.
A tabela de vínculos, caso tenha sido criada anteriormente, pode permanecer no banco sem uso;
nenhum script de exclusão de dados é necessário para esta atualização.

## Tipografia e composição do acesso

A revisão usa a fonte Inter variável, armazenada localmente com sua licença OFL em frontend/public/fontes/.
Fonte original: https://github.com/google/fonts/tree/main/ofl/inter.
O fundo brasileiro foi gerado especificamente para esta tela e fica em frontend/src/assets/fundo-biblioteca-brasil.png.
A composição acompanha a referência: marca branca, apresentação em verde e cartão de acesso branco.
Os campos, etapas e fluxo de autenticação foram preservados.

## Perfis e acesso Dev

O sistema reconhece Dev, Admin, Funcionário e Usuário, a partir da categoria no banco.
O cadastro público continua criando apenas Usuários; não aceita escolher um perfil privilegiado.
Nesta etapa, somente o acesso Dev foi acrescentado. Para autorizar sua conta existente no DBeaver,
siga [perfis e acesso Dev](docs/perfis-e-acesso-dev.md) e execute backend/banco/autorizar-primeiro-dev.sql.
Não há tabela nova nem senha padrão. Não é necessário repetir os scripts de criação de tabelas.

As próximas telas devem respeitar Dev cria Admins e Admin cria Funcionários. Essas telas e rotas
de criação não foram implementadas ainda. Login e área Dev verificam a categoria atual no backend.
O link Área de desenvolvedores está no login comum. A sessão retorna nome e perfil.

## Conferir cadastros no DBeaver

O formulário já grava no MySQL do alwaysdata pela API Nest. As tabelas usuarios e sessoes_usuarios
podem ser consultadas na conexão real; a revisão de 07/12/2026 usou repositórios simulados e não repetiu a gravação no alwaysdata. Todos os perfis compartilham usuarios e usam a coluna categoria;
não criar tabelas separadas para Devs, Admins ou Funcionários.

Para visualizar os registros, execute backend/banco/consultar-usuarios.sql no DBeaver,
na mesma conexão da API. Após concluir o cadastro, execute a consulta novamente ou atualize
a aba Dados. Veja [cadastro no DBeaver](docs/cadastro-no-dbeaver.md).

## Bibliotecas na página inicial

Abaixo da abertura, a página apresenta Porto Alegre, Santa Cruz e Curitiba com os números
fornecidos pelo usuário. Os dados ficam em frontend/src/dados/bibliotecas.ts e são informações
institucionais; não representam uma consulta às contas cadastradas no sistema.

InformacoesBibliotecas.vue organiza a seção e ResumoBiblioteca.vue apresenta cada unidade.
usarAnimacaoBiblioteca.ts usa IntersectionObserver para revelar o título e os parágrafos de
cada unidade uma vez, com pequenos intervalos. As três bibliotecas ficam lado a lado no computador e em uma coluna em telas estreitas, sem contagem,
palavras apagadas ou cenas presas à tela. usarCenarioInicio.ts mantém o fundo contínuo e
ajusta a sombra progressivamente com a rolagem, nos dois sentidos. O intervalo antes das
informações foi reduzido e os separadores entram junto com os textos. O movimento reduzido mostra todos os textos diretamente.
Não há nova dependência, endpoint ou tabela nesta etapa.

Para testar, abra http://localhost:3000 e role para baixo, ou clique em Conheça as bibliotecas.
Confira as três unidades e use Voltar ao topo. Login e cadastro continuam nos botões da abertura.

## Conferir formatação

O código usa Prettier 3.10.1 com configuração única na raiz. No PowerShell, na pasta
do projeto, confira sem instalar pacotes no computador:

```powershell
docker run --rm --mount "type=bind,source=${PWD},target=/projeto,readonly" -w /projeto node:24-alpine npx --yes prettier@3.10.1 --check . --ignore-unknown
```

Para corrigir a formatação, retire o trecho ,readonly do mount e troque --check por --write.
O Prettier organiza espaços e quebras de linha; não verifica segurança nem permissões.
Arquivos de lock, node_modules e dist são gerados e não devem ser divididos à mão.

## Conteúdo institucional

A inicial mantém o fundo verde com a biblioteca e acrescenta uma apresentação do portal,
orientações de cadastro e retirada, os dados das três unidades e um rodapé com navegação.
O Instagram fica como Em breve até informar a URL em frontend/src/dados/redes-sociais.ts.

A rota /termos-de-uso contém uma base de termos e privacidade. Antes de publicar,
revisar o texto e preencher a identificação do responsável e o canal oficial de atendimento.

Para conferir, role a página inicial, abra os termos pelo rodapé e teste Entrar/Cadastrar.
As animações respeitam a preferência de movimento reduzido. Não há nova tabela ou alteração de autenticação nesta etapa.

## Padrões do projeto

O padrão atual de interface, código, autenticação e conferência está em
[design-qa.md](design-qa.md). Ele substitui os relatos antigos de aprovação visual.
A configuração do Prettier é única; o EditorConfig padroniza UTF-8, LF e dois espaços.
O VS Code recomenda Vue Official e Prettier e usa o formatador ao salvar código.
Os builds usam npm ci no Docker e respeitam os package-lock.json versionados.

DBeaver é um cliente opcional; MySQL é o banco e continua necessário.
TypeORM já grava e consulta os dados, mas synchronize permanece false.
Não há migrations configuradas nesta versão: os SQLs revisados são executados
manualmente. Uma futura adoção de migrations permitiria aplicar o esquema pelo
Docker, sem DBeaver. Não ativar synchronize no banco compartilhado.

A autenticação atual usa sessão por cookie, não JWT. A revisão isolada passou,
mas falta investigar os alertas de dependências do build, limitar tentativas de autenticação/cadastro e validar cookies Secure
na configuração HTTPS antes de publicar. Consulte as evidências e limites em design-qa.md.

## Padrão do frontend

O padrão visual fica em `frontend/src/assets/padroes-visuais.css`: fonte Inter local, cores, controles, foco e movimento reduzido. As páginas do leitor usam `LayoutBiblioteca.vue`, em `src/components/layout`, com cabeçalho e menu compartilhados. Os componentes de livros ficam em `src/components/livros`.

Os nomes das telas estão em português; as URLs continuam iguais. Os critérios e a verificação desta revisão estão em [design-qa.md](design-qa.md). Catálogo, favoritos, agenda e perfil ainda incluem dados demonstrativos ou locais; esta revisão não implementa empréstimos no backend. A tela da equipe `CadastroLivro.vue` foi preservada, ainda sem rota ativa.

A revisão completa de responsividade incluiu 14 telas/componentes em 11 tamanhos, de 320px a 2560px, com estados de formulário, listas, perfil e área Dev. O formulário de livros preservado da equipe também usa o padrão visual, mantendo-se sem rota ativa. Consulte os resultados e limites no design-qa.md.
