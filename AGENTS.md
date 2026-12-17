# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Instruções para agentes da Biblioteca Brasil.

Manter `AGENTS.md` e `CLAUDE.md` com conteúdo idêntico. O projeto é acadêmico: explicar alterações em português, com passos pequenos e formas claras de testar.

## Stack e execução

- Frontend: Vue 3, TypeScript, Vue Router, Axios e `<script setup lang="ts">`.
- Backend: NestJS 11, TypeORM e mysql2. Organizar funcionalidades em módulos, DTOs, controllers e services; entidades de apoio podem compartilhar o módulo do domínio.
- MySQL online no alwaysdata. Não criar banco local ou container MySQL. DBeaver é apenas um cliente opcional.
- Dependências, builds e testes são executados pelo Docker. Não usar npm install/create, nest new/generate no computador. Editar manifestos e atualizar lockfiles pelo Docker.
- Os lockfiles de backend/frontend são necessários. Manter dependências locais ignoradas pelo Git quando necessárias para o VS Code reconhecer tipos; não versionar node_modules ou dist.

## Comandos (PowerShell, na raiz)

```powershell
docker compose up --build          # site em localhost:3000, API em localhost:8080, Swagger em /api/docs
docker compose build api web       # compilar; o build do web inclui vue-tsc
docker compose down

# Testes do backend: usam dist/ compilado, então refazer o build após cada alteração
docker build --target build -t biblioteca-api-teste ./backend
docker run --rm biblioteca-api-teste npm test
# Um arquivo, ou um teste pelo nome
docker run --rm biblioteca-api-teste node --test teste/regras-emprestimo.test.cjs
docker run --rm biblioteca-api-teste node --test --test-name-pattern="limite" teste/regras-emprestimo.test.cjs

# Conferir formatação; para corrigir, trocar --check por --write e retirar ",readonly"
docker run --rm --mount "type=bind,source=${PWD},target=/projeto,readonly" -w /projeto node:24-alpine npx --yes prettier@3.10.1 --check frontend/src backend/src backend/teste frontend/package.json backend/package.json .github/workflows --ignore-unknown
```

- Os testes não acessam o banco. Não há testes automatizados no frontend nem ESLint. O workflow `validacao.yaml` executa builds, testes e Prettier.
- Os containers servem o código compilado, sem recarga automática: reconstruir após editar. `VITE_API_URL` é fixada no build do site.
- `docker compose up` conecta a API ao banco compartilhado real; cadastros e empréstimos feitos na tela gravam nele.

## Arquitetura

### Backend

- `UsuariosModule` exporta os guards usados pelos demais módulos. `AcessoSessaoGuard` lê o cookie, confere a sessão no banco e preenche `requisicao.usuario`; `AcessoAdminGuard` o executa e exige nível admin. Os guards são aplicados por rota: uma rota nova sem `@UseGuards` fica pública.
- `perfil-conta.ts` é o único lugar que converte categoria em perfil/nível. Alterar o acesso de uma conta encerra as sessões dela.
- Não há `ValidationPipe`: os DTOs só documentam o Swagger. Toda entrada precisa ser validada nas funções `*.validacao.ts` ou no service, com `BadRequestException` em português.
- Estoque: `Livro` (título) → `AcervoLivro` (título em uma biblioteca) → `Exemplar` (cópia física) → `Emprestimo.exemplarId`. Na resposta da API, `exemplares` e `unidades` são calculados por `DisponibilidadeAcervoService` e contam cópias aptas, sem considerar o período; a disponibilidade por data só é decidida em `EmprestimosService.solicitar`.
- Toda transação que altera estoque ou empréstimo bloqueia primeiro a linha de `Livro` (em `solicitar`, `Usuario` antes dela) e só depois empréstimo ou exemplar. Manter essa ordem para evitar deadlock.
- `Exemplar.situacao` é derivada dos empréstimos por `atualizarEstadoExemplar`; somente manutenção é definida diretamente. Transições: solicitado → retirado → devolvido, ou solicitado → cancelado.
- Datas de empréstimo são textos `AAAA-MM-DD`; usar `dataHoje()` (fuso de São Paulo), não a data do servidor.
- `ErroBancoFilter` transforma erros de consulta em 503 sem expor SQL. Tratar duplicidade no service com `registroDuplicado` para responder 409.
- Entidades são registradas pelo `forFeature` de cada módulo. Entidade nova também exige atualizar o teste de metadados em `inventario.test.cjs`.
- `comum/` concentra o que se repete: `origem-site.ts` (CORS e bloqueio de mutações), `paginacao.ts`, `registro-duplicado.ts` e o filtro de erros. O cookie é gravado e apagado somente por `usuarios/acesso/cookie-sessao.ts`.
- Limites de empréstimo ficam em `emprestimos/regras-emprestimo.ts`, com cópia para exibição em `frontend/src/dados/regras-emprestimo.ts`; alterar os dois.

### Frontend

- Rotas internas usam `meta.exigeSessao` e `meta.exigeAdmin`. O `beforeEach` do roteador consulta a sessão na API a cada navegação e alimenta `usarSessao`; não há Pinia. Rota nova também precisa de título no mapa `titulos`.
- `services/api.ts` converte respostas de erro em `ErroApi` (status e mensagem do backend), que as telas mostram. Usar `obter` quando há corpo e `pedir` para respostas 204.
- Para leituras, usar `usarConsultaApi` (carregamento, erro e descarte de respostas antigas) com `EstadoConsulta`. Instâncias de `usarFavoritos` se sincronizam pelo evento `favoritos-alterados` do window.
- Telas internas são envolvidas por `LayoutBiblioteca`. Não há arquivos .css: cada estilo fica no `.vue` que o usa. Os gerais ficam em `components/estilos` (`EstilosGerais` e `EstilosConta`, renderizados no `App.vue`; `EstilosAdministracao`, nas telas de administração, por último para manter a ordem). Tokens em `EstilosGerais.vue`. Blocos `<style>` sem `scoped` valem globalmente: conferir colisões de classes.
- As animações da página inicial são TypeScript (`usarMovimento.ts`, `usarAberturaInicio.ts`, `usarAnimacaoAoRolar.ts`), com a Web Animations API, e não animam quando o sistema pede movimento reduzido.

## Banco e dados pessoais

- Credenciais ficam somente no .env da raiz. Não abrir, mostrar, versionar ou registrar seu conteúdo. O arquivo .env.example contém apenas placeholders.
- `synchronize: false` deve permanecer. Não executar DDL na inicialização da API.
- O comando TypeORM `node dist/banco/atualizar-inventario.js --aplicar` é uma manutenção explícita e verifica colunas antes de criar/adicionar. Não executar no banco compartilhado sem autorização para essa atualização concreta.
- A ampliação para nove tabelas foi autorizada, aplicada e verificada no alwaysdata em 17/12/2026. Novas mudanças de estrutura exigem autorização específica.
- SQL sempre parametrizado para valores. Usar Repository, QueryBuilder ou parâmetros `?`; não concatenar entrada do usuário em SQL.
- Não expor senha, hash de senha, token, cookie, documentos ou endereço desnecessariamente em logs ou respostas. Administradores veem apenas contatos necessários ao atendimento; a lista de contas não expõe CPF ou senhas.
- Não apagar ou promover contas existentes automaticamente. Scripts de primeiro Admin/Dev têm e-mail vazio e exigem ação consciente do responsável.

## Permissões e funcionalidades autorizadas

- Há dois níveis operacionais: user e admin. O backend deriva o nível da categoria atual no banco a cada consulta de sessão. Cadastro público cria apenas individual/user.
- Categorias individual/institucional/funcionario permanecem como user; admin e dev têm nível admin. O acesso técnico Dev anterior é preservado por compatibilidade.
- Nesta etapa, o usuário autorizou o fluxo completo: perfil, favoritos, lidos, livros, bibliotecas, acervos, exemplares físicos, empréstimos e painel da bibliotecária/Admin.
- User acessa o próprio perfil, listas e empréstimos. Admin cadastra títulos e exemplares, consulta inventário e contatos mínimos, confirma retiradas/devoluções e acompanha as unidades.
- Novos empréstimos devem apontar para um exemplar físico da unidade escolhida. Validar estoque no período, limite de cinco ativos, prazo de um a quinze dias, atrasos e conflitos simultâneos no servidor.
- Transações e locks devem preservar estoque e limite por pessoa. Não usar a antiga contagem agregada de livros.exemplares como fonte de disponibilidade.
- Não remover ou converter silenciosamente empréstimos antigos sem exemplar. Preservar o histórico e exigir revisão antes de uma nova retirada.
- Autenticação usa sessão opaca por cookie HttpOnly, SameSite Strict e validade de 24 horas; não é JWT. Não reintroduzir login Google ou venda de livros.
- Todas as rotas HTTP começam por /api/. CORS local somente para http://localhost:3000, com credenciais. Toda chamada HTTP do frontend fica em frontend/src/services/api.ts.
- HTTPS/proxy de produção não foi validado; COOKIE_SEGURO e CONFIAR_PROXY devem ser configurados conforme a infraestrutura real, sem confiar indiscriminadamente em cabeçalhos externos.

## Organização e nomes

- Pastas internas em minúsculas, sem espaços. Manter nomes descritivos e consistentes.
- Componentes e telas .vue em PascalCase. Composables usam nomes portugueses em camelCase, como usarFavoritos.ts; arquivos de domínio, DTOs e entidades mantêm sufixos convencionais e hífens, como acesso-admin.guard.ts e livro.entity.ts.
- Nomes próprios de código, comentários, classes CSS e textos em português. Nomes obrigatórios de ferramentas, APIs e convenções do framework não são traduzidos.
- Ajustar apenas nomes confusos; o usuário pediu para não renomear tudo. Preservar convenções claras do Nest e Vue.
- Usar declarações function para funções nomeadas e arrows para callbacks. Classes CSS em português com hífens.
- Não compactar código ou dividir arquivos sem uma responsabilidade real para reduzir linhas. Preferir componentes e services reutilizáveis.
- Prettier 3.10.1, configuração única: dois espaços, aspas duplas e LF. Executar pelo Docker.

## Interface

- Preservar a identidade aprovada em 17/12/2026: todos os verdes na mesma matiz da foto (150°), variando só a luminosidade; abertura e menu em verde profundo (#061a10) com brilho esmeralda (#22a765), áreas internas em #f8fafc com cartões brancos, Inter local, tokens compartilhados e formulários em duas etapas.
- A abertura da home mantém cabeçalho sem caixa, texto à esquerda e a foto da biblioteca com a bandeira ao fundo (fundo-biblioteca-brasil.webp, recolocada a pedido, também no acesso), escurecida para leitura. Não usar cores da bandeira em textos ou faixas, nem o losango em linhas: foram rejeitados. Entradas ao rolar usam RevelarAoRolar.vue.
- A unidade é escolhida no login e pode ser trocada no acervo e nos gêneros; fica em usarUnidade.ts (compartilhada e lembrada no navegador): filtra acervo e gêneros e sugere a retirada. O selo da capa conta exemplares aptos, não promete data livre.
- O usuário rejeitou o bloco Mais perto dos livros/Mais perto de você e a faixa 3 unidades/19.500 livros/Até 5 livros na inicial. Não recriá-los.
- Informações institucionais de Porto Alegre, Santa Cruz e Curitiba ficam em dados/bibliotecas.ts, sem funcionários e usuários, retirados a pedido. Não substituir esses números por contagens de contas ou estoque cadastrado.
- Telas ficam em views/publicas, leitor, administracao e desenvolvedor; componentes e CSS são separados por assunto. Manter docs/guia-manutencao.md atualizado ao mover arquivos.
- Telas internas compartilham components/estrutura. Componentes de livro ficam em components/livros. Não duplicar menus/cabeçalhos por tela.
- Usar ícones SVG da Lucide; não usar emojis ou símbolos como ícones. O © do rodapé é texto legal.
- Não usar alert/confirm/prompt nativos. Confirmações usam os modais compartilhados com dialog nativo, foco, Escape e animação curta. Mensagens de formulário ficam próximas aos campos e devem refletir a resposta real da API.
- Conferir celular, tablet, desktop e tela cheia, ausência de sobreposição/overflow, alvos de toque, campos com fonte mínima de 16px, teclado e movimento reduzido.
- Manter rolagem natural. Efeitos simples em CSS; não capturar wheel. Animações devem respeitar prefers-reduced-motion.
- Instagram permanece Em breve até receber o perfil oficial. Não inventar contato, responsável legal ou disponibilidade de livro.

## Gitflow e entrega

- A branch de trabalho solicitada é feature/correcoes, renomeada da branch de correções existente. Não criar outras branches para esta tarefa.
- Atualizar develop nas refs remotas e trazer suas mudanças para a feature antes de integrar. Corrigir conflitos na feature.
- Commits específicos em inglês, com datas reais. Não reescrever histórico ou branches da equipe sem autorização específica.
- O usuário autorizou publicar a feature e fazer PR/merge para develop após testes. Não integrar uma alteração de banco não aplicada que torne develop indisponível; manter PR em rascunho enquanto houver esse bloqueio.
- Main somente por PR aprovado por outro membro. Não fazer push/commit direto ou inventar aprovação. A main foi verificada como desprotegida; a credencial não tem administração. O responsável deve configurar a regra no GitHub.
- Fluxo editável em Excalidraw deve representar as rotas reais da feature. Trello precisa do quadro e sprint reais; não inventar reuniões ou evidências.
- Antes de integrar: builds Docker, testes de regras/permissões, Prettier, diff sem conflitos e revisão das telas. Diferenciar testes com API simulada dos testes reais no alwaysdata.
