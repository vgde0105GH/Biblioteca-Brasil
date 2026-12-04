import { onBeforeUnmount, onMounted, ref } from "vue";

export function usarCenarioInicio() {
  const pagina = ref<HTMLElement | null>(null);
  let secaoSobre: HTMLElement | null = null;
  let quadro = 0;

  function atualizarCenario() {
    if (!pagina.value || !secaoSobre) return;
    const distancia = innerHeight - secaoSobre.getBoundingClientRect().top;
    const progresso = Math.min(Math.max(distancia / (innerHeight * 0.8), 0), 1);
    pagina.value.style.setProperty(
      "--deslocamento-fundo",
      (-progresso * 16).toFixed(2) + "px",
    );
    // A mesma curva acompanha a descida e a volta, sem trocar o fundo de uma vez.
    const suavizado = progresso * progresso * (3 - 2 * progresso);
    pagina.value.style.setProperty(
      "--sombra-inicio",
      (suavizado * 0.58).toFixed(4),
    );
  }

  function acompanharRolagem() {
    if (quadro) return;
    quadro = requestAnimationFrame(() => {
      quadro = 0;
      atualizarCenario();
    });
  }

  onMounted(() => {
    secaoSobre = pagina.value?.querySelector<HTMLElement>("#sobre") ?? null;
    window.addEventListener("scroll", acompanharRolagem, { passive: true });
    window.addEventListener("resize", acompanharRolagem);
    atualizarCenario();
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(quadro);
    window.removeEventListener("scroll", acompanharRolagem);
    window.removeEventListener("resize", acompanharRolagem);
  });

  return { pagina };
}
