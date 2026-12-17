# Biblioteca Brasil

Portal acadêmico com Vue 3 e TypeScript, API NestJS 11, TypeORM e MySQL no alwaysdata. A autenticação usa sessões opacas em cookie HttpOnly; não usa JWT nem login social.

## Executar

1. Abra o Docker Desktop.
2. Na primeira vez, copie `.env.example` para `.env` e preencha os dados do banco no alwaysdata.
3. Na raiz do projeto:

```powershell
docker compose up --build
```

- Site: http://localhost:3000
- API: http://localhost:8080/api
- Swagger: http://localhost:8080/api/docs
- Parar: `docker compose down`
- Compilar: `docker compose build api web`

Não envie o `.env` nem as credenciais ao GitHub. Não substitua um `.env` já preenchido. Dependências são instaladas somente no Docker.

## Banco e primeiro acesso

O alwaysdata hospeda o MySQL. O DBeaver é um cliente opcional para consultar esse mesmo banco. TypeORM executa as consultas da aplicação; `synchronize` permanece `false`.

As nove tabelas do alwaysdata foram verificadas em 17/12/2026. Consulte a [configuração do banco](docs/configuracao-banco.md) para conferir o inventário por unidade e os passos de manutenção.

O cadastro público cria usuários comuns. Para o primeiro acesso administrativo, siga [permissões e acesso](docs/permissoes-acesso.md). Não há senha padrão, seleção pública de privilégios nem promoção automática de contas.

O acervo começa com os livros cadastrados por um administrador. Não há livros de demonstração disfarçados de estoque real. As informações institucionais das três bibliotecas continuam sendo os números fornecidos para a apresentação do projeto.

## Telas

| Caminho | Acesso | Finalidade |
| --- | --- | --- |
| `/` | Público | Apresentação e informações das três unidades |
| `/cadastro` | Público | Cadastro com dados pessoais e endereço, em duas etapas |
| `/login` | Público | Login e redirecionamento pelo nível da conta |
| `/termos-de-uso` | Público | Termos e privacidade para revisão antes da publicação |
| `/feed` | Conta autenticada | Acervo e pesquisa |
| `/generos` | Conta autenticada | Filtro por gêneros do acervo cadastrado |
| `/favoritos` | Conta autenticada | Favoritos da própria conta |
| `/lidos` | Conta autenticada | Leituras registradas pela própria pessoa |
| `/emprestimos` | Conta autenticada | Solicitações e histórico da própria conta |
| `/agendados` | Conta autenticada | Solicitações aguardando retirada |
| `/perfil` | Conta autenticada | Nome, bio e descrição persistidos na conta |
| `/administracao` | Admin | Controle de retiradas, devoluções e cancelamentos |
| `/administracao/livros/novo` | Admin | Cadastro de títulos e metadados opcionais |
| `/administracao/inventario` | Admin | Exemplares físicos, patrimônio, localização e manutenção por unidade |
| `/administracao/leitores` | Admin | Pesquisa de leitores com contatos mínimos |
| `/dev/login` e `/dev` | Dev legado | Acesso técnico existente, preservado por compatibilidade |

## API

| Método e caminho | Regra |
| --- | --- |
| `POST /api/usuarios` | Cadastro público individual |
| `POST`, `GET`, `DELETE /api/usuarios/sessao` | Entrar, consultar e encerrar sessão |
| `POST`, `GET /api/desenvolvedores/sessao` | Acesso técnico legado |
| `GET`, `PATCH /api/perfil` | Somente o próprio perfil |
| `GET /api/livros` e `GET /api/livros/:id` | Acervo para contas autenticadas |
| `POST /api/livros` | Somente administração |
| `GET /api/leituras/:tipo` | Lista própria; tipo `favorito` ou `lido` |
| `PUT`, `DELETE /api/leituras/:tipo/:livroId` | Adicionar/remover da própria lista |
| `GET`, `POST /api/emprestimos` | Consultar os próprios registros ou solicitar retirada |
| `DELETE /api/emprestimos/:id` | Cancelar a própria solicitação antes da retirada |
| `GET /api/emprestimos/administracao/todos` | Administração; paginação de 40 registros |
| `PATCH /api/emprestimos/:id/situacao` | Admin confirma retirada, devolução ou cancelamento |

Empréstimos: até cinco livros ativos por conta, período de um a quinze dias, retirada hoje ou no futuro, verificação de estoque por período, bloqueio por atraso e transações para evitar conflitos de disponibilidade. A retirada física e a devolução são confirmadas por um administrador.

A bibliotecária usa o nível Admin. O inventário diferencia título, acervo da unidade e cada exemplar físico. A disponibilidade é conferida por unidade e período; manutenção e exemplar danificado impedem solicitação. Os números institucionais da inicial permanecem informativos.

| Rotas adicionais | Regra |
| --- | --- |
| `GET /api/bibliotecas` | Conta autenticada |
| `POST /api/bibliotecas` | Admin |
| `GET`, `POST /api/exemplares` | Admin; consulta paginada e cadastro por patrimônio |
| `PATCH /api/exemplares/:id` | Admin; conservação/manutenção sem empréstimo ativo |
| `GET /api/administracao/resumo` | Admin; indicadores do estoque realmente cadastrado |
| `GET /api/administracao/usuarios` | Admin; contatos mínimos com pesquisa/paginação |

## Organização e verificação

**Para dar manutenção, comece pelo [guia de manutenção](docs/guia-manutencao.md)**: ele explica as pastas e mostra qual arquivo abrir para cada mudança.

```text
backend/src     API, uma pasta por assunto
backend/banco   scripts SQL
backend/teste   testes das regras
frontend/src    site: views (telas), components, composables, services
docs            documentação
compose.yaml    sobe o site e a API
```

- Backend em módulos Nest: usuários/perfil, acervo/exemplares, bibliotecas, administração, leituras e empréstimos.
- Frontend com componentes compartilhados em `frontend/src/components`, funções de estado em `composables` e chamadas HTTP centralizadas em `services/api.ts`.
- Padrões visuais e resultados: [padrões visuais](docs/padroes-visuais.md).
- Fluxo editável: [fluxo-navegacao.excalidraw](docs/fluxo-navegacao.excalidraw), com instruções em [fluxo das telas](docs/fluxo-navegacao.md).
- Gitflow e proteção da main: [contribuição e revisão](docs/contribuicao-gitflow.md).
- Trello e Scrum: [organização das sprints](docs/planejamento-sprint.md).
- Estado atual dos requisitos: [revisão dos requisitos](docs/revisao-requisitos.md).

Para conferir a formatação sem instalar pacotes no computador:

```powershell
docker run --rm --mount "type=bind,source=${PWD},target=/projeto,readonly" -w /projeto node:24-alpine npx --yes prettier@3.10.1 --check frontend/src backend/src backend/teste frontend/package.json backend/package.json --ignore-unknown
```

Os testes de regras e permissões usam o código compilado, sem banco de dados:

```powershell
docker build --target build -t biblioteca-api-teste ./backend
docker run --rm biblioteca-api-teste npm test
```

Os builds usam `npm ci` e lockfiles versionados por aplicação. Não execute `npm install` na raiz ou no computador. O workflow de PR valida builds, testes e formatação sem acessar credenciais ou o banco compartilhado.
