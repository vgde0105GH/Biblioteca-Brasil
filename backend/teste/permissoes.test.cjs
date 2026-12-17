require("reflect-metadata");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  AcessoSessaoGuard,
} = require("../dist/usuarios/acesso/acesso-sessao.guard");
const {
  AcessoAdminGuard,
} = require("../dist/usuarios/acesso/acesso-admin.guard");
const {
  lerTokenSessao,
  gravarCookieSessao,
  apagarCookieSessao,
} = require("../dist/usuarios/acesso/cookie-sessao");
const {
  AdministracaoService,
} = require("../dist/administracao/administracao.service");

test("não permite alterar o próprio acesso nem aceitar permissões inválidas", async () => {
  const servico = new AdministracaoService({});
  await assert.rejects(servico.alterarAcesso(1, 1, false), { status: 403 });
  await assert.rejects(servico.alterarAcesso(1, 2, "true"), { status: 400 });
});

test("confere o autor após o bloqueio e preserva contas técnicas e institucionais", async () => {
  for (const [autor, alvo, status] of [
    ["individual", "individual", 403],
    ["admin", "dev", 409],
    ["admin", "institucional", 409],
    ["admin", "funcionario", 409],
  ]) {
    const consulta = {
      select() {
        return this;
      },
      where() {
        return this;
      },
      orderBy() {
        return this;
      },
      setLock(modo) {
        assert.equal(modo, "pessimistic_write");
        return this;
      },
      getMany() {
        return [
          { id: 1, categoria: autor },
          { id: 2, categoria: alvo },
        ];
      },
    };
    const servico = new AdministracaoService({
      manager: {
        transaction: (executar) =>
          executar({ createQueryBuilder: () => consulta }),
      },
    });
    await assert.rejects(servico.alterarAcesso(1, 2, true), { status });
  }
});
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
test("cookie de sessão fica protegido do JavaScript e sai do jeito que entrou", () => {
  const chamadas = [];
  const resposta = {
    cookie: (...dados) => chamadas.push(dados),
    clearCookie: (...dados) => chamadas.push(dados),
  };
  gravarCookieSessao({ secure: true }, resposta, "token");
  apagarCookieSessao({ secure: true }, resposta);
  const opcoes = {
    httpOnly: true,
    sameSite: "strict",
    path: "/api",
    secure: true,
  };
  assert.deepEqual(chamadas, [
    ["biblioteca_sessao", "token", { ...opcoes, maxAge: 24 * 60 * 60 * 1000 }],
    ["biblioteca_sessao", opcoes],
  ]);
});
