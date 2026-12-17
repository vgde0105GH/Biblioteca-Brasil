# Guia de manutenção

Onde fica cada coisa e qual arquivo abrir para cada mudança.

## Caminho de uma informação

```text
Tela (views) → services/api.ts → controller → service → entidade → banco
```

1. A **tela** mostra os dados e chama uma função de `services/api.ts`.
2. O **controller** recebe a rota e confere quem pode acessar (guards).
3. A **validação** confere os dados enviados.
4. O **service** aplica a regra e conversa com o banco.
5. A **entidade** representa uma tabela.

## Frontend (`frontend/src`)

| Pasta | O que tem |
| --- | --- |
| `views/publicas` | Início, cadastro, login e termos |
| `views/leitor` | Acervo, gêneros, favoritos, lidos, empréstimos e perfil |
| `views/administracao` | Painel, inventário, leitores e cadastro de livro |
| `views/desenvolvedor` | Acesso técnico Dev |
| `components/estrutura` | Menu, cabeçalhos, rodapé, modais e avisos usados em várias telas |
| `components/conta` | Formulários de login e cadastro |
| `components/inicio` | Blocos da página inicial |
| `components/livros` | Capa, cartão, grade e detalhes do livro |
| `components/emprestimos` | Pedido e lista de empréstimos |
| `components/exemplares` | Cadastro e manutenção das cópias físicas |
| `components/campos` | Campos de texto e senha |
| `composables` | Lógica reaproveitada pelas telas (`usar...`), inclusive as animações |
| `services/api.ts` | Todas as chamadas à API |
| `router/index.ts` | Endereços das telas, títulos e permissões |
| `dados` | Textos e números fixos |
| `interfaces` | Formato dos dados (TypeScript) |
| `components/estilos` | Estilos usados em todo o site (cada tela tem os seus no próprio `.vue`) |
| `assets/imagens` | Imagens |

## Backend (`backend/src`)

| Pasta | O que tem |
| --- | --- |
| `usuarios` | Cadastro e login |
| `usuarios/acesso` | Cookie, sessão, perfis e guards de permissão |
| `usuarios/perfil` | Nome, bio e descrição da conta |
| `acervo` | Livros e exemplares |
| `bibliotecas` | Unidades |
| `emprestimos` | Pedido, retirada, devolução e cancelamento |
| `leituras` | Favoritos e lidos |
| `administracao` | Números do painel e permissões das contas |
| `comum` | Paginação, origem do site e erros do banco |
| `banco` | Comando manual de atualização das tabelas |

O final do nome diz o que o arquivo faz:

| Final | Função |
| --- | --- |
| `.controller.ts` | Rotas |
| `.service.ts` | Regras e consultas |
| `.entity.ts` | Tabela do banco |
| `.dto.ts` | Dados recebidos, mostrados no Swagger |
| `.validacao.ts` | Conferência dos dados |
| `.guard.ts` | Permissão de acesso |
| `.module.ts` | Junta as partes do assunto |

## Quero mudar...

| Mudança | Arquivo |
| --- | --- |
| Cores, fontes e espaçamentos | `frontend/src/components/estilos/EstilosGerais.vue` |
| Visual de uma tela | O bloco `<style>` no fim do próprio `.vue` |
| Animações da página inicial | `frontend/src/composables/usarAberturaInicio.ts` (entrada) e `usarMovimento.ts` (rolagem) |
| Texto principal da página inicial | `frontend/src/views/publicas/InicioBiblioteca.vue` |
| Foto de fundo | `frontend/src/assets/imagens/fundo-biblioteca-brasil.webp` |
| Números das três unidades | `frontend/src/dados/bibliotecas.ts` |
| Termos de uso | `frontend/src/dados/termos-de-uso.ts` |
| Link do Instagram | `frontend/src/dados/redes-sociais.ts` |
| Itens do menu | `frontend/src/components/estrutura/MenuLateral.vue` |
| Limite de livros ou dias | `regras-emprestimo.ts`, em `backend/src/emprestimos` e `frontend/src/dados` |
| Itens por página | `backend/src/comum/paginacao.ts` |
| Duração do login | `backend/src/usuarios/acesso/cookie-sessao.ts` |
| Quem é admin ou user | `backend/src/usuarios/acesso/perfil-conta.ts` |
| Endereço do site | `backend/src/comum/origem-site.ts` e as portas em `compose.yaml` |
| Endereço da API | `VITE_API_URL` em `compose.yaml` |

Ao mudar o limite de livros ou dias, revise também os textos escritos por extenso: `ComoFunciona.vue`, `termos-de-uso.ts` e o resumo da rota em `emprestimos.controller.ts`.

## Criar uma tela

1. Criar o `.vue` na pasta certa de `views`.
2. Adicionar a rota em `router/index.ts`, com `exigeSessao` ou `exigeAdmin` se for restrita.
3. Adicionar o título na lista `titulos`, no mesmo arquivo.
4. Se precisar, adicionar o link em `MenuLateral.vue`.

## Criar uma rota na API

1. Criar a função no service e a rota no controller do assunto.
2. Colocar `@UseGuards(AcessoSessaoGuard)` ou `@UseGuards(AcessoAdminGuard)`. **Sem isso a rota fica pública.**
3. Validar os dados recebidos.
4. Adicionar a chamada em `frontend/src/services/api.ts`.

## Antes de entregar

Os containers não atualizam sozinhos. Depois de editar:

```powershell
docker compose up -d --build
docker build --target build -t biblioteca-api-teste ./backend
docker run --rm biblioteca-api-teste npm test
```

Os testes ficam em `backend/teste` e não acessam o banco.
