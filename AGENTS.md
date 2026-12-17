# Instruções para agentes — Biblioteca Brasil

Manter `AGENTS.md` e `CLAUDE.md` com conteúdo idêntico. O projeto é acadêmico: explicar alterações em português, com passos pequenos e formas claras de testar.

## Stack e execução

- Frontend: Vue 3, TypeScript, Vue Router, Axios e `<script setup lang="ts">`.
- Backend: NestJS 11, TypeORM e mysql2. Organizar funcionalidades em módulos, DTOs, controllers e services; entidades de apoio podem compartilhar o módulo do domínio.
- MySQL online no alwaysdata. Não criar banco local ou container MySQL. DBeaver é apenas um cliente opcional.
- Dependências, builds e testes são executados pelo Docker. Não usar npm install/create, nest new/generate no computador. Editar manifestos e atualizar lockfiles pelo Docker.
- Subir: `docker compose up --build`; site em localhost:3000 e API em localhost:8080. Compilar: `docker compose build api web`. Parar: `docker compose down`.
- Os lockfiles de backend/frontend são necessários. Manter dependências locais ignoradas pelo Git quando necessárias para o VS Code reconhecer tipos; não versionar node_modules ou dist.

## Banco e dados pessoais

- Credenciais ficam somente no .env da raiz. Não abrir, mostrar, versionar ou registrar seu conteúdo. O arquivo .env.example contém apenas placeholders.
- `synchronize: false` deve permanecer. Não executar DDL na inicialização da API.
- O comando TypeORM `node dist/banco/atualizar-inventario.js --aplicar` é uma manutenção explícita e verifica colunas antes de criar/adicionar. Não executar no banco compartilhado sem autorização para essa atualização concreta.
- A ampliação de seis para nove tabelas está preparada na feature/correcoes; sua aplicação foi bloqueada pela revisão automática e aguarda confirmação explícita do usuário. Não afirmar que bibliotecas/acervo_livros/exemplares já existem antes de verificar.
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

- Preservar a identidade da Biblioteca Brasil: fundo verde com biblioteca e bandeira, Inter local, tokens compartilhados, formulários em duas etapas e cores existentes.
- O usuário rejeitou o bloco Mais perto dos livros/Mais perto de você e a faixa 3 unidades/19.500 livros/Até 5 livros na inicial. Não recriá-los.
- Informações institucionais de Porto Alegre, Santa Cruz e Curitiba ficam em dados/bibliotecas.ts. Não substituir esses números por contagens de contas ou estoque cadastrado.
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
