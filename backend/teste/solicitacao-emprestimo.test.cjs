require("reflect-metadata");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  EmprestimosService,
} = require("../dist/emprestimos/emprestimos.service");
const { dataHoje } = require("../dist/emprestimos/emprestimo.validacao");

// Banco de mentira: devolve os dados do cenário e anota o que foi travado e salvo.
function criarCenario(cenario = {}) {
  const travas = [];
  const atualizacoes = [];
  const salvos = [];
  const exemplares = cenario.exemplares ?? [
    { id: 1, situacao: "reservado" },
    { id: 2, situacao: "disponivel" },
  ];
  const consultaExemplares = {
    where: () => consultaExemplares,
    andWhere: () => consultaExemplares,
    orderBy: () => consultaExemplares,
    setLock: () => consultaExemplares,
    getMany: async () => {
      travas.push("Exemplar");
      return exemplares;
    },
  };
  const emprestimos = {
    existsBy: async () => cenario.atrasado ?? false,
    find: async ({ where }) =>
      where.usuarioId ? (cenario.pendentes ?? []) : (cenario.ocupacoes ?? []),
    save: async (registro) => {
      salvos.push(registro);
      return { id: 10, ...registro };
    },
  };
  const gerenciador = {
    findOne: async (entidade, opcoes) => {
      if (opcoes.lock) travas.push(entidade.name);
      if (entidade.name === "AcervoLivro" && cenario.semAcervo) return null;
      return { id: 1, biblioteca: { nome: "Biblioteca Curitiba" } };
    },
    getRepository: (entidade) =>
      entidade.name === "Exemplar"
        ? { createQueryBuilder: () => consultaExemplares }
        : emprestimos,
    update: async (_entidade, filtro, dados) =>
      atualizacoes.push({ ...filtro, ...dados }),
  };
  const servico = new EmprestimosService({
    manager: { transaction: (_nivel, executar) => executar(gerenciador) },
  });
  return { servico, travas, atualizacoes, salvos };
}

function pedido() {
  return {
    livroId: 1,
    bibliotecaId: 1,
    nomeContato: "Leitor de teste",
    telefoneContato: "51999990000",
    retirada: dataHoje(),
    dias: 7,
    regrasAceitas: true,
  };
}

function ativo(livroId) {
  return { livroId, situacao: "solicitado", devolucao: "9999-12-31" };
}

test("reserva um exemplar livre e trava conta, livro e exemplar nessa ordem", async () => {
  const { servico, travas, atualizacoes, salvos } = criarCenario({
    ocupacoes: [
      {
        exemplarId: 1,
        situacao: "solicitado",
        retirada: dataHoje(),
        devolucao: "9999-12-31",
      },
    ],
  });
  const resposta = await servico.solicitar(1, pedido());
  assert.deepEqual(travas, ["Usuario", "Livro", "Exemplar"]);
  assert.equal(salvos[0].exemplarId, 2);
  assert.equal(salvos[0].situacao, "solicitado");
  assert.deepEqual(atualizacoes, [{ id: 2, situacao: "reservado" }]);
  assert.equal(resposta.unidade, "Biblioteca Curitiba");
});

test("reserva futura não muda a situação de um exemplar emprestado", async () => {
  const { servico, atualizacoes, salvos } = criarCenario({
    exemplares: [{ id: 3, situacao: "emprestado" }],
  });
  await servico.solicitar(1, pedido());
  assert.equal(salvos[0].exemplarId, 3);
  assert.deepEqual(atualizacoes, []);
});

test("recusa atraso, limite, livro repetido e falta de exemplar sem salvar nada", async () => {
  for (const [cenario, mensagem] of [
    [{ semAcervo: true }, /não pertence ao acervo/],
    [{ atrasado: true }, /empréstimos atrasados/],
    [{ pendentes: [2, 3, 4, 5, 6].map(ativo) }, /limite/],
    [{ pendentes: [ativo(1)] }, /já possui/],
    [{ exemplares: [] }, /Não há exemplar apto/],
    [
      {
        exemplares: [{ id: 1, situacao: "reservado" }],
        ocupacoes: [
          {
            exemplarId: 1,
            situacao: "solicitado",
            retirada: dataHoje(),
            devolucao: "9999-12-31",
          },
        ],
      },
      /nesse período/,
    ],
  ]) {
    const { servico, salvos } = criarCenario(cenario);
    await assert.rejects(servico.solicitar(1, pedido()), mensagem);
    assert.equal(salvos.length, 0);
  }
});
