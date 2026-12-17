# Estado dos requisitos — feature/correcoes

Revisão de 16/12/2026. O código foi preparado na branch solicitada, preservando a develop e a main. O status abaixo distingue código implementado de aplicação efetiva no banco e configurações externas.

| Requisito | Estado |
| --- | --- |
| Backend NestJS | Implementado em módulos de usuários/perfil, acervo/exemplares, leituras, empréstimos, bibliotecas e administração. Controllers delegam regras aos services. |
| Níveis user/admin | Implementados por guards no servidor e rotas no frontend. Categorias antigas preservadas; Dev tem nível operacional admin e acesso técnico legado. |
| Cadastro público seguro | Continua criando somente individual/user. O cliente não escolhe privilégio ou identidade para acessar dados de outra conta. |
| Logout | Menu interno chama DELETE da sessão e retorna ao login. Falha de rede não simula sucesso. |
| Perfil e listas persistidos | API e MySQL implementados; sem dados pessoais em localStorage nem confirmações falsas. |
| Empréstimos | Regras de cinco ativos, quinze dias, atrasos, disponibilidade e transações implementadas. A evolução por exemplar/unidade aguarda a ampliação de estrutura descrita abaixo. |
| Bibliotecária/Admin | Cadastro de títulos e exemplares, inventário por unidade, patrimônio, localização/conservação, leitores, solicitações e retiradas/devoluções implementados. |
| Responsividade e acessibilidade | Componentes compartilhados, menu recolhível no celular, sem overflow nos cenários conferidos, campos de pelo menos 16px e foco/teclado. |
| Modais | Nenhuma chamada nativa alert/confirm/prompt no código da aplicação. Confirmações e manutenção usam dialog e animação curta; erros de campos permanecem acessíveis junto do formulário. |
| Nomes e manutenção | Português nos nomes de domínio, Vue em PascalCase, módulos Nest e componentes compartilhados. Ajustes pontuais de nomes; sem renomeação indiscriminada. |
| Prettier e dependências | Código formatado pelo Docker; builds e testes locais passam. Instalações verificadas sem vulnerabilidades reportadas pelo npm no momento da conferência. |
| Gitflow | feature/correcoes reutilizada/renomeada. Commits descritivos com datas reais; integração por PR para develop após resolver os bloqueios. |
| Fluxo das telas | Arquivo editável Excalidraw e prévia SVG em docs, vinculados no README. |
| Trello/Scrum | Proposta de tarefas e critérios preparada. Quadro, sprint e cerimônias reais ainda dependem das informações/conexão do time. Não há evidência inventada. |
| Proteção da main | Pendente do administrador do repositório: main está desprotegida e a credencial disponível tem escrita, sem administração. Configuração detalhada em contribuicao-gitflow.md. |

## Banco: o que existe e o que ainda falta aplicar

Confirmadas no alwaysdata:

1. `usuarios` — contas, dados do cadastro e categoria existente.
2. `sessoes_usuarios` — hash e expiração das sessões.
3. `perfis_usuarios` — bio e descrição da própria conta.
4. `livros` — catálogo de títulos.
5. `leituras` — favoritos e livros lidos, por conta.
6. `emprestimos` — solicitações e histórico.

Preparadas no código e SQL, **ainda não aplicadas nesta conferência**:

7. `bibliotecas` — Porto Alegre, Santa Cruz e Curitiba.
8. `acervo_livros` — vínculo único entre biblioteca e título.
9. `exemplares` — cada livro físico com patrimônio único, localização, conservação e situação.

O comando TypeORM também adiciona dados opcionais de catálogo e a referência nullable de empréstimo para exemplar, sem apagar colunas ou contas existentes. A contagem antiga de exemplares permanece por compatibilidade; o novo empréstimo usa os registros físicos. Ano, autor e capa são aproveitados, sem criar colunas duplicadas com outros nomes. Google Books ID só será necessário se a integração correspondente for implementada; ela não está ativa.

A tentativa de executar essa ampliação foi rejeitada pela revisão automática por exigir autorização explícita para DDL no banco compartilhado. Portanto não se afirma que as nove tabelas já estejam prontas no servidor. O comando e os SQLs estão disponíveis para revisão em `backend/src/banco/atualizar-inventario.ts` e `backend/banco`.

## Evidências e limites

- Etapa anterior, com seis tabelas: 69 verificações reais na API NestJS e no MySQL passaram. Incluíram cadastro/duplicidade, isolamento, perfil/listas, limites de empréstimo, concorrência, atraso, rotação e encerramento de sessão. Dados de teste com UUID foram removidos.
- Esses 69 resultados não substituem testar a evolução posterior por exemplar físico, que ainda depende da ampliação do banco.
- Versão ampliada: dez testes de regras, permissões, patrimônio e metadados TypeORM passaram sem conexão a banco.
- Interface ampliada: Chrome 159 no Windows, 124 cenários em 320, 390, 768, 1024, 1440, 1920 e 2560 pixels, 20 verificações de interação; sem exceções JavaScript, overflow horizontal, sobreposição de capa/texto ou campos abaixo de 16px. Essas verificações usam respostas simuladas e não comprovam gravação no MySQL.
- Os builds de API e frontend passaram no Docker, incluindo checagem de tipos. A configuração de CI faz essas verificações sem credenciais do banco.
- HTTPS/proxy público, Safari/Firefox, Trello e aprovação humana da main não foram validados.

## Atualização de 17/12/2026

Após autorização, a ampliação foi aplicada. As nove tabelas e as três unidades foram verificadas. Nos serviços NestJS com MySQL real, duas solicitações simultâneas para um único exemplar resultaram em uma reserva e um conflito 409. A retirada e a devolução devolveram o exemplar ao estado disponível. Os registros temporários foram removidos. Os 11 testes sem banco passaram. A verificação HTTP local confirmou site e API com status 200 e catálogo sem sessão com 401.
