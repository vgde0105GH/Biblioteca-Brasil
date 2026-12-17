import { onBeforeUnmount, onMounted, ref } from "vue";

// Move e escurece a foto da home conforme a rolagem.
export function usarCenarioInicio() {
  const pagina = ref<HTMLElement | null>(null);
  let secaoSobre: HTMLElement | null = null;
  let quadro = 0;

  function atualizarCenario() {
    if (!pagina.value || !secaoSobre) return;
    const altura = Math.max(window.innerHeight, 1);
    const limite = Math.max(secaoSobre.offsetTop, altura);
    const progresso = Math.min(Math.max(window.scrollY / limite, 0), 1);
    const estilo = pagina.value.style;
    estilo.setProperty(
      "--ondas",
      (progresso * altura * 0.24).toFixed(2) + "px",
    );
    estilo.setProperty("--zoom-foto", (1 + progresso * 0.12).toFixed(4));
    estilo.setProperty(
      "--nitidez",
      Math.max(1 - progresso * 1.35, 0).toFixed(3),
    );
    const percurso = document.documentElement.scrollHeight - window.innerHeight;
    estilo.setProperty(
      "--progresso-pagina",
      (percurso > 0 ? Math.min(window.scrollY / percurso, 1) : 0).toFixed(4),
    );
    estilo.setProperty(
      "--recuo",
      (progresso * altura * 0.09).toFixed(2) + "px",
    );
    pagina.value.style.setProperty(
      "--deslocamento-fundo",
      (-progresso * altura * 0.12).toFixed(2) + "px",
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
