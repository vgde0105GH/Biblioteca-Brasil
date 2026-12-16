import { createApp } from "vue";
import App from "./App.vue";
import "@/assets/padroes-visuais.css";
import "@/assets/efeitos-simples.css";
import roteador from "./router";

createApp(App).use(roteador).mount("#app");
