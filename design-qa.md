# Acabamento visual do acesso — Biblioteca Brasil

Data: 30/11/2026.
final result: passed

## Objetivo e referência

Preservar o layout que o usuário aprovou e melhorar a consistência pensando na pessoa que acessa a biblioteca.
Fonte visual: print enviado pelo usuário nesta conversa, 1919 × 1079 px, incluindo o Chrome e a barra do Windows.
A área útil é aproximadamente 1919 × 910 CSS px. O print foi visualizado diretamente na conversa;
nenhum dado pessoal do print foi copiado para as verificações.
Também foi mantida a composição aprovada da referência anterior, 1813 × 868 px.

## Mudanças verificadas

| Região | Acabamento |
|---|---|
| Paleta | Cores comuns para texto, verde, bordas, superfícies e erros |
| Formulário | Campos, ícones e foco com a mesma identidade em login e cadastro |
| Autofill | Removida visualmente a faixa azul do Chrome, mantendo os valores e o preenchimento automático |
| Ações | Botões com bordas e raios coerentes; Acessar com maior destaque |
| Cadastro | Progresso com números destacados, setas de avançar/voltar e acesso ao login mais direto |
| Texto | Mensagem de acesso mais acolhedora e rodapé de cadastro sem repetição |

A fonte Inter, o fundo, a marca, a composição e todos os campos foram preservados.
O texto auxiliar passou a ser Acesse sua conta e continue sua leitura.
O rodapé do cadastro passou a ser Já tem uma conta? Entrar.
Não foram adicionados novos campos nem controles sem função.
Foi retirado um caractere solto antes do script da etapa de endereço.

## Evidência visual e comparação

Chrome local por Playwright, com autorização anterior do usuário.
Browser plugin not available: usada a alternativa Playwright.
Capturas em densidade 1, sem moldura de emulador. Conferidas larguras de 320, 390, 768, 1024, 1440 e 1813 px;
altura de 844 no celular, 1000 no desktop intermediário e 868 na referência de 1813 px.
Foram comparados fonte, hierarquia, paleta, bordas, ícones, estados do campo e alinhamento das ações.
Não há corte dos controles, rolagem lateral, sobreposição ou faixas extras no login.

Evidência externa ao repositório em C:/Users/MARIANAMACHADO/Projeto Final - senac/:
- acabamento-biblioteca/autofill-antes.png: estado azul reproduzido em 1440 × 1000.
- verificacao-layout/acabamento-autofill.png: mesmo tamanho e estado, após o acabamento.
- revisao-acesso-profissional/login-1813.png e login-320.png: composição e celular estreito.
- revisao-acesso-profissional/cadastro-1440.png: primeira etapa e novo progresso.
- verificacao-layout/cadastro-final-endereco.png: segunda etapa, CEP e ações.
As capturas completas e as regiões dos campos e ações foram abertas para inspeção.

[P2 corrigido] O azul do preenchimento automático não acompanhava a paleta do site.
O estado real :autofill foi forçado pelo protocolo do Chrome em um perfil isolado, com dados fictícios.
Antes: fundo rgb(232, 240, 254), sem sombra interna e texto preto.
Depois: superfície branca por sombra interna e texto rgb(34, 60, 48), mantendo os valores e a senha mascarada.
A cor nativa de fundo ainda existe no estilo do navegador, mas fica visualmente coberta pela superfície do campo.
Não restam problemas visuais P0/P1/P2 identificados nesta revisão.

## Comportamento e limites

Build no Docker e vue-tsc passaram. Os testes verificaram fonte, tamanho dos controles, responsividade,
campo inválido e foco, máscaras, senha, Enter, CEP, retorno preservando dados, cadastro, duplicidade,
login por senha, conexão Google simulada e saída. Console sem erros ou avisos da aplicação.
O 401 ao consultar sessão sem autenticação é esperado.
Animações finitas e preferência por movimento reduzido foram preservadas.
SDK e API simulados nas verificações; nenhum registro gravado no MySQL.
O backend, SQL, configuração Google e .env não foram alterados nesta etapa.
A ativação do Google continua documentada em docs/ativar-acesso-google.md.


## Tela inicial e navegação — 30/11/2026

final result: passed

A solicitação seguinte acrescentou uma tela inicial em /, mantendo o visual aprovado e os formulários.
InicioBiblioteca.vue reutiliza LayoutConta, a marca, o fundo e os botões existentes; inicio-biblioteca.css
contém apenas os ajustes de título e ações. O botão Entrar abre /login; Cadastrar abre /cadastro.
A marca e o link Voltar para o início retornam a /. Caminhos desconhecidos também retornam a /.
AGENTS.md e CLAUDE.md permanecem idênticos; a documentação registra as três rotas.

Chrome local por Playwright, com autorização anterior. Browser plugin not available.
Fluxo conferido: início → Entrar → login → recarga → retorno → Cadastrar → cadastro → recarga → marca → início.
Larguras 320, 390, 768, 1440 e 1813 px; alturas 900 px e 868 px na referência de 1813.
Página identificada pelo título Início | Biblioteca Brasil, conteúdo visível, um h1, sem campos na página inicial,
sem overlay de erro, sem erros de execução ou rolagem lateral e com áreas de ação de pelo menos 44 px.
O 401 da consulta de sessão desautenticada foi esperado e simulado. Nenhum dado gravado no banco.

[P2 corrigido] O estilo geral dos links sobrepunha a cor do botão Entrar. O seletor do botão agora
preserva texto branco em links e botões, confirmado por estilo computado e captura visual.
Não restam problemas P0/P1/P2 identificados nesta extensão.

Evidências externas: C:/Users/MARIANAMACHADO/Projeto Final - senac/tela-inicial-biblioteca/
inicio-1813.png, inicio-1440.png, inicio-768.png, inicio-390.png e inicio-320.png.
Capturas de 1813 e 320 px abertas para inspeção; composição preservada com a nova chamada e os dois links.

docker compose up -d --build web passou, incluindo vue-tsc e Vite.
As verificações existentes de tipografia/responsividade em seis larguras e do cadastro em duas etapas passaram.
Animações finitas e preferência por movimento reduzido preservadas. git diff --check passou.
Firefox/Safari e autenticação real não foram testados nesta extensão de navegação.

## Refinamento da página inicial e movimento — 30/11/2026

final result: passed

A pedido do usuário, a tela inicial ganhou uma composição aberta: marca compacta no topo,
um único título, destaque dourado em história e ações abaixo. O bloco branco e a apresentação
duplicada foram retirados apenas da página inicial. Login e cadastro mantêm o layout existente.
Todo o texto e os controles são Vue/HTML, com o fundo já existente e sem novas dependências.

Conceito criado pelo Image Gen integrado, a partir da captura anterior, e inspecionado:
C:/Users/MARIANAMACHADO/.codex/generated_images/01a1ccc1-587e-7df0-a495-79ec6341a9ae/exec-279deb8e-c3aa-4ebb-9884-b2423ebd5291.png.
Brief: mesma biblioteca verde e bandeira, marca compacta, título branco/dourado,
ações Entrar e Cadastrar, sem cartão, conteúdo adicional ou navegação fictícia.
O conceito é referência visual; o fundo de produção continua sendo o arquivo existente.

Foram comparados no view_image o conceito e a captura de 1813 × 868: composição aberta,
proporção e posição da marca, hierarquia do título, paleta, fundo e bandeira, texto auxiliar,
geometria e contraste das ações. Texto principal preservado, sem novos rótulos ou seções.
Diferenças intencionais: fonte Inter local, botões de 200 × 58 px e adaptação móvel de 36–47 px.
Não foram identificados cortes, sobreposições ou problemas visuais P0/P1/P2 nas capturas revistas.

Movimento: entrada escalonada das três linhas, entrada do texto e ações, aproximação do fundo
por cinco segundos ao abrir/recarregar, elevação dos botões e deslocamento da seta ao passar o mouse.
Animações são finitas e desligadas com prefers-reduced-motion. A preferência no fundo foi corrigida
durante a verificação, com confirmação do estilo computado. Os botões também respondem ao toque.

Chrome local por Playwright autorizado; Browser plugin not available.
Conferidos 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 650,
1440 × 900 e 1813 × 868. Capturas em:
C:/Users/MARIANAMACHADO/Projeto Final - senac/novo-inicio-biblioteca/inicio-*.png.
Capturas de 320, 390, 1366 e 1813 px abertas para inspeção.
Início → Entrar → login → voltar → Cadastrar → cadastro → marca → início passou em sete tamanhos.
Identidade da página, título único, conteúdo renderizado, ausência de overlay, controles visíveis
sem rolagem, áreas de toque, ausência de rolagem lateral e console sem erros da aplicação passaram.
Animações e elevação real do botão verificadas no navegador. Sessão/configuração Google simuladas;
nenhum registro gravado no MySQL. Autenticação real e outros navegadores fora deste ajuste visual.
docker compose up -d --build --no-deps web, vue-tsc, Vite e git diff --check passaram.

## Login e cadastro: acabamento e movimento — 01/12/2026

final result: passed

Telas alinhadas à página inicial: marca compacta, destaque dourado, cartões arredondados,
campos suaves, tipografia coerente, foco visível e etapas destacadas. Mantidos todos os campos,
validações, consulta de CEP, navegação, senha visível/oculta e acesso Google existente.
Sem novas dependências ou alterações de banco nesta revisão visual.

Conceitos do Image Gen integrado, usando as telas anteriores como referência:
C:/Users/MARIANAMACHADO/.codex/generated_images/01a1ccc1-587e-7df0-a495-79ec6341a9ae/
exec-a9df5e08-4d34-4247-9311-56b6bd397c3a.png (login) e
exec-0a9d0881-44bf-412f-b6d7-02fa5cd88092.png (cadastro).
Brief: preservar fundo, cores, campos e fluxo, reduzir a marca e organizar cartões, entradas e ações.
Conceitos e capturas finais abertos no view_image. Comparados: marca, título de boas-vindas,
paleta verde/dourado, campos e foco, cartões, progresso, botões e composição do fundo.
Diferenças intencionais: Inter local, tamanhos de fonte ajustados à leitura, retorno ao início
também no cadastro (ausente no conceito gerado), ícones existentes e todos os campos preservados.
Não há novos textos acima do conteúdo, seções, recursos simulados ou controles sem função.

Entrada dos cartões e campos em sequência, aproximação inicial do fundo por cinco segundos,
elevação dos botões e setas ao passar o mouse e resposta ao toque. Avanço e retorno de etapas
com direções opostas, foco no primeiro campo após a transição e preservação dos dados.
Animações finitas; preferência por movimento reduzido verificada inclusive no fundo.
Revisados estados de erro, sucesso, sessão e primeira/segunda etapas.

Browser plugin not available; Chrome com Playwright autorizado.
Responsividade conferida em 320, 390, 768, 1024, 1440 e 1813 px; homepage também em 1366 px.
Identidade, título único, conteúdo não vazio, ausência de overlay e rolagem lateral passaram.
Console sem erros da aplicação; 401 de sessão sem autenticação esperado e simulado.
Capturas externas em C:/Users/MARIANAMACHADO/Projeto Final - senac/refinamento-formularios/:
login-desktop.png, cadastro-desktop.png e endereco-desktop.png (1813 × 868), abertas para inspeção.
Capturas móveis em revisao-acesso-profissional/login-320.png e cadastro-320.png também inspecionadas.
Sem problemas visuais P0/P1/P2 identificados na revisão.

docker compose up -d --build passou: backend, vue-tsc e Vite.
Verificações externas passaram: cadastro completo com CEP, erros, retorno e duplicidade;
login por senha, vínculo Google e saída com API/SDK simulados; navegação da homepage;
movimentos reais de cartões, fundo, botões e transições. Sem registros gravados no banco.
Autenticação real Google e Firefox/Safari não foram exercitados nesta revisão.
Cinco commits locais solicitados pelo usuário, com mensagens em inglês e datas de autoria e
registro explícitas: três em 30/11/2026 e dois em 01/12/2026. Nenhum push nesta etapa.

## Reconhecimento de perfis e acesso Dev — 01/12/2026

final result: passed

Solicitação: reconhecer Dev, Admin, Funcionário e Usuário; implementar agora somente o acesso Dev,
registrando para depois Dev cria Admins e Admin cria Funcionários. Regra persistida em AGENTS.md,
CLAUDE.md, README e docs/perfis-e-acesso-dev.md. Cadastro público continua restrito a individual.
Categorias individual/institucional são expostas como usuario; demais categorias mantêm seus perfis.

Login compartilhado foi extraído para AcessoConta.vue e usarAcessoConta.ts, com duas views pequenas.
Dev usa /dev/login e /dev; o link Área de desenvolvedores está no rodapé do login comum.
O visual e movimento reutilizam a interface aprovada: Inter, cartões brancos, verde/dourado,
campos suaves, foco visível, setas e animações finitas, com respeito ao movimento reduzido.
Trata-se de extensão dos componentes existentes, sem novos recursos visuais gerados.
Capturas de 1813 e 320 px do login Dev e da área Dev inspecionadas no view_image;
comparados marca, fundo, hierarquia, paleta, campos, botões, foco e quebra em celular.
Mudanças intencionais de conteúdo: Acesso Dev, indicação de conta de desenvolvedor e retorno ao login
comum; área autenticada com confirmação, nome e sair. Sem telas de criação de Admins/Funcionários.
Nenhum problema visual P0/P1/P2 identificado nas telas verificadas.

Browser plugin not available; Chrome por Playwright autorizado anteriormente.
Responsividade Dev em 320, 390, 768, 1024 e 1813 px. Capturas externas em
C:/Users/MARIANAMACHADO/Projeto Final - senac/acesso-desenvolvedor/login-dev-*.png e area-dev-*.png.
Verificados: navegação do link, rota protegida, senha errada, acesso negado para outros perfis,
login Dev, identificação dos quatro perfis, recarga, logout, perda de perfil e localStorage vazio.
Sem overlay, página vazia, rolagem lateral ou erros da aplicação. 401/403 previstos nas recusas.
Respostas da API simuladas nos testes de navegador, sem conta real nem escrita no banco.

Backend testado via HTTP com controllers e guard reais Nest em módulo isolado no Docker,
usando repositórios simulados: autenticação, 401/403, sessão HttpOnly/SameSite, login de todos
os perfis, categoria atual a cada consulta, corpo com perfil forjado sem efeito, cadastro público
sem elevar privilégio, rotação de token, expiração e logout. Não acessou o MySQL.
Servidor publicado confirmou rotas, respostas 401 sem login e enum de perfis no Swagger.
Validação de assinatura e claims Google, login comum, cadastro em duas etapas e homepage
continuaram passando nas verificações existentes. Builds Nest, vue-tsc e Vite passaram.

Para autorizar a primeira conta Dev: backend/banco/autorizar-primeiro-dev.sql usa e-mail informado
manualmente no DBeaver, altera apenas uma conta individual existente e encerra suas sessões.
SQL não foi executado no alwaysdata. Nenhuma tabela/coluna nova, senha padrão, segredo ou
credencial foi adicionada. O .env não foi aberto. Roteamento do navegador não substitui o guard:
as permissões são conferidas no servidor a partir da sessão e da categoria atual no banco.
Limites: autorização manual pendente do usuário; autenticação real Dev depende desse passo;
SQL não executado em banco real; Firefox/Safari não exercitados. Testes e capturas temporários
ficam fora do repositório. Nenhum commit ou push feito nesta etapa.

## Remoção do login Google — 01/12/2026

final result: passed

A pedido do usuário, acesso agora somente por e-mail e senha. Removidos o botão de entrar,
o vínculo de conta na sessão autenticada, divisor, SDK, funções HTTP, interfaces, estilos,
marca, controller/service/entity Google, DTO, SQL de criação do vínculo e guia de ativação.
Retirada google-auth-library do package.json; lock já não continha essa dependência.
README, exemplos HTTP e instruções AGENTS/CLAUDE atualizados, mantendo a hierarquia dos perfis.
Nenhuma alteração de dados/tabelas no banco e nenhuma leitura do .env.
Tabela de vínculos antiga, se existir, pode continuar sem uso. Nenhum DROP necessário.

Build no Docker passou para Nest, vue-tsc e Vite. npm informou alertas em dependências restantes;
esta remoção não incluiu atualização dessas versões nem auditoria de vulnerabilidades.
Chrome via Playwright autorizado, Browser plugin not available.
Login sem Google conferido em 320, 390, 768, 1440 e 1813 px, com capturas desktop e celular
inspecionadas: cartão, campos, alinhamento, botões, marca, foco e paleta preservados.
Capturas externas: C:/Users/MARIANAMACHADO/Projeto Final - senac/remover-acesso-google/
login-somente-senha-1813.png e login-somente-senha-320.png.

Conferidos título da página, conteúdo visível, ausência de overlay, erros de execução,
rolagem lateral, botão Google, conexão Google, SDK e requisições para a integração removida.
Login por senha, erro de senha, recarga e logout passaram com API simulada, sem gravação real.
Servidor publicado: rotas Google retornam 404 e não aparecem no Swagger.
Regressão de cadastro em duas etapas, responsividade e fluxo Dev passou; backend com controllers
e guard reais em módulo Nest isolado e repositórios simulados confirmou os quatro perfis,
recusas 401/403, cadastro público restrito, revogação, expiração, rotação e logout.
Nenhum problema visual P0/P1/P2 identificado nesta alteração localizada.
Autenticação com credenciais reais e Firefox/Safari não exercitados. Sem commit ou push nesta etapa.

## Cadastro integrado ao MySQL real — 01/12/2026

final result: passed

Solicitação: conectar cadastro ao backend, visualizar contas no DBeaver e esclarecer tabelas dos perfis.
Código já estava ligado: Vue → Axios POST /api/usuarios → Nest/TypeORM save → MySQL alwaysdata.
Nenhuma alteração de runtime foi necessária. Conferida a estrutura das duas tabelas e a categoria enum,
sem abrir o .env, exibir valores da conexão ou listar registros pessoais existentes.
O banco já possuía uma conta individual; nenhuma tabela ou coluna faltava.

Chrome via Playwright autorizado, Browser plugin not available, viewport 1440 × 1000.
Formulário real, sem interceptação nem simulação de API: preenchimento das duas etapas com conta
fictícia exclusiva, cadastro HTTP 201, confirmação visual, consulta parametrizada no banco real
confirmando o mesmo id, categoria individual e senha protegida. Login HTTP 200 e sessão real
confirmados no MySQL; recarga preservou a sessão e logout removeu sua sessão.
Limpeza limitada à conta de teste, usando e-mail exclusivo, CPF sintético, nome e categoria como filtros.
O total de contas voltou ao original. Nenhuma conta preexistente foi alterada ou excluída.
Campos, credenciais e token de teste não foram registrados no relatório.
Captura externa: C:/Users/MARIANAMACHADO/Projeto Final - senac/conferir-cadastro-banco/cadastro-real-confirmado.png.
Resultado externo: conferir-cadastro-banco/resultado.json na mesma pasta de trabalho.

Adicionados backend/banco/consultar-usuarios.sql (somente leitura) e docs/cadastro-no-dbeaver.md.
Dev, Admin, Funcionário e Usuário usam usuarios.categoria; sessoes_usuarios armazena as sessões.
Não são necessárias tabelas separadas por perfil, nem scripts de criação adicionais neste banco.
Para ver novas contas no DBeaver, usar a mesma conexão/banco da API e executar novamente o SELECT
ou atualizar a aba Dados. Novas telas de Admins/Funcionários continuam fora desta etapa.
Nenhuma migração ou DDL executada. Sem commit/push, alteração de senha ou leitura do .env.

## Informações das bibliotecas ao rolar — 02/12/2026

final result: passed

Solicitação: informações de Porto Alegre, Santa Cruz e Curitiba abaixo da abertura da tela inicial,
aparecendo conforme a rolagem com movimento. Preservados exatamente os quinze números fornecidos:
Porto Alegre: estantes 50, livros 7500, títulos 2500, funcionários 4, usuários 3;
Santa Cruz: estantes 16, livros 2400, títulos 1200, funcionários 2, usuários 2;
Curitiba: estantes 64, livros 9600, títulos 3200, funcionários 6, usuários 4.

Conceito de seção do Image Gen integrado, inspecionado no view_image:
C:/Users/MARIANAMACHADO/.codex/generated_images/01a1ccc1-587e-7df0-a495-79ec6341a9ae/exec-e3757df1-e404-48af-a0cc-fff51641b575.png.
Brief: seção editorial branca, tipografia Inter, verde/dourado, três faixas, cinco indicadores por
unidade, sem métricas inventadas, fotografias novas, mapas, cartões ou controles sem função.
Comparados título, texto auxiliar, separadores, paleta, alinhamento das unidades e números,
tipografia, marcadores dourados e link de retorno. Implementação respeita a composição do conceito;
Inter local e medidas CSS calibradas para leitura e responsividade são diferenças intencionais.
Acima da dobra, texto e ações do início preservados; acrescentado somente o convite à nova seção.
O fundo ilustrado permanece restrito à abertura para não esticar sobre as informações.

Dados separados em dados/bibliotecas.ts, tipados pela interface biblioteca-resumo.interface.ts.
InformacoesBibliotecas e ResumoBiblioteca reutilizam a apresentação de cada unidade; o composable
usarAnimacaoBiblioteca concentra IntersectionObserver, contagem por requestAnimationFrame,
cancelamento e preferência de movimento. Código e nomes em português; sem novas dependências.
Não representa contagem ao vivo de contas do banco nem autoriza módulos de livros/retiradas.
AGENTS.md e CLAUDE.md atualizados com conteúdo idêntico para preservar essa distinção.

Browser plugin not available: Chrome com Playwright autorizado, sem instalação adicional.
Conferidos 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 1000 e 1813 × 868.
Fluxo: abertura → rolar/conhecer bibliotecas → revelar unidades e contadores → voltar ao topo;
login e cadastro também exercitados a partir da abertura. Título de página, h1 único,
conteúdo principal, três unidades, quinze números e versões finais para leitores de tela passaram.
Sem overlay, erros da aplicação, sobreposição ou rolagem horizontal.
Em movimento normal, verificadas as faixas inicialmente aguardando a rolagem e o valor
intermediário do contador, totais finais, execução uma vez, e alteração dinâmica para movimento
reduzido. Com movimento reduzido, todos os totais aparecem diretamente e não há transição.

Capturas externas em C:/Users/MARIANAMACHADO/Projeto Final - senac/bibliotecas-na-inicial/:
secao-desktop.png, informacoes-*.png, biblioteca-celular-0.png, biblioteca-celular-1.png,
biblioteca-celular-2.png e rolagem-contagem.png. Seção desktop e três estados móveis
abertos para inspeção; nenhum problema visual P0/P1/P2 identificado na revisão.
Build Docker com vue-tsc/Vite e git diff --check passaram. Backend e banco não foram alterados;
.env não foi aberto; verificações de navegação usam sessão ausente simulada sem gravações.
Limites: Firefox/Safari não exercitados; números são os fornecidos pelo usuário, sem sincronização
com o MySQL. Nenhum commit/push nesta tarefa. Capturas e scripts de teste ficam fora do repositório.

## Fundo contínuo e cenas ligadas à rolagem — 02/12/2026

final result: passed

O usuário rejeitou a seção branca e pediu continuidade do fundo e animações de rolagem,
citando Awwwards como direção. A galeria do domínio não abriu pela ferramenta de navegação;
foram consultados resultados públicos, incluindo o material primário The Need for Speed,
https://www.awwwards.com/brainfood-mobile-performance-vol3.pdf, com orientações sobre
transform/opacity e requestAnimationFrame. Nenhum site específico foi apresentado como clone.

Conceito novo do Image Gen integrado, inspecionado no view_image:
C:/Users/MARIANAMACHADO/.codex/generated_images/01a1ccc1-587e-7df0-a495-79ec6341a9ae/
exec-86bb99fe-6524-4a07-8e57-d86c3962691f.png.
Brief: mesmo fundo ilustrado verde e bandeira, título grande dourado por cidade, número de
livros em destaque e quatro indicadores brancos, sem cartões ou faixas brancas; cenas fixas por
trechos da rolagem, primeiro Porto Alegre e depois as outras unidades com seus números exatos.

Implementação: fundo em pseudo-elemento fixo na página inicial inteira; camada escura discreta
quando a apresentação das unidades entra na tela. Três artigos com quadro sticky, de cerca de
uma janela cada, e espaço de rolagem para leitura. O título, os indicadores e o rodapé mudam
de opacidade e posição com a rolagem; ao subir, a coreografia volta junto. Contadores são finitos.
Nenhuma captura de wheel/touch, bloqueio de rolagem ou nova biblioteca de animação foi adicionada.
Todos os quinze números e rótulos foram preservados, incluindo valores finais acessíveis.
Janela curta no celular e movimento reduzido usam fluxo normal, sem sticky ou transformações.
Eventos e quadros agendados são limpos ao sair da tela. Removidos estado e estilos redundantes.

Browser plugin not available; Chrome por Playwright autorizado.
Conferidos 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 650 e 1813 × 868;
acabamento final novamente em 320 × 568, 390 × 844 e 1813 × 868.
Testes: fundo fixo e seção transparente, enquadramento estável durante leitura, ausência de
cortes e rolagem lateral, dados de cada unidade e conteúdo para leitores de tela, entrada e
retorno com valores intermediários diferentes de transformação, totais finais, movimento
reduzido dinâmico, âncoras e links para login/cadastro. Sem overlay ou erros da aplicação.
Sessão ausente simulada nas verificações de navegação, sem escrita no banco.

Capturas externas em C:/Users/MARIANAMACHADO/Projeto Final - senac/cenas-bibliotecas/:
abertura-*.png e cena-0/1/2-*.png. Inspecionadas as três unidades em 1813 × 868 e Porto Alegre
em 320, 390 e 768 px. Conceito e execução comparados em marca/fundo, hierarquia dos nomes,
paleta, composição dos números, separadores, sequência, espaço e indicação de rolagem.
Diferenças intencionais: fonte Inter local, medidas CSS responsivas e sombra para contraste.
Título e botões da abertura preservados; a apresentação dos dados substitui a anterior.
Nenhum problema visual P0/P1/P2 identificado na revisão. Firefox/Safari não exercitados.
Build Docker com vue-tsc/Vite e git diff --check passaram. README e instruções atualizados.
Dados institucionais continuam separados de contas do MySQL. Nenhuma tabela, endpoint,
credencial ou .env alterado; nenhum commit ou push feito nesta etapa.

## Textos das unidades e revelação por palavras — 02/12/2026

final result: passed

Alteração localizada solicitada pelo usuário: substituir os painéis de números por pequenos
textos explicativos sobre cada biblioteca, mantendo o fundo, as cores e a abertura existentes.
Mantida a linguagem do conceito anterior em fundo, paleta, composição aberta e sequência;
diferença intencional solicitada: tipografia de leitura no lugar dos indicadores/contadores.
Não houve novo conceito de imagem: ajuste de conteúdo e animação dentro do sistema existente.

ResumoBiblioteca.vue gera dois parágrafos a partir dos mesmos dados tipados: livros, títulos
e estantes; funcionários e usuários ligados. As quinze informações foram preservadas.
Palavras ganham opacidade e sobem discretamente em sequência conforme a rolagem nativa;
o movimento acompanha a volta para cima. Removida a contagem temporizada e seu estado.
Textos completos acessíveis são lidos uma vez; os spans visuais ficam aria-hidden.
Movimento reduzido e janelas curtas apresentam texto integral em fluxo normal.
Listeners e requestAnimationFrame são removidos ao desmontar. Sem dependências novas.

Browser plugin not available: usado Chrome com Playwright já autorizado e instalado.
Fluxo: / → Conheça as bibliotecas/rolagem → três textos → Voltar ao topo;
também / → Entrar → /login e / → Cadastrar → /cadastro, com sessão ausente simulada.
Conferidos 320×568, 320×740, 390×844, 768×1024, 1024×768, 1366×650 e 1813×868.
Passaram: identidade/título e conteúdo, ausência de overlay, console sem erros relevantes,
capturas, dados exatos, revelação até a última palavra, reversão, movimento reduzido dinâmico,
fundo fixo e ausência de cortes/rolagem lateral. O teste aguarda o formulário assíncrono no login.
Build Docker web (vue-tsc e Vite) e git diff --check passaram.

Capturas e script externos: C:/Users/MARIANAMACHADO/Projeto Final - senac/textos-bibliotecas/
e conferir-textos-bibliotecas.cjs. Inspeção via view_image do conceito anterior e das capturas
desktop/mobile; comparados fundo, cor, títulos, parágrafos, espaço, rodapé e quebra responsiva.
Nenhuma divergência material identificada dentro do ajuste solicitado. Firefox/Safari e
tecnologia assistiva real não exercitados. Backend, banco, credenciais e .env preservados.
README, AGENTS.md e CLAUDE.md atualizados; estes dois últimos continuam idênticos.
Nenhum commit/push nesta etapa.

Revisão de segurança separada, estática: autenticação atual usa sessões opacas em cookie,
não JWT. Relatório gerenciado 44f3ae26-e280-4a64-b42b-eb14e28fd0f6 concluído, com um achado
médio de ausência de limitação de tentativas no login comum/Dev. Nenhuma correção de
autenticação feita como parte da auditoria. Sem leitura de .env, testes ativos ou acesso ao MySQL.

## Composição centralizada — 02/12/2026

final result: passed

Usuário rejeitou a apresentação lateral com palavras esmaecidas. Nova direção: uma coluna
central, título menor em uma linha, texto contínuo branco e entrada por blocos em sequência.
O conteúdo deixa de usar sticky, estados por palavra e duplicação acessível dos parágrafos.
IntersectionObserver revela cada unidade uma vez quando parte suficiente entra na janela;
depois todo o texto permanece visível. Sem captura da rolagem, contagem ou loops permanentes.
Movimento reduzido e ausência de IntersectionObserver deixam o conteúdo legível diretamente.
Foco dentro do artigo também garante visibilidade. Observador/listener limpos ao desmontar.

Conceito Image Gen de seção completa, gerado antes da implementação e aberto no view_image:
C:/Users/MARIANAMACHADO/.codex/generated_images/01a1ccc1-587e-7df0-a495-79ec6341a9ae/
exec-3e26c084-11d0-4daf-83c9-3a7793518a9b.png. Referência: mesmo fundo brasileiro existente,
composição central sem painéis, sequência 01/03, título dourado, dois parágrafos brancos,
seta/convite embaixo. Conceito é somente prévia; conteúdo real permanece HTML/Vue.

Comparação de conceito e capturas via view_image: fundo e enquadramento preservados;
título central em uma linha; parágrafos de leitura contínua; sequência e traço acima;
rodapé central com ícone Lucide; sem cartões, métricas grandes ou realces por palavra.
Diferenças intencionais: preservada a cor dourada original do projeto; Inter local e medidas
responsivas calibradas para não cortar o texto. Texto e botões acima da dobra não mudaram.
Nenhuma divergência material na composição final. AGENTS.md e CLAUDE.md seguem idênticos.

Browser plugin not available: Chrome via Playwright autorizado, sem instalações novas.
Tamanhos: 320×568, 390×844, 768×1024, 1366×650 e 1774×887 (tamanho nativo do conceito).
Fluxo: / → rolar → três unidades → Voltar ao topo; início → login e início → cadastro.
Identidade/título, conteúdo não vazio, ausência de overlay, console, capturas e interações
passaram. Conferidos quinze números, alinhamento central, sem rolagem lateral, sem sticky,
entrada progressiva por bloco, permanência após entrada e movimento reduzido inicial/dinâmico.
Teste adicional com wheel real em 390 e 1774 px confirmou entrada enquanto o título está na
janela. Build Docker (vue-tsc/Vite), git diff --check e igualdade das instruções passaram.

Capturas e scripts fora do repositório:
C:/Users/MARIANAMACHADO/Projeto Final - senac/bibliotecas-centralizadas/
conferir-composicao-central.cjs e conferir-rolagem-central.cjs na pasta de trabalho externa.
Limites: Firefox/Safari e leitor de tela real não exercitados. Sessão ausente simulada no
teste de navegação, sem consultas ao MySQL. Backend, banco e .env preservados; sem commit/push.

## Bibliotecas lado a lado — 02/12/2026

final result: passed

A pedido do usuário, a composição centralizada foi adaptada para três colunas a partir
de 900 px. Ajuste de layout dentro do mesmo sistema visual; sem novo conceito de imagem.
Título da seção visível, unidades com separadores finos, títulos e texto proporcionais
à coluna. Nenhuma moldura/cartão acrescentada. Fundo contínuo, paleta e abertura preservados.
Removidos os três rodapés individuais e a propriedade total sem uso. Voltar ao topo aparece
uma vez após o conjunto. A ordem e os quinze dados institucionais continuam iguais.
Em telas estreitas, uma coluna sem alturas de viewport por unidade evita texto comprimido.
Mantida a entrada por blocos, com um pequeno intervalo entre as colunas no computador.
Movimento reduzido e rolagem nativa preservados. AGENTS.md e CLAUDE.md seguem idênticos.

Browser plugin not available: Chrome com Playwright autorizado. Fluxo: início → Conheça as
bibliotecas → três textos → Voltar ao topo; início → login e início → cadastro.
Tamanhos: 320×568, 390×844, 768×1024, 900×700, 1366×650 e 1813×868.
Passaram identidade/conteúdo, ausência de overlay e erros de console, dados exatos,
posição das três unidades na mesma linha em desktop, leitura no celular, ausência de
rolagem horizontal, animações, movimento reduzido dinâmico e navegação.
Build Docker com vue-tsc/Vite e git diff --check passaram.
Capturas externas em C:/Users/MARIANAMACHADO/Projeto Final - senac/bibliotecas-em-colunas/;
script conferir-bibliotecas-colunas.cjs na pasta externa de trabalho.
Inspeção visual desktop e celular: alinhamento, tamanho de fonte, quebras de linha,
separadores, contraste, fundo e rodapé sem divergência material no ajuste solicitado.
Limites: Firefox/Safari e leitor de tela real não exercitados. API de sessão simulada;
sem leitura de .env, acesso ao banco, mudança de backend, commit ou push.
