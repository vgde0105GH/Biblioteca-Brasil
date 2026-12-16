# Padrões e conferência — Biblioteca Brasil

Padrão visual atualizado em 15/12/2026 para a branch `correcaoFront`. As verificações históricas de backend abaixo mantêm seu escopo e data originais.
Este documento define o padrão atual da interface e do código; substitui os antigos
relatos visuais deste arquivo, inclusive os que mencionavam login com Google.
Não representa aprovação automática para publicação pública.

## Escopo e identidade

- Preservar o fundo verde com a biblioteca e a bandeira em tecido, a marca e a fonte Inter local.
- Telas: inicial, cadastro em duas etapas, login, login Dev, área Dev e termos.
- Não adicionar Google, vendas, cadastro de livros ou retirada funcional nesta etapa.
- Não trocar fundo, cores ou composição durante ajustes de responsividade.
- Instagram permanece “Em breve”, sem link fictício, até receber o perfil oficial.

## Parâmetros visuais

Usar os tokens compartilhados de `frontend/src/assets/padroes-visuais.css`. As regras de composição dos formulários continuam em `estrutura-conta.css`.

| Token | Valor | Uso |
|---|---|---|
| `--verde` | `#00603c` | Ações e destaque institucional |
| `--verde-escuro` | `#00472d` | Texto de destaque e fundo |
| `--dourado` | `#f3d77a` | Destaque na abertura |
| `--tinta` | `#223c30` | Texto principal dos formulários |
| `--suave` | `#627168` | Texto secundário |
| `--borda` | `#d5e0d9` | Controles |
| `--superficie` | `#ffffff` | Cartões e campos |
| `--superficie-suave` | `#f3f7f4` | Superfície auxiliar |
| `--erro` | `#ac293e` | Erro, acompanhado de mensagem |
| `--raio-controle` | `12px` | Campos e controles comuns |

| Região | Parâmetro atual |
|---|---|
| Tipografia | Inter variável local, peso base 400, 16px/1,5; não carregar fonte externa |
| Conteúdo institucional | Largura máxima 1280px; margens laterais 32px, 20px até 700px |
| Abertura | Altura mínima 100svh/100dvh; conteúdo pode crescer em telas baixas |
| Título da abertura | 52–72px no desktop, 44–58px até 950px, 36–47px até 480px |
| Composição do título | Duas linhas no desktop: “Sua próxima história” / “começa aqui.”; permitir quebra no celular |
| Ações da abertura | Altura mínima 58px desktop e 52px celular; 48px em paisagem compacta |
| Formulários | Cartão branco, raio 24px desktop/16px celular; campos 56px login/50px cadastro |
| Ícone de mostrar senha | Botão com área de 44 × 44px e nome acessível |
| Foco | Visível em links, campos e botões; não remover outline sem substituição |

## Responsividade e movimento

- Até 1100px, os formulários usam uma coluna e ocultam a apresentação lateral.
- Até 480px, campos lado a lado passam para uma coluna. Botões devem continuar alcançáveis por rolagem.
- Unidades: três colunas a partir de 900px; abaixo disso, uma coluna com leitura natural.
- Conferir 320px, 390px, tablet, desktop, telas baixas em paisagem e 2560px.
- Conferir 1920 × 1080 e entrada/saída de tela cheia; o conteúdo não pode depender da barra do navegador.
- Não pode haver rolagem horizontal, sobreposição, campos cortados nem navegação escondida.
- A roda do mouse continua nativa: sem captura de wheel, cenas presas ou bloqueio da rolagem.
- O fundo desloca até 16px e recebe sombra progressiva até 0,58 conforme a rolagem.
- Textos entram por blocos, uma vez: cerca de 700–800ms, deslocamento 24–28px e intervalo de 120ms entre unidades.
- Abertura usa entrada finita de 850–950ms; aproximação do fundo dura 5s. Não adicionar repetição infinita ou botão de pausa.
- Botões têm transições de 180–220ms, elevação discreta e feedback ao pressionar.
- `prefers-reduced-motion: reduce` mostra conteúdo diretamente e desativa movimentos.
- Sem IntersectionObserver, o conteúdo precisa permanecer visível. Remover listeners e RAF ao desmontar.

## Conteúdo obrigatório

Os números são institucionais, fornecidos pelo usuário; não são contagem das contas do sistema.
Fonte única: `frontend/src/dados/bibliotecas.ts`.

| Unidade | Estantes | Livros | Títulos | Funcionários | Usuários ligados |
|---|---:|---:|---:|---:|---:|
| Porto Alegre | 50 | 7.500 | 2.500 | 4 | 3 |
| Santa Cruz | 16 | 2.400 | 1.200 | 2 | 2 |
| Curitiba | 64 | 9.600 | 3.200 | 6 | 4 |

Total de exemplares: 19.500. Não somar títulos como se fossem únicos entre unidades.
Apresentar cada cidade com dois parágrafos curtos, sem repetir “Biblioteca” acima do nome,
sem contadores e sem o antigo título “Conheça nossas bibliotecas”.
Manter os três passos de orientação, o convite ao cadastro e o rodapé. Não exibir a introdução ‘Mais perto dos livros…’ nem a faixa de totais ‘3 unidades / 19.500 livros / Até 5 livros’, removidas a pedido do usuário.
O limite informado é cinco livros simultâneos por pessoa; a API de retiradas ainda não existe.
Termos e privacidade em `/termos-de-uso` são uma base: revisar responsável e contato antes de publicar.

## Formulários e navegação

| Caminho | Comportamento |
|---|---|
| `/` | Início, Sobre, Unidades, Entrar e Cadastrar |
| `/cadastro` | Etapa 1: dados pessoais; etapa 2: endereço |
| `/login` | Acesso por e-mail e senha, consulta de sessão e saída |
| `/dev/login` | Acesso de Dev previamente autorizado |
| `/dev` | Área protegida; autorização confirmada pela API |
| `/termos-de-uso` | Termos e âncora de dados pessoais |
| Desconhecido | Retornar ao início |

- Dados pessoais: primeiro nome, sobrenome, e-mail, CPF, telefone, senha e confirmação.
- Endereço: CEP, logradouro, número, complemento opcional, bairro, cidade e UF.
- Senha: 8–128 caracteres; mostrar aviso vermelho quando inválida, sem dica fixa permanente.
- Primeira etapa inválida não avança; focar o primeiro erro. Voltar preserva os valores.
- CEP pode preencher endereço pela BrasilAPI; permitir correção e preenchimento manual se falhar.
- Mostrar envio em andamento, impedir envio repetido, preservar dados em erro e confirmar sucesso.
- Não armazenar senha, token ou autorização no localStorage.
- Usar labels, autocomplete, mensagens associadas aos campos e regiões de aviso acessíveis.

## Padrão do código

| Responsabilidade | Local/padrão |
|---|---|
| Páginas e rotas | `views/` e `router/index.ts`; títulos em português |
| Componentes | `components/`; extrair elementos reutilizáveis por responsabilidade |
| Estado e interação | `composables/`; `<script setup lang="ts">` e interfaces tipadas |
| HTTP | Somente `services/api.ts`, usando Axios e `pedir()`; 204 retorna null |
| Dados e validação | `dados/`, `interfaces/`, `validacoes/`; não duplicar regras/constantes |
| Estilos | `assets/`, separados por região; reutilizar tokens comuns |
| Backend | Pasta por entidade com entity, DTO, service, controller e module |
| Acesso ao banco | Repository TypeORM ou query parametrizada; validação também no servidor |
| Perfis | Categoria atual do banco; nunca confiar no perfil informado pelo navegador |

Nomes descritivos em português, PascalCase em componentes e camelCase em funções.
Manter nomes convencionais do framework (`main.ts`, `App.vue`, DTO/service etc.).
Preferir até aproximadamente 300 linhas por arquivo de código; é um sinal para revisão,
não uma obrigação de quebrar arquivos coesos nem compactar código. Locks e arquivos gerados ficam fora dessa contagem.

Prettier 3.10.1: dois espaços, aspas duplas, ponto e vírgula, largura 80, LF.
`.prettierrc.json` é a fonte da configuração; `.prettierignore` protege segredos e gerados.
`.editorconfig` define UTF-8/LF. `.vscode/` recomenda Vue Official/Prettier e formatação ao salvar código.
Não há lint nem suíte automatizada versionada; os scripts externos de QA não equivalem a uma suíte do projeto.
Instalar/compilar pelo Docker, com `npm ci` e locks versionados. Não usar npm install no host.
Não versionar `.env`, node_modules ou dist; não abrir o `.env` em revisão automatizada.
Ao alterar instruções dos agentes, manter AGENTS.md e CLAUDE.md idênticos.

## Mensagens de commit

Escrever em inglês e descrever o resultado concreto. Evitar mensagens repetidas e genéricas
com “refactor”; usar esse tipo apenas para reorganização interna real.
Exemplos: `feat: add library information with scroll animations`,
`fix: prevent registration fields from overflowing on mobile` e
`docs: define frontend standards and release checks`.
Não alterar arquivos apenas para trocar a mensagem exibida no GitHub.
Renomear um commit publicado exige combinar a reescrita do histórico com a equipe.

## Banco e autenticação: situação real

DBeaver é um cliente opcional para administrar o MySQL; TypeORM é a camada de acesso,
não substitui o servidor MySQL. O banco externo alwaysdata continua necessário.
TypeORM já consulta e grava; `synchronize: false` impede alteração automática das tabelas.
Esta versão não configura migrations. Os scripts em `backend/banco/` são aplicados manualmente,
sem repetir ALTER TABLE em colunas existentes. Nenhuma alteração de esquema é necessária para esta revisão.
Uma futura adoção de migrations revisadas permitiria aplicar o esquema pelo Docker, sem DBeaver.
Não ativar synchronize no banco compartilhado. Ver [migrations do TypeORM](https://typeorm.io/docs/migrations/why/).

`usuarios` contém todos os perfis; `sessoes_usuarios` guarda sessões. Não criar tabela por perfil.
Cadastro público cria somente individual/Usuário. Dev cria Admin e Admin cria Funcionário nas próximas telas;
essas telas de criação ainda não estão implementadas.

A autenticação atual **não é JWT**. Usa token opaco aleatório de 32 bytes em cookie HttpOnly,
SameSite Strict, caminho `/api`, validade de 24h, com hash SHA-256 do token no banco.
Senhas usam scrypt, salt aleatório e comparação com tempo constante; senha_hash não sai na resposta.
O login normaliza e-mail, retorna erro genérico em credencial inválida e substitui a sessão anterior recebida.
Logout revoga a sessão; o guard Dev consulta o perfil atual no backend.

Pendências antes de publicação pública:

- **Média:** não existe limitação de tentativas no cadastro, login comum e login Dev antes do scrypt.
  Implementar e testar limites antes de expor publicamente; não executar teste de carga no banco compartilhado.
  Referência: [limitação de requisições no Nest](https://docs.nestjs.com/security/rate-limiting).
- Conferir HTTPS/proxy e cookie Secure no ambiente final: hoje depende de `requisicao.secure`;
  a revisão local em HTTP não valida esse cenário. Não confiar indiscriminadamente em cabeçalhos de proxy.
- O npm ci do build sinalizou quatro alertas em dependências de produção do backend (três moderados e um crítico); no estágio de build, cinco (quatro moderados e um crítico). São alertas do gerenciador, sem triagem de alcance concluída nesta revisão. Investigar os advisories e atualizar de forma controlada antes de publicar; não executar audit fix --force indiscriminadamente. O frontend não apresentou alertas no build.
- Confirmar o requisito acadêmico: se JWT for obrigatório, a implementação atual não o atende.
- Revisar termos, responsável e contato. Não interpretar esta revisão como garantia completa de segurança.

## Verificação de 07/12/2026

Resultados desta rodada ficam abaixo; preencher somente com evidência executada.
Nenhuma leitura do .env, cadastro real ou alteração de tabelas foi feita nesta rodada.
Os testes de autenticação usam classes reais da imagem Nest com repositórios em memória,
em container sem rede externa. Não comprovam índices, transações ou persistência no MySQL real.

| Verificação | Resultado desta rodada |
|---|---|
| Backend isolado | Passou: cadastro, duplicidade, hash/salt, credencial inválida, normalização, cookies, sessão, rotação, expiração, logout, CORS e guard/perfil Dev |
| Segurança estática | Uma pendência média: tentativas de autenticação/cadastro sem limite |
| Builds Docker | Passaram API/Nest/TypeScript e frontend/vue-tsc/Vite com npm ci; corrigido lock do Lucide já declarado |
| Formulários no navegador | Passaram em sete tamanhos, incluindo 320px e paisagem; etapas, senha, retorno e acesso Dev |
| Fluxos do frontend com API simulada | Passaram cadastro 201/409, CEP/falha/manual, login válido/inválido, sessão ao recarregar, logout e navegação Dev |
| Tela cheia e fallback | Passaram entrada/saída de fullscreen, resize, fundo com scroll e conteúdo sem IntersectionObserver |
| Inicial e conteúdo institucional | Passaram sete tamanhos de 320 × 740 a 2560 × 1440, dados das unidades, navegação, scroll nos dois sentidos, rodapé, termos e movimento reduzido; capturas desktop/celular inspecionadas |
| Formatação e diff | Passaram Prettier 3.10.1 e diff --check; maior arquivo de código: 279 linhas; AGENTS.md e CLAUDE.md idênticos |
| API local anônima | /api e /api/docs: 200; sessões sem autenticação e com token fictício: 401 esperado; sem leitura de registros pessoais |
| Persistência no alwaysdata | Não repetida; não confundir mocks com banco real |
| HTTPS e proxy de publicação | Não verificados |

Evidências externas ao repositório, em C:/Users/MARIANAMACHADO/Projeto Final - senac/:

- revisao-padrao-dev/verificar-autenticacao.cjs: Nest real com repositórios sintéticos, sem rede externa.
- revisao-padrao-dev/conferir-fluxos.cjs: frontend com API simulada; não verifica cookie real do navegador.
- conferir-formularios-responsivos.cjs e conferir-conteudo-verde.cjs: interação e responsividade.
- conferir-final-institucional.cjs: fullscreen e ausência de IntersectionObserver.
- conteudo-institucional-verde/: capturas desktop/celular desta conferência.

Revisão estática de segurança: scan ac8403e5-1e1d-4f0f-a6b1-88fd18068b64, escopo backend/src,
realizada sem subagentes. Relatório local do Codex Security fora do Git.
Veredito: fluxos sintéticos funcionais; publicação pública pendente das verificações e correções acima.

## Conferência do projeto

1. Abrir Docker Desktop e rodar `docker compose build api web`; verificar checagem TypeScript/vue-tsc.
2. Conferir formatação sem instalar no computador:

```powershell
docker run --rm --mount "type=bind,source=${PWD},target=/projeto,readonly" -w /projeto node:24-alpine npx --yes prettier@3.10.1 --check . --ignore-unknown
git -c core.safecrlf=false diff --check
```

3. Rodar `docker compose up -d` e abrir http://localhost:3000; revisar todos os tamanhos e os fluxos acima.
4. Conferir teclado, foco, erros, senha, duas etapas, CEP indisponível, duplicidade, sessão, saída e acesso Dev negado.
5. Conferir tela cheia, scroll nos dois sentidos, termos, âncoras, movimento reduzido e fallback sem observer.
6. Em ambiente de teste autorizado, validar cadastro → API → MySQL e logout real; usar dados fictícios e não expor hashes.
7. Revisar `git status` e diff, incluindo arquivos novos. Manter locks e excluir segredos/gerados do commit.
8. Registrar pendências; não declarar publicação segura enquanto os requisitos de autenticação acima estiverem abertos.

## Padrão das telas internas — 15/12/2026

O frontend usa a mesma identidade nas telas de conta e do leitor. Preservar a biblioteca e a bandeira no fundo público e as animações existentes de rolagem. A área do leitor usa superfícies claras, menu verde e pequenos detalhes dourados.

| Item | Padrão |
|---|---|
| Fonte | Inter local; campos com 16px; labels entre 12px e 14px |
| Títulos internos | 26–36px; peso 650; linha 1,2 |
| Títulos de seção | 20–24px; peso 650 |
| Controles | Raio 12px; altura mínima 44px; campos de conta 52px |
| Cartões | Raio 18–20px; borda clara; sombra discreta |
| Espaçamento | Base de 4px; grupos de 16, 20, 24 e 32px |
| Menu | 244px no computador; recolhível abaixo de 900px |
| Conteúdo interno | Largura máxima 1440px; margens de 18–56px |
| Ícones | Lucide; decorativos com aria-hidden; botão sem texto com nome acessível |
| Hover | 180–220ms; movimento pequeno; não esconder informação essencial |
| Entrada | 420ms; movimento reduzido desativa animação e rolagem suave |
| Janelas | dialog nativo; Escape; foco volta ao controle de origem |
| Capas | Proporção estável; fallback para erro ou imagem vazia; sem ícone de imagem quebrada |

### Ajustes verificados

- Fontes diferentes e menus duplicados foram substituídos pelo padrão compartilhado.
- Pesquisa ignora acentos e tem ação de limpar; notificações têm estado vazio; sair usa a função já existente no serviço de API.
- Perfil e agenda usam feedback na tela e confirmação em dialog; continuam locais/demonstrativos.
- As ações da prévia de empréstimo não afirmam que uma retirada real foi confirmada.
- Arquivos de telas e componentes em português; CadastroLivro da equipe preservado sem criar rota. Nenhuma mudança no banco nesta revisão.

### Verificação no navegador

Ambiente: Chrome via Playwright local; Browser plugin não disponível. Testes isolados em http://localhost:3001; versão validada disponibilizada em http://localhost:3000. API, CEP e capas simulados nos fluxos; nenhum registro real criado ou consultado.

Fluxo: inicial → login/cadastro → acervo → pesquisa, filtros, detalhes, favoritos, perfil e agenda.

| Conferência | Resultado |
|---|---|
| Identidade, título e conteúdo das páginas | 12 rotas, 7 tamanhos; 84 cenários |
| Fonte e rolagem horizontal | Inter em todos os títulos; nenhuma rolagem horizontal |
| Execução/console | Sem erros inesperados; respostas 401/403/503 simuladas e previstas |
| Evidência visual | Capturas antes/depois no computador e celular; abertura em 1920px |
| Interações | Pesquisa, favoritos persistidos, gêneros, senha, duas etapas, CEP manual, login/saída, perfil, agenda, menu e bloqueio Dev |
| Movimento | Fundo acompanha a rolagem; redução de movimento respeitada |
| Compilação e formatação | Docker com TypeScript/vue-tsc e Vite; arquivos alterados conferidos com Prettier 3.10.1 |

Tamanhos: 320×800, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 e 2560×1440. A janela 1920×1080 cobre a composição equivalente a F11; não foi acionado F11 fisicamente.

Limites: somente Chrome, sem testes em Safari/Firefox. Site e API responderam HTTP 200; preflight CORS real retornou 204, origem localhost:3000 e cookies permitidos. Não revalidou cookie real, gravação no MySQL ou envio real de cadastro. Não representa conformidade integral de acessibilidade nem auditoria de segurança.

Scripts e capturas locais ficam fora deste repositório em padrao-front-20261215. O relatório JSON registra os cenários. Para uma próxima revisão, repetir fluxos com dados fictícios em ambiente autorizado.

## Conferência completa da interface — 15/12/2026

Foram conferidas 14 telas/componentes, incluindo estados vazios, preenchidos e com erro.

| Tela | Estados conferidos |
|---|---|
| Inicial | Abertura, unidades, rodapé e paisagem |
| Login | Formulário, campos e acesso pelo teclado |
| Cadastro de usuário | Etapas 1 e 2, erros de dados/endereço e sucesso |
| Login Dev | Formulário e composição |
| Área Dev | Tela autorizada com resposta sintética e nome longo |
| Acervo | Pesquisa, cartões e detalhes |
| Gêneros | Seleção e resultado vazio |
| Favoritos | Lista vazia e preenchida |
| Livros lidos | Lista vazia, preenchida e títulos longos |
| Agenda | Lista vazia/preenchida, detalhes e confirmação de remoção |
| Perfil | Exibição, edição e nomes/bio longos |
| Empréstimos | Estado informativo já existente |
| Termos | Cabeçalho, texto e rodapé |
| CadastroLivro | Formulário preservado, validação e cadastro local |

CadastroLivro continua sem rota no site. Sua conferência usou uma imagem temporária de QA com uma rota adicionada somente dentro do container. Nenhuma rota temporária foi incluída no código publicado.

Tamanhos: 320×740, 390×844, 600×960, 768×1024, 844×390, 900×700, 1024×768, 1280×800, 1440×900, 1920×1080 e 2560×1440.

- Rodada ampliada: 347 cenários, sem erros inesperados, textos essenciais cortados, rolagem horizontal ou campos abaixo de 16px.
- Controles verificados com alvo de toque de pelo menos 44px; botões de menu e janelas têm nome acessível.
- Correções confirmadas: textos longos no perfil; links de toque; cabeçalho/notificações em 600px; foco do menu após Escape; formulário de livros com a mesma estrutura, cores e fonte.
- Acabamento das listas: mais 24 cenários de listas e 6 pesquisas conferiram contagem singular, capas compactas sem cortes e ausência de rolagem horizontal.
- Agenda local: inclusão, prazo de 14 dias, persistência, duplicidade, detalhes, remoção, favoritos e erro de armazenamento passaram em 390px e 1440px.
- Fonte Inter, menus, cabeçalhos, botões, campos, estados vazios e dialogs continuam compartilhados. O fundo público verde e as animações existentes foram preservados.
- Build Docker com TypeScript/vue-tsc e Vite passou. O código de frontend tem no máximo 280 linhas por arquivo nesta conferência.

Ambiente: Chrome com Playwright local; Browser plugin indisponível. API, área Dev e envio de cadastro usaram respostas sintéticas para verificar o frontend; não comprovam autenticação ou gravação reais. Cadastro de livro e agenda foram exercitados no localStorage real de contextos descartáveis do navegador. Nenhum banco foi alterado. Safari e Firefox não foram conferidos.

Evidências locais fora do repositório: padrao-front-20261215/responsivo e responsivo-depois.json. A imagem de QA e suas rotas não devem ser publicadas. Para próximas revisões, o plugin Browser pode ser instalado para facilitar a inspeção diretamente no aplicativo.

### Agendamentos locais

A função de agendamento no componente DetalhesLivro usa chave livrosAgendados, prazo de 14 dias, prevenção de duplicidade e abertura da agenda. O módulo useAgendados.ts existente foi preservado. As ações continuam locais e não confirmam empréstimo no banco.

A .gitattributes mantém Vue, TypeScript e CSS do frontend com quebras LF, alinhadas ao Prettier e EditorConfig, inclusive após trocar de branch no Windows.

### Ícones — padrão obrigatório

Não usar emojis ou emoticons como ícones. Botões, menus, campos, indicadores e estados da interface usam componentes SVG de @lucide/vue. Conferir nome acessível quando não há texto e aria-hidden nos ícones decorativos. A revisão do código atual não encontrou emojis nos componentes de interface. O símbolo de copyright no rodapé é texto legal.

## Movimentos simples da interface

Os efeitos ficam em frontend/src/assets/efeitos-simples.css, importado em main.ts. São feitos com transition e @keyframes: entrada dos cartões em 400ms, intervalos de 60ms, pulso único no ícone SVG ao favoritar em 300ms, pequeno deslocamento de filtros e ícones do menu em 180ms, abertura das notificações e indicação de rolagem pela seta. A seta se move duas vezes e para.

Não há dependência nova nem controle artificial da rolagem. Os efeitos adicionais só são habilitados com prefers-reduced-motion: no-preference; hover é limitado a mouse/ponteiro fino. A animação de entrada usa backwards para que o hover volte a funcionar após a entrada, e foco pelo teclado exibe o cartão imediatamente. Ícones continuam sendo componentes Lucide, sem emojis. Para ajustar, alterar apenas duração em ms, translate em px ou scale no CSS.

Verificação dos efeitos: build Docker e Prettier aprovados. No Chrome via Playwright, 390px e 1440px foram conferidos com movimento normal e reduzido. Passaram: entrada dos cartões, hover após a entrada, filtros, favoritos persistidos, pulso do ícone, menu, notificações, seta com duas repetições, rolagem natural e ausência de erros de execução. Capas foram simuladas; não houve chamadas ao banco. Capturas e resultados ficam fora do repositório em padrao-front-20261215/efeitos.
