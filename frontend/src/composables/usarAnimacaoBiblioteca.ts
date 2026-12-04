import { onBeforeUnmount, onMounted, ref } from "vue";

export function usarAnimacaoBiblioteca() {
  const elemento = ref<HTMLElement | null>(null);
  const animar = ref(false);
  const visivel = ref(true);
  let observador: IntersectionObserver | undefined;
  let preferencia: MediaQueryList | undefined;

  function respeitarPreferencia() {
    if (!preferencia?.matches) return;
    animar.value = false;
    visivel.value = true;
    observador?.disconnect();
  }

  onMounted(() => {
    preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    preferencia.addEventListener("change", respeitarPreferencia);
    if (
      preferencia.matches ||
      !("IntersectionObserver" in window) ||
      !elemento.value
    )
      return;

    animar.value = true;
    visivel.value = false;
    observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        visivel.value = true;
        observador?.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    observador.observe(elemento.value);
  });

  onBeforeUnmount(() => {
    observador?.disconnect();
    preferencia?.removeEventListener("change", respeitarPreferencia);
  });

  return { elemento, animar, visivel };
}
