import { createRouter, createWebHistory } from "vue-router";
import InicioBiblioteca from "@/views/InicioBiblioteca.vue";
import CadastroUsuario from "@/views/CadastroUsuario.vue";

const roteador = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "inicio", component: InicioBiblioteca },
    { path: "/cadastro", name: "cadastro", component: CadastroUsuario },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/AcessoUsuario.vue"),
    },
    { path: "/:caminho(.*)*", redirect: "/" },
  ],
  scrollBehavior: () => ({ top: 0 }),
});

const titulos: Record<string, string> = {
  inicio: "Início",
  login: "Entrar",
  cadastro: "Crie sua conta",
};

roteador.afterEach((rota) => {
  document.title = (titulos[String(rota.name)] ?? "Início") + " | Biblioteca Brasil";
});
export default roteador;
