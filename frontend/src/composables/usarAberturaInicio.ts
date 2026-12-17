import { onBeforeUnmount, onMounted, type Ref } from "vue";
import { animarEntrada, movimentoReduzido } from "./usarMovimento";

// Movimentos que acontecem assim que a página inicial abre.
export function usarAberturaInicio(pagina: Ref<HTMLElement | null>) {
  let luz: Animation | undefined;

  onMounted(() => {
    const raiz = pagina.value;
    if (!raiz || movimentoReduzido()) return;
    const achar = (seletor: string) => raiz.querySelector(seletor);
    const cabecalho = achar(".cabecalho-inicio");
    if (cabecalho)
      animarEntrada(cabecalho, { de: "translateY(12px)", duracao: 580 });
    // O título entra palavra por palavra, vindo da esquerda.
    raiz.querySelectorAll(".palavra-titulo").forEach((palavra, ordem) => {
      animarEntrada(palavra, {
        de: "translateX(-90px)",
        desfoque: 6,
        duracao: 550,
        atraso: ordem * 60,
      });
    });
    // Depois sobem a frase, os botões e o convite.
    [".apresentacao-inicio p", ".acoes-inicio", ".convite-bibliotecas"].forEach(
      (seletor, ordem) => {
        const elemento = achar(seletor);
        if (elemento)
          animarEntrada(elemento, {
            de: "translateY(48px)",
            desfoque: 8,
            duracao: 700,
            atraso: 350 + ordem * 100,
          });
      },
    );
    const foto = achar(".foto-inicio");
    if (foto)
      animarEntrada(foto, {
        de: "scale(1.08)",
        duracao: 2400,
        pseudo: "::before",
      });
    // A seta balança duas vezes para sugerir a rolagem.
    achar(".convite-bibliotecas > svg")?.animate(
      [
        { transform: "translateY(0)" },
        { transform: "translateY(5px)" },
        { transform: "translateY(0)" },
      ],
      { duration: 1600, delay: 1400, iterations: 2, easing: "ease-in-out" },
    );
    // A luz verde do fundo "respira" devagar o tempo todo.
    luz = raiz.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18) translateX(-3%)" }],
      {
        duration: 12000,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
        pseudoElement: "::before",
      },
    );
  });

  onBeforeUnmount(() => luz?.cancel());
}
