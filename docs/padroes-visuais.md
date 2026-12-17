# Padrão visual e verificação — Biblioteca Brasil

Referência da feature/correcoes, revisada em 17/12/2026. Este documento define o padrão; resultados e bloqueios atuais estão em [revisão dos requisitos](revisao-requisitos.md).

## Identidade e componentes

- Abertura, acesso e menu em verde profundo com brilho esmeralda, linhas finas e vidro; áreas internas claras. Inter variável local.
- A foto da biblioteca com a bandeira fica ao fundo da abertura e do acesso, escurecida para leitura. Não usar cores da bandeira em textos ou faixas.
- Tokens centrais em `frontend/src/assets/estilos/gerais/padroes-visuais.css`: floresta #061a10, esmeralda #22a765, menta #83d6ac, verde #15673e, tinta #10241a, fundo #f8fafc, bordas #dbe4ec e erro #b42342.
- Telas do leitor e da bibliotecária compartilham LayoutBiblioteca, MenuLateral, CabecalhoPagina, estados de consulta/vazios e modais em components/estrutura.
- Cards e formulários têm bordas suaves, raio de controles de 12px e cartões de 16px; não criar uma aparência diferente por tela.
- Ícones SVG da Lucide, decorativos com aria-hidden; controles sem texto têm nome acessível em português. Não usar emojis como ícones.
- Tipografia base 16px e espaçamento legível. Não misturar fontes de sistema e Inter entre as áreas.

## Responsividade

- Conferir 320 e 390px, tablet, desktop e dimensões de tela cheia, incluindo 1920×1080 e 2560px de largura.
- Sem rolagem horizontal, sobreposição de capa/texto, conteúdo oculto ou botões inacessíveis. Capas compactas respeitam a coluna disponível.
- Menu do celular deve recolher, expor aria-expanded e fechar com Escape. Conteúdo principal deve aparecer sem rolar uma tela inteira de menu.
- Campos de pelo menos 16px; controles comuns com área mínima de 44px. Checkbox deve ter rótulo clicável e espaço de toque apropriado.
- Grades usam colunas que podem encolher até uma coluna. Labels, textos e patrimônios longos podem quebrar linha. Não impor largura mínima fixa que ultrapasse o viewport.
- Dados extensos do inventário/leitores usam paginação e filtros. Não remover funcionalidades para caber no celular.

## Movimento e modais

- Usar transition e keyframes curtos, com estados de hover/press e entrada discreta. Código simples em CSS.
- Números da home e do painel contam até o valor final (NumeroAnimado.vue). A troca de telas usa View Transitions quando o navegador oferece; nos demais, a troca é direta.
- Manter rolagem nativa, sem interceptar wheel ou prender cenas. Na inicial, os textos entram por blocos com IntersectionObserver e o fundo varia suavemente com a rolagem.
- Respeitar prefers-reduced-motion: conteúdo e mensagens ficam diretamente legíveis.
- JanelaDialogo usa dialog nativo, aria-labelledby, Escape e controle de foco. ConfirmacaoAcao e ManutencaoExemplar usam o mesmo padrão e animação curta.
- Não usar alert, confirm ou prompt do navegador. Confirmações precisam identificar a ação; erros de formulário devem indicar o problema sem apagar os dados.
- Uma resposta de erro nunca pode virar mensagem de sucesso. Evitar cliques duplicados enquanto uma mutação está em andamento.

## Fluxo e dados

- Início → login ou cadastro em duas etapas; termos acessíveis no rodapé.
- User → acervo, gêneros, favoritos, lidos, perfil e empréstimos próprios.
- Admin/bibliotecária → painel, cadastro de títulos, inventário por unidade e patrimônio, contatos mínimos e controle de retiradas/devoluções.
- Um título é cadastrado uma vez. Exemplares são registrados separadamente em uma biblioteca; disponibilidade é confirmada pela API no período escolhido.
- Não mostrar dados de demonstração como dados reais nem salvar permissões em localStorage. Chamadas HTTP somente em services/api.ts.
- Manter as informações institucionais das três unidades com os números fornecidos, separadas dos totais operacionais reais no painel administrativo.
- Instagram permanece Em breve até existir perfil oficial. Não inserir contato fictício.

## Conferência antes de integrar

1. API e frontend compilam pelo Docker; testes de regras/permissões passam.
2. Prettier passa na configuração única; Vue usa TypeScript e nomes intuitivos.
3. Conferir login, cadastro/endereço/erros, sessão expirada, logout, user/admin e tentativa de acesso indevido.
4. Conferir pesquisar, abrir/fechar detalhes, favoritar, registrar leitura e enviar empréstimo sem duplicar cliques.
5. Conferir cadastro de título, patrimônio duplicado, unidade, conservação, manutenção, retiradas/devoluções e paginação.
6. Conferir API indisponível, recarregar e tentar novamente; comparar UI com dados efetivamente persistidos.
7. Verificar esquema remoto antes de integrar código que dependa dele. A ampliação de inventário foi aplicada em 17/12/2026.
8. PR para develop com descrição concreta e validações. Main requer outro integrante aprovando e proteção configurada no GitHub.

Testes de layout com API interceptada comprovam comportamento da interface, não autorização no servidor ou persistência real. Não declarar todos os navegadores aprovados quando somente Chrome foi usado.

## Evidências desta conferência

[Resultado dos 124 cenários e 20 interações](evidencias/interface-2026-12-16.json), com respostas interceptadas; [Admin no celular](evidencias/administracao-390.png), [perfil](evidencias/perfil-390.png), [acervo](evidencias/feed-390.png) e [modal de confirmação](evidencias/modal-cancelamento-390.png). São dados fictícios de verificação da interface, sem gravação no MySQL.
