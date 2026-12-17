const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  validarSolicitacao,
  dataHoje,
} = require("../dist/emprestimos/emprestimo.validacao");
const {
  temExemplarDisponivel,
} = require("../dist/emprestimos/disponibilidade-emprestimo");
function solicitacao() {
  return {
    livroId: 1,
    bibliotecaId: 1,
    nomeContato: "Pessoa Teste",
    telefoneContato: "11999999999",
    retirada: dataHoje(),
    dias: 15,
    regrasAceitas: true,
  };
}
test("aceita retirada hoje, normaliza contato e limita prazo a quinze dias", () => {
  const dados = validarSolicitacao(solicitacao());
  assert.equal(dados.retirada, dataHoje());
  assert.equal(
    (Date.parse(dados.devolucao) - Date.parse(dados.retirada)) / 86400000,
    15,
  );
});
test("rejeita prazo inválido, data inexistente, data passada e regras não aceitas", () => {
  for (const alteracao of [
    { dias: 16 },
    { dias: 0 },
    { dias: 1.5 },
    { retirada: "2026-02-30" },
    { retirada: "2000-01-01" },
    { regrasAceitas: false },
    { livroId: 0 },
    { telefoneContato: "123" },
  ])
    assert.throws(() => validarSolicitacao({ ...solicitacao(), ...alteracao }));
});
test("reservas não simultâneas não esgotam dois exemplares", () => {
  assert.equal(
    temExemplarDisponivel(2, "2030-01-01", "2030-01-15", [
      {
        retirada: "2030-01-01",
        devolucao: "2030-01-03",
        situacao: "solicitado",
      },
      {
        retirada: "2030-01-10",
        devolucao: "2030-01-15",
        situacao: "solicitado",
      },
    ]),
    true,
  );
});
test("intervalos simultâneos e livro atrasado bloqueiam exemplar", () => {
  assert.equal(
    temExemplarDisponivel(1, "2030-01-01", "2030-01-15", [
      {
        retirada: "2030-01-05",
        devolucao: "2030-01-06",
        situacao: "solicitado",
      },
    ]),
    false,
  );
  assert.equal(
    temExemplarDisponivel(1, "2030-01-01", "2030-01-15", [
      { retirada: "2000-01-01", devolucao: "2000-01-02", situacao: "retirado" },
    ]),
    false,
  );
});
