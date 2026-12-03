import { onBeforeUnmount, onMounted, ref } from "vue";

export function usarCenarioInicio() {
  const pagina = ref<HTMLElement | null>(null);
  const explorandoBibliotecas = ref(false);
  let observador: IntersectionObserver | undefined;

  onMounted(() => {
    const bibliotecas = pagina.value?.querySelector("#bibliotecas");
    if (!bibliotecas) return;
    if (!("IntersectionObserver" in window)) {
      explorandoBibliotecas.value = true;
      return;
    }
    observador = new IntersectionObserver(
      ([entrada]) => {
        explorandoBibliotecas.value = entrada.isIntersecting;
      },
      { rootMargin: "0px 0px -160px 0px" },
    );
    observador.observe(bibliotecas);
  });

  onBeforeUnmount(() => observador?.disconnect());
  return { pagina, explorandoBibliotecas };
}
