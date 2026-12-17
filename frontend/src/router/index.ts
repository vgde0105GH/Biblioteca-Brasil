import { atualizarSessao } from "@/composables/usarSessao";
import { createRouter, createWebHistory } from "vue-router";
import InicioBiblioteca from "@/views/InicioBiblioteca.vue";
import { consultarSessaoDev, consultarSessao, ErroApi } from "@/services/api";
import CadastroUsuario from "@/views/CadastroUsuario.vue";

const roteador = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: "/administracao/inventario",
      name: "inventario",
      component: () => import("@/views/InventarioBiblioteca.vue"),
      meta: { exigeSessao: true, exigeAdmin: true },
    },
    {
      path: "/administracao/leitores",
      name: "leitores-administracao",
      component: () => import("@/views/LeitoresAdministracao.vue"),
      meta: { exigeSessao: true, exigeAdmin: true },
    },
    {
      path: "/administracao",
      name: "administracao",
      component: () => import("@/views/AdministracaoBiblioteca.vue"),
      meta: { exigeSessao: true, exigeAdmin: true },
    },
    {
      path: "/administracao/livros/novo",
      name: "cadastro-livro",
      component: () => import("@/views/CadastroLivro.vue"),
      meta: { exigeSessao: true, exigeAdmin: true },
    },
    {
      path: "/",
      name: "inicio",
      component: InicioBiblioteca,
    },
    {
      path: "/cadastro",
      name: "cadastro",
      component: CadastroUsuario,
    },
    {
      path: "/feed",
      meta: { exigeSessao: true },
      name: "feed",
      component: () => import("@/views/CatalogoLivros.vue"),
    },
    {
      path: "/emprestimos",
      meta: { exigeSessao: true },
      name: "emprestimos",
      component: () => import("@/views/EmprestimosUsuario.vue"),
    },
    {
      path: "/generos",
      meta: { exigeSessao: true },
      name: "generos",
      component: () => import("@/views/GenerosLivros.vue"),
    },
    {
      path: "/lidos",
      meta: { exigeSessao: true },
      name: "lidos",
      component: () => import("@/views/LivrosLidos.vue"),
    },
    {
      path: "/agendados",
      meta: { exigeSessao: true },
      name: "agendados",
      component: () => import("@/views/LivrosAgendados.vue"),
    },
    {
      path: "/favoritos",
      meta: { exigeSessao: true },
      name: "favoritos",
      component: () => import("@/views/LivrosFavoritos.vue"),
    },
    {
      path: "/perfil",
      meta: { exigeSessao: true },
      name: "perfil",
      component: () => import("@/views/PerfilUsuario.vue"),
    },
    {
      path: "/termos-de-uso",
      name: "termos-de-uso",
      component: () => import("@/views/TermosDeUso.vue"),
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/AcessoUsuario.vue"),
    },
    {
      path: "/dev/login",
      name: "login-dev",
      component: () => import("@/views/AcessoDesenvolvedor.vue"),
    },
    {
      path: "/dev",
      name: "painel-dev",
      component: () => import("@/views/AreaDesenvolvedor.vue"),

      beforeEnter: async () => {
        try {
          const conta = await consultarSessaoDev();

          if (conta?.perfil === "dev") return true;

          return {
            name: "login-dev",
            query: { motivo: "restrito" },
          };
        } catch (erro) {
          const motivo =
            erro instanceof ErroApi && [401, 403].includes(erro.status)
              ? "restrito"
              : "indisponivel";

          return {
            name: "login-dev",
            query: { motivo },
          };
        }
      },
    },

    {
      path: "/:caminho(.*)*",
      redirect: "/",
    },
  ],

  scrollBehavior: (destino) =>
    destino.hash
      ? {
          el: destino.hash,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        }
      : {
          top: 0,
          behavior: "instant",
        },
});

roteador.beforeEach(async (destino) => {
  if (!destino.meta.exigeSessao) return true;
  try {
    const conta = await consultarSessao();
    atualizarSessao(conta);
    if (destino.meta.exigeAdmin && conta.nivelAcesso !== "admin")
      return { name: "feed" };
    return true;
  } catch (erro) {
    atualizarSessao(null);
    return {
      name: "login",
      query: {
        acesso: destino.meta.exigeAdmin ? "admin" : undefined,
        motivo:
          erro instanceof ErroApi && erro.status === 401
            ? "restrito"
            : "indisponivel",
      },
    };
  }
});

const titulos: Record<string, string> = {
  inicio: "Início",
  administracao: "Administração",
  inventario: "Inventário",
  "leitores-administracao": "Contas e leitores",
  "cadastro-livro": "Cadastrar livro",
  feed: "Acervo",
  emprestimos: "Empréstimos",
  generos: "Gêneros",
  lidos: "Livros lidos",
  agendados: "Agendados",
  favoritos: "Favoritos",
  perfil: "Conta e perfil",
  "termos-de-uso": "Termos de uso",
  "login-dev": "Acesso Dev",
  "painel-dev": "Área do desenvolvedor",
  login: "Entrar",
  cadastro: "Crie sua conta",
};

roteador.afterEach((rota) => {
  document.title =
    (titulos[String(rota.name)] ?? "Início") + " | Biblioteca Brasil";
});

export default roteador;
