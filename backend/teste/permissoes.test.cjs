require("reflect-metadata");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { AcessoSessaoGuard } = require("../dist/usuarios/acesso-sessao.guard");
const { AcessoAdminGuard } = require("../dist/usuarios/acesso-admin.guard");
const { lerTokenSessao } = require("../dist/usuarios/cookie-sessao");
function contexto(requisicao) {
  return {
    switchToHttp() {
      return {
        getRequest() {
          return requisicao;
        },
      };
    },
  };
}
test("cookie inválido não é usado como token de sessão", () => {
  for (const cookie of [
    "",
    "biblioteca_sessao=abc",
    "biblioteca_sessao=" + "z".repeat(64),
  ])
    assert.equal(lerTokenSessao({ headers: { cookie } }), "");
  assert.equal(
    lerTokenSessao({
      headers: { cookie: "biblioteca_sessao=" + "a".repeat(64) },
    }),
    "a".repeat(64),
  );
});
test("admin é verificado no servidor a cada requisição, inclusive após perder permissão", async () => {
  let categoria = "admin";
  const sessao = new AcessoSessaoGuard({
    async obterUsuarioDaSessao() {
      return { id: 1, categoria };
    },
  });
  const guard = new AcessoAdminGuard(sessao);
  const requisicao = {
    method: "GET",
    headers: { cookie: "biblioteca_sessao=" + "a".repeat(64) },
  };
  assert.equal(await guard.canActivate(contexto(requisicao)), true);
  categoria = "individual";
  await assert.rejects(
    () => guard.canActivate(contexto(requisicao)),
    (erro) => erro.getStatus() === 403,
  );
});
test("mutação de origem externa é bloqueada antes de consultar a sessão", async () => {
  let consultas = 0;
  const guard = new AcessoSessaoGuard({
    async obterUsuarioDaSessao() {
      consultas++;
      return { id: 1, categoria: "admin" };
    },
  });
  await assert.rejects(
    () =>
      guard.canActivate(
        contexto({
          method: "POST",
          headers: { origin: "https://origem-invalida.example" },
        }),
      ),
    (erro) => erro.getStatus() === 403,
  );
  assert.equal(consultas, 0);
});
