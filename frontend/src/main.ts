import { createApp } from "vue";
import App from "./App.vue";
import "@/assets/estilos/gerais/padroes-visuais.css";
import "@/assets/estilos/gerais/efeitos-simples.css";
import roteador from "./router";

createApp(App).use(roteador).mount("#app");
