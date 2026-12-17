require("reflect-metadata");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { validarExemplares } = require("../dist/acervo/exemplar.validacao");
const { validarLivro } = require("../dist/acervo/livro.validacao");
// Cadastro válido; cada teste muda só o que quer conferir.
function dados() {
  return {
    livroId: 1,
    bibliotecaId: 1,
    codigosPatrimonio: ["POA-001", "POA-002"],
    andar: 0,
    estante: 1,
    prateleira: 2,
    estadoConservacao: "bom",
    observacao: "",
  };
}
test("patrimônios únicos, localização e biblioteca são obrigatórios", () => {
  assert.equal(validarExemplares(dados()).codigos.length, 2);
  for (const alteracao of [
    { bibliotecaId: 0 },
    { livroId: -1 },
    { codigosPatrimonio: ["POA-001", "poa-001"] },
    { codigosPatrimonio: [] },
    { andar: -1 },
    { prateleira: 0 },
    { estadoConservacao: "inexistente" },
  ])
    assert.throws(() => validarExemplares({ ...dados(), ...alteracao }));
});
test("livro representa um título e não inventa exemplares físicos", () => {
  const livro = validarLivro({
    codigo: "LIV-001",
    titulo: "Livro de teste",
    autor: "Autor de teste",
    editora: "Editora",
    genero: "Romance",
    ano: 2026,
    capa: "",
    descricao: "",
    exemplares: 100,
  });
  assert.equal(livro.exemplares, 0);
  assert.deepEqual(livro.autores, ["Autor de teste"]);
  assert.equal(livro.isbn, null);
});
// Confere as entidades sem conectar no banco.
test("metadata TypeORM das nove tabelas é válida sem acessar banco", async () => {
  const { DataSource } = require("typeorm");
  const entidades = [
    require("../dist/usuarios/usuario.entity").Usuario,
    require("../dist/usuarios/acesso/sessao-usuario.entity").SessaoUsuario,
    require("../dist/usuarios/perfil/perfil-usuario.entity").PerfilUsuario,
    require("../dist/acervo/livro.entity").Livro,
    require("../dist/leituras/leitura.entity").Leitura,
    require("../dist/emprestimos/emprestimo.entity").Emprestimo,
    require("../dist/bibliotecas/biblioteca.entity").Biblioteca,
    require("../dist/acervo/acervo-livro.entity").AcervoLivro,
    require("../dist/acervo/exemplar.entity").Exemplar,
  ];
  const fonte = new DataSource({
    type: "mysql",
    database: "somente_metadados",
    entities: entidades,
    synchronize: false,
  });
  await fonte.buildMetadatas();
  assert.equal(fonte.entityMetadatas.length, 9);
  const emprestimo = fonte.getMetadata(entidades[5]);
  assert(
    emprestimo.foreignKeys.some(
      (chave) => chave.referencedEntityMetadata.tableName === "exemplares",
    ),
  );
  const acervo = fonte.getMetadata(entidades[7]);
  assert(
    [
      ...acervo.uniques,
      ...acervo.indices.filter((indice) => indice.isUnique),
    ].some((chave) => chave.columns.length === 2),
  );
});
