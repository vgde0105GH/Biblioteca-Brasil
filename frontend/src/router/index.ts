import { createRouter, createWebHistory } from "vue-router";
import InicioBiblioteca from "@/views/InicioBiblioteca.vue";
import { consultarSessaoDev, ErroApi } from "@/services/api";
import CadastroUsuario from "@/views/CadastroUsuario.vue";

const roteador = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "inicio", component: InicioBiblioteca },
    { path: "/cadastro", name: "cadastro", component: CadastroUsuario },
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
          return { name: "login-dev", query: { motivo: "restrito" } };
        } catch (erro) {
          const motivo =
            erro instanceof ErroApi && [401, 403].includes(erro.status)
              ? "restrito"
              : "indisponivel";
          return { name: "login-dev", query: { motivo } };
        }
      },
    },
    { path: "/:caminho(.*)*", redirect: "/" },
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
      : { top: 0, behavior: "instant" },
});

const titulos: Record<string, string> = {
  inicio: "Início",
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
