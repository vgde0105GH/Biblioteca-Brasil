# AGENTS.md

Instruções para agentes de IA (assistentes de código) que trabalham neste repositório.
O conteúdo é o mesmo do `CLAUDE.md`: ao mudar um, mude o outro também.

# Projeto Final Senac

```
Navegador (Vue 3)  →  API NestJS (Node)  →  MySQL no alwaysdata
localhost:3000        localhost:8080         (online, fora do Docker)
```

## Stack
- backend/: API NestJS 11 (TypeScript) + TypeORM + mysql2
- frontend/: Vue 3 + Vite, TypeScript, Vue Router, Axios e `<script setup lang="ts">`
- Banco: MySQL online no alwaysdata. Não criar container nem banco local.

## Tudo roda no Docker
- Use o Docker para instalar dependências e compilar. Não use npm install, npm create nem nest new/generate no computador.
  Escreva os arquivos diretamente; os pacotes são baixados no build do Docker.
  Para adicionar um pacote, edite `backend/package.json` ou `frontend/package.json` à mão.
- Subir tudo: `docker compose up --build` (site em http://localhost:3000, API em http://localhost:8080)
- Conferir se compila: `docker compose build api` e `docker compose build web`. O build do frontend roda a checagem de tipos com `vue-tsc`.
- Desligar: `docker compose down`
- Não há testes automatizados nem lint. As rotas da API são testadas à mão com
  `backend/usuarios.http` (extensão REST Client do VS Code) ou pelo Swagger em
  http://localhost:8080/api/docs (configurado em `backend/src/main.ts`).

## Arquitetura (o que não é óbvio)
- **Backend em módulos do Nest**: cada entidade tem uma pasta em `backend/src/` com
  `*.entity.ts` (tabela), `*.dto.ts` (dados enviados pelo cliente), `*.service.ts` (acesso ao banco via `Repository` do TypeORM),
  `*.controller.ts` (rotas) e `*.module.ts`. O módulo é importado em `src/app.module.ts`.
- **TypeORM com `synchronize: false`**: as tabelas já existem no alwaysdata e o TypeORM
  nunca as altera. Tabela nova = executar o SQL manualmente no DBeaver. Nesta etapa, a aplicação usa usuarios e sessoes_usuarios para cadastro e login.
- **Banco**: chega pelas variáveis `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
  (do `.env`, via `env_file` do compose), lidas em `src/app.module.ts`. Sem elas a API não
  sobe. O formato está em `.env.example`.
- **URL da API no frontend é fixada no build**: `VITE_API_URL` é um build arg do Docker
  (definido em `compose.yaml`) e é incluído no build do Vite. É `localhost:8080` porque quem chama
  a API é o navegador, não o container. Mudou o valor? Precisa rebuildar a imagem `web`.
- **Frontend em produção**: o build do Vite é servido por nginx; `frontend/nginx.conf` manda
  qualquer rota para `index.html` (necessário para o Vue Router com `createWebHistory`).
- `frontend/src/services/api.ts` usa uma instância do Axios e tem a função base `pedir()` (lança erro se a resposta não for ok e
  retorna `null` em 204). Novas chamadas devem usá-la. Alias `@` = `frontend/src`.

## Adicionar uma nova entidade (caminho completo)
1. Pasta `backend/src/<entidade>/` com entity, DTO, service, controller (`@Controller('api/...')`)
   e module; importar o module em `backend/src/app.module.ts`. Para o Swagger: `@ApiProperty`
   nos campos da entity e do DTO, `@ApiTags`/`@ApiOperation`/`@Api...Response` no controller
   (modelo: `src/usuarios/`). O corpo das rotas usa o DTO, nunca `Partial<Entidade>`.
2. Exemplos das rotas em `backend/usuarios.http`
3. Funções em `frontend/src/services/api.ts`
4. View em `frontend/src/views/` + rota em `frontend/src/router/index.ts`
5. Atualizar a tabela de rotas no `README.md`

## Regras
- Os dados do banco ficam só no .env da raiz. Nunca escrever senha no código.
- Não abrir nem mostrar o conteúdo do .env.
- SQL sempre com parâmetros (métodos do Repository ou `?` em query manual), nunca juntando texto.
- Rotas da API começam com /api/. CORS liberado só para http://localhost:3000.
- Toda chamada HTTP do frontend fica em `frontend/src/services/api.ts`.
- Nomes de variáveis, funções e comentários em português, seguindo o código existente.

## Como me ajudar
- Sou estudante: explique cada mudança em português, de forma simples.
- Trabalhe em etapas pequenas e diga como eu testo cada uma.

## Etapa atual da interface

- O frontend contém tela inicial, termos de uso, cadastro, login comum e acesso Dev, solicitados pelo usuário.
- A tela inicial fica em /. Seus botões abrem /login e /cadastro. Caminhos desconhecidos voltam ao início.
- Tela inicial, cadastro e login estão autorizados. Não recriar livros ou retiradas sem solicitação.
- Manter node_modules local para o VS Code reconhecer imports e tipos; não incluir no Git.

## Perfis e hierarquia autorizada

- O sistema reconhece Devs, Admins, Funcionários e Usuários.
- O cadastro público cria somente Usuários (categoria individual).
- Apenas o acesso Dev e sua área protegida estão implementados nesta etapa.
- A primeira conta Dev é autorizada manualmente no DBeaver a partir de cadastro existente,
  usando backend/banco/autorizar-primeiro-dev.sql. Não criar senha padrão nem cadastro público Dev.
- Regra para as próximas telas: Dev cria Admins; Admin cria Funcionários.
- Não implementar criação ou painéis de Admins/Funcionários sem a próxima solicitação.
- Permissões devem ser verificadas no backend com a categoria atual do banco;
  nunca confiar em perfil enviado pelo navegador ou salvo no localStorage.
- Categorias individual e institucional correspondem ao perfil Usuário para compatibilidade.
- Acesso Dev em /dev/login e área protegida em /dev. Instruções em docs/perfis-e-acesso-dev.md.

- O acesso é somente por e-mail e senha. O login com Google foi removido a pedido do usuário; não reintroduzir sem solicitação.

## Informações institucionais na página inicial

- A página inicial exibe as bibliotecas Porto Alegre, Santa Cruz e Curitiba abaixo da abertura, com animações ao rolar.
- Os números foram fornecidos pelo usuário e ficam em frontend/src/dados/bibliotecas.ts. Não substituí-los pela contagem de contas do sistema.
- Esta seção é informativa; não autoriza recriar módulos de livros ou retiradas nem novas tabelas.
- Respeitar movimento reduzido e manter todos os valores legíveis para leitores de tela.

- Na apresentação das bibliotecas, manter o fundo verde ilustrado contínuo do início. O usuário rejeitou a seção branca; manter a sombra progressiva na passagem para as informações e a entrada por blocos, sem capturar roda do mouse ou impedir rolagem natural.

- Apresentar o acervo e a equipe de cada unidade em dois parágrafos curtos, com as três unidades lado a lado no computador, centralizadas e com entrada suave por bloco ao aparecer na rolagem. Em telas estreitas, adaptar para uma coluna legível. Não apagar palavras isoladas nem prender a tela com sticky. Preservar todos os números fornecidos, sem contadores ou painéis de indicadores.

## Formatação do código

- Usar a configuração .prettierrc.json da raiz: 2 espaços, aspas duplas e largura de referência de 80 caracteres.
- Executar Prettier 3.10.1 pelo Docker. A .prettierignore exclui .env, dependências, builds, arquivos de lock, documentação e imagens.
- Não compactar código nem dividir arquivos sem uma responsabilidade clara apenas para diminuir linhas.
- Formatação não altera a autenticação: atualmente são sessões opacas por cookie, não JWT. Não afirmar conformidade com JWT sem implementação e verificação próprias.

## Conteúdo público autorizado

- Manter o visual verde ilustrado na inicial. Sobre o site, convite de cadastro e rodapé complementam esse visual, com entrada suave ao rolar.
- Termos de uso e privacidade ficam em /termos-de-uso. O texto é uma base para revisão antes da publicação; não inventar responsável nem contato.
- O Instagram permanece como Em breve até receber o perfil oficial em frontend/src/dados/redes-sociais.ts.

- A pedido do usuário, não exibir o bloco ‘Mais perto dos livros. Mais perto de você.’ e seu parágrafo, nem a faixa de totais ‘3 unidades / 19.500 livros / Até 5 livros’. Preservar os passos de orientação, os textos das três unidades, o convite ao cadastro e o rodapé.

## Mensagens de commit

- Escrever os commits em inglês, com descrição específica do resultado da alteração.
- Não repetir mensagens genéricas como "refactor components for improved readability and structure".
- Usar feat para funcionalidades, fix para correções, style para acabamento visual e docs para documentação. Reservar refactor para reorganização interna real, sempre com descrição concreta.
- Não criar commits vazios nem alterar arquivos sem necessidade para mudar a mensagem exibida na lista do GitHub.
- Não reescrever commits já publicados ou de integrantes da equipe sem autorização específica.

## Padrão visual compartilhado

- Tokens, fonte Inter local, foco e movimento reduzido ficam em frontend/src/assets/padroes-visuais.css. Usar os mesmos valores nas telas públicas e internas.
- Páginas do leitor usam components/layout/LayoutBiblioteca.vue. Menu, cabeçalho, estados vazios e dialog são compartilhados. Componentes de livros ficam em components/livros.
- Arquivos de telas usam nomes em português: CatalogoLivros, GenerosLivros, LivrosFavoritos, LivrosLidos, LivrosAgendados e PerfilUsuario. As rotas existentes são preservadas.
- Estilos de responsabilidade própria ficam em assets; componentes usam scoped quando necessário. Não duplicar menu e cabeçalho por tela.
- As telas de acervo existentes foram padronizadas visualmente. Não afirmar que dados locais, edição de perfil ou ações demonstrativas foram gravados no banco. Não implementar empréstimos no backend sem nova solicitação.
- Dialogs usam dialog nativo para foco, Escape e bloqueio do conteúdo de fundo. Menus no celular devem ter controles de 44px e aria-expanded.
- O fluxo de autenticação continua com cookies; não imprimir credenciais, resposta da conta ou erros HTTP completos no console.

## Ícones da interface

- Usar ícones SVG da biblioteca Lucide, já instalada em @lucide/vue, nos botões, menus, campos e estados da interface.
- Não usar emojis, emoticons ou caracteres soltos como substitutos de ícones.
- Ícones decorativos recebem aria-hidden; controles sem texto precisam de nome acessível em português. Manter tamanhos e espessuras coerentes com o componente compartilhado.

## Movimentos simples

- Os efeitos adicionais ficam em frontend/src/assets/efeitos-simples.css, usando transition e @keyframes. Manter código curto, comentado em português e fácil de ajustar.
- Entradas e respostas aos cliques são curtas; a indicação de rolagem se repete apenas duas vezes. Respeitar prefers-reduced-motion e manter a rolagem natural.
- Conferir se foco, cliques e hover continuam funcionando após as animações; ícones permanecem SVG da Lucide.
