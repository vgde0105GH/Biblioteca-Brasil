import { onBeforeUnmount, onMounted, ref } from "vue";

// Avisa quando o bloco aparece na tela para animar a entrada.
export function usarAnimacaoAoRolar() {
  const elemento = ref<HTMLElement | null>(null);
  const animar = ref(false);
  const visivel = ref(true);
  let observador: IntersectionObserver | undefined;
  let preferencia: MediaQueryList | undefined;

  function observarEntrada() {
    observador?.disconnect();
    animar.value = false;
    visivel.value = true;
    if (
      preferencia?.matches ||
      !("IntersectionObserver" in window) ||
      !elemento.value
    )
      return;
    // Deixa espaço para o deslocamento vertical antes de iniciar a entrada.
    const limiar = 0.22;
    observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada) return;
        // Reinicia só depois de sair por completo, sem piscar na borda da tela.
        if (!entrada.isIntersecting) {
          animar.value = true;
          visivel.value = false;
        } else if (entrada.intersectionRatio >= limiar) {
          visivel.value = true;
        }
      },
      { threshold: [0, limiar] },
    );
    observador.observe(elemento.value);
  }

  onMounted(() => {
    preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    preferencia.addEventListener("change", observarEntrada);
    observarEntrada();
  });

  onBeforeUnmount(() => {
    observador?.disconnect();
    preferencia?.removeEventListener("change", observarEntrada);
  });

  return { elemento, animar, visivel };
}
