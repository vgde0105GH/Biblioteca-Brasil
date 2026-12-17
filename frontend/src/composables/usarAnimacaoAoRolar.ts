import { onBeforeUnmount, onMounted, ref } from "vue";
import {
  animarBloco,
  animarTextos,
  movimentoReduzido,
  type Efeito,
} from "./usarMovimento";

// Esconde o bloco quando ele sai da tela e anima de novo quando ele volta.
export function usarAnimacaoAoRolar(efeito: Efeito = "subir", atraso = 0) {
  const elemento = ref<HTMLElement | null>(null);
  const visivel = ref(true);
  let observador: IntersectionObserver | undefined;
  let preferencia: MediaQueryList | undefined;
  let escondido = false;

  function mostrar(animar: boolean) {
    if (!elemento.value) return;
    elemento.value.style.opacity = "";
    escondido = false;
    visivel.value = true;
    if (!animar) return;
    animarBloco(elemento.value, efeito, atraso);
    animarTextos(elemento.value, atraso);
  }

  function esconder() {
    if (!elemento.value) return;
    elemento.value.style.opacity = "0";
    escondido = true;
    visivel.value = false;
  }

  // Quem navega pelo teclado nunca fica com o foco num bloco invisível.
  function aoFocar() {
    if (escondido) mostrar(false);
  }

  function observar() {
    observador?.disconnect();
    if (escondido) mostrar(false);
    if (movimentoReduzido() || !elemento.value) return;
    // Só anima depois que uma parte do bloco já apareceu.
    const limiar = 0.22;
    observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada) return;
        // Recomeça só depois de sair por completo, sem piscar na borda da tela.
        if (!entrada.isIntersecting) esconder();
        else if (escondido && entrada.intersectionRatio >= limiar)
          mostrar(true);
      },
      { threshold: [0, limiar] },
    );
    observador.observe(elemento.value);
  }

  onMounted(() => {
    preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    preferencia.addEventListener("change", observar);
    elemento.value?.addEventListener("focusin", aoFocar);
    observar();
  });

  onBeforeUnmount(() => {
    observador?.disconnect();
    preferencia?.removeEventListener("change", observar);
    elemento.value?.removeEventListener("focusin", aoFocar);
  });

  return { elemento, visivel };
}
