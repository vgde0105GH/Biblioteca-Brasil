# Fluxo das telas

Abra [fluxo-navegacao.excalidraw](fluxo-navegacao.excalidraw) no [Excalidraw](https://excalidraw.com), usando Abrir arquivo. O arquivo é editável e representa as rotas implementadas, incluindo os dois níveis operacionais.

- Público: início, cadastro em duas etapas, login e termos.
- User: acervo, gêneros, detalhes, favoritos, lidos, perfil, solicitações e agenda.
- Admin/bibliotecária: cadastro de títulos, exemplares por unidade, inventário, conservação/manutenção, leitores, acompanhamento de solicitações, retirada e devolução.
- Sem sessão: rotas internas redirecionam ao login. O backend também exige sessão em todas as operações internas.
- Sem nível Admin: a rota administrativa volta ao acervo e a API retorna 403 nas operações administrativas.
- O leitor escolhe a unidade no formulário de solicitação. A API verifica a disponibilidade do exemplar físico, o limite de cinco livros, período até quinze dias e atrasos antes de gravar uma solicitação.
- Sair encerra a sessão na API e retorna ao login.

O acesso técnico Dev anterior foi preservado por compatibilidade, com as mesmas permissões operacionais de Admin para acervo e empréstimos. Ele não é um cadastro privilegiado público.

Falhas exibem mensagens na própria tela e opção de tentar novamente quando aplicável. Dados de formulários não devem ser substituídos por uma confirmação falsa quando a API falhar.

A ampliação por exemplar está representada no fluxo da feature, mas a aplicação do esquema no MySQL ainda depende de autorização. Consulte a configuração do banco antes de demonstrar esse fluxo com dados reais.
