// Animações feitas em TypeScript com a Web Animations API (element.animate).
const curvaSuave = "cubic-bezier(0.16, 1, 0.3, 1)";

// Quem desligou as animações no sistema vê tudo parado.
export function movimentoReduzido() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export type Efeito = "subir" | "esquerda" | "direita" | "ampliar" | "girar";

// Posição de onde cada bloco sai até chegar ao lugar dele.
const partidas: Record<Efeito, string> = {
  subir: "translateY(70px)",
  esquerda: "translateX(-70px)",
  direita: "translateX(70px)",
  ampliar: "translateY(60px) scale(0.92)",
  girar: "perspective(1100px) translateY(90px) rotateX(-16deg) scale(0.94)",
};

interface OpcoesEntrada {
  de: string;
  duracao?: number;
  atraso?: number;
  desfoque?: number;
  pseudo?: string;
}

// Faz o elemento surgir: sai transparente da posição "de" e vai para o lugar.
export function animarEntrada(elemento: Element, opcoes: OpcoesEntrada) {
  if (movimentoReduzido()) return;
  const desfoque = opcoes.desfoque ? `blur(${opcoes.desfoque}px)` : "none";
  elemento.animate(
    [
      { opacity: 0, transform: opcoes.de, filter: desfoque },
      { opacity: 1, transform: "none", filter: "none" },
    ],
    {
      duration: opcoes.duracao ?? 800,
      delay: opcoes.atraso ?? 0,
      easing: curvaSuave,
      fill: "backwards",
      pseudoElement: opcoes.pseudo,
    },
  );
}

export function animarBloco(elemento: Element, efeito: Efeito, atraso = 0) {
  animarEntrada(elemento, {
    de: partidas[efeito],
    duracao: efeito === "girar" ? 900 : 850,
    atraso,
  });
}

// Textos de um bloco: entram um depois do outro, na ordem em que aparecem.
const seletorTextos = [
  "svg:not(a svg, span svg)",
  "h2",
  "h3",
  "p",
  ".sequencia-biblioteca",
  ".indicadores-unidade > div",
  ".botao-institucional",
  ".instagram-biblioteca",
  "nav > a",
].join(", ");

export function animarTextos(bloco: Element, atraso = 0) {
  bloco.querySelectorAll(seletorTextos).forEach((texto, posicao) => {
    animarEntrada(texto, {
      de: "translateY(36px)",
      desfoque: 6,
      atraso: atraso + 200 + Math.min(posicao, 6) * 110,
    });
  });
}
