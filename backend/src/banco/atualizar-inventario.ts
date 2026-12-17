import "reflect-metadata";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { DataSource, TableColumn, TableForeignKey, TableIndex } from "typeorm";

// Comando explícito de manutenção: a API nunca executa esta atualização ao subir.
async function atualizarInventario() {
  const conexao = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: false,
  });
  await conexao.initialize();
  const consulta = conexao.createQueryRunner();
  try {
    for (const tabela of [
      "usuarios",
      "sessoes_usuarios",
      "livros",
      "emprestimos",
    ])
      if (!(await consulta.hasTable(tabela)))
        throw new Error(
          "Execute primeiro os scripts básicos de usuários e empréstimos.",
        );
    const sql = readFileSync(
      resolve(process.cwd(), "banco/bibliotecas-acervo-exemplares.sql"),
      "utf8",
    ).replace(/^--.*$/gm, "");
    const instrucoes = sql
      .split(";")
      .map((texto) => texto.trim())
      .filter(Boolean);
    if (
      instrucoes.length !== 3 ||
      instrucoes.some(
        (texto) =>
          !/^CREATE TABLE IF NOT EXISTS (bibliotecas|acervo_livros|exemplares)\s*\(/.test(
            texto,
          ),
      )
    )
      throw new Error("Script de criação do inventário inválido.");
    for (const instrucao of instrucoes) await consulta.query(instrucao);
    const colunas = [
      new TableColumn({
        name: "isbn",
        type: "varchar",
        length: "20",
        isNullable: true,
      }),
      new TableColumn({
        name: "subtitulo",
        type: "varchar",
        length: "255",
        isNullable: true,
      }),
      new TableColumn({ name: "autores", type: "json", isNullable: true }),
      new TableColumn({
        name: "idioma",
        type: "varchar",
        length: "10",
        isNullable: true,
      }),
      new TableColumn({
        name: "quantidade_paginas",
        type: "smallint",
        unsigned: true,
        isNullable: true,
      }),
    ];
    for (const coluna of colunas)
      if (!(await consulta.hasColumn("livros", coluna.name)))
        await consulta.addColumn("livros", coluna);
    const livros = await consulta.getTable("livros");
    const titulo = livros?.findColumnByName("titulo");
    if (titulo && Number(titulo.length) < 255) {
      if (titulo.type !== "varchar" || titulo.isNullable)
        throw new Error("Confira o formato da coluna titulo antes de ampliar.");
      // Evita que o TypeORM remova e recrie a coluna ao mudar o tamanho.
      await consulta.query(
        "ALTER TABLE livros MODIFY COLUMN titulo VARCHAR(255) NOT NULL",
      );
    }
    const isbnUnico =
      livros?.indices.some(
        (indice) =>
          indice.isUnique &&
          indice.columnNames.length === 1 &&
          indice.columnNames[0] === "isbn",
      ) ||
      livros?.uniques.some(
        (indice) =>
          indice.columnNames.length === 1 && indice.columnNames[0] === "isbn",
      );
    if (!isbnUnico)
      await consulta.createIndex(
        "livros",
        new TableIndex({
          name: "livros_isbn_unico",
          columnNames: ["isbn"],
          isUnique: true,
        }),
      );
    if (!(await consulta.hasColumn("emprestimos", "exemplar_id")))
      await consulta.addColumn(
        "emprestimos",
        new TableColumn({
          name: "exemplar_id",
          type: "int",
          unsigned: true,
          isNullable: true,
        }),
      );
    const emprestimos = await consulta.getTable("emprestimos");
    if (
      !emprestimos?.foreignKeys.some((chave) =>
        chave.columnNames.includes("exemplar_id"),
      )
    )
      await consulta.createForeignKey(
        "emprestimos",
        new TableForeignKey({
          name: "emprestimos_exemplar_fk",
          columnNames: ["exemplar_id"],
          referencedTableName: "exemplares",
          referencedColumnNames: ["id"],
          onDelete: "RESTRICT",
        }),
      );
    for (const [identificador, nome] of [
      ["porto-alegre", "Biblioteca Porto Alegre"],
      ["santa-cruz", "Biblioteca Santa Cruz"],
      ["curitiba", "Biblioteca Curitiba"],
    ]) {
      await consulta.query(
        "INSERT INTO bibliotecas (identificador,nome,ativa) SELECT ?,?,TRUE WHERE NOT EXISTS (SELECT 1 FROM bibliotecas WHERE identificador=?)",
        [identificador, nome, identificador],
      );
    }
    return {
      estruturaPronta: true,
      tabelasNovas: ["bibliotecas", "acervo_livros", "exemplares"],
      contasPreservadas: true,
    };
  } finally {
    await consulta.release();
    await conexao.destroy();
  }
}

if (require.main === module) {
  if (!process.argv.includes("--aplicar")) {
    console.error(
      "Use o comando explícito: node dist/banco/atualizar-inventario.js --aplicar",
    );
    process.exitCode = 1;
  } else
    void atualizarInventario()
      .then((resultado) => console.log(JSON.stringify(resultado)))
      .catch((erro) => {
        console.error(
          JSON.stringify({
            erro: "Não foi possível atualizar o inventário. Confira a estrutura e as permissões do banco.",
            codigo:
              typeof erro?.code === "string"
                ? erro.code
                : "ESTRUTURA_INCOMPATIVEL",
          }),
        );
        process.exitCode = 1;
      });
}
