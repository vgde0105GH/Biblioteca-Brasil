<!-- Cores, fontes, botões e efeitos usados em todo o site. -->
<template></template>

<style>
@font-face {
  font-family: "Inter";
  src: url("/fontes/inter-variavel.ttf") format("truetype");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}

:root {
  --floresta: #061a10;
  --esmeralda: #22a765;
  --menta: #83d6ac;
  --verde: #15673e;
  --verde-escuro: #0e462a;
  --verde-suave: #eefbf4;
  --fundo-botao: linear-gradient(120deg, #135a37, #0f472b);
  --vidro: rgba(255, 255, 255, 0.08);
  --linha-cartao: 1px solid #e2e8f0cc;
  --fundo-escuro:
    radial-gradient(ellipse at 18% 64%, #22a7652b, transparent 49%),
    radial-gradient(ellipse at 90% 4%, #22a76522, transparent 46%),
    var(--floresta);
  --sombra-foco: 0 0 0 4px #22a76520;
  --sombra-botao: 0 4px 14px #15673e25;
  --resposta: 160ms cubic-bezier(0.2, 0.8, 0.25, 1);
  --tinta: #10241a;
  --suave: #526379;
  --borda: #dbe4ec;
  --superficie: #fff;
  --superficie-suave: #f8fafc;
  --erro: #b42342;
  --raio-controle: 12px;
  --raio-cartao: 16px;
  --sombra-cartao: 0 1px 3px #0f172a09, 0 6px 18px -8px #0f172a12;
  --sombra-elevada: 0 24px 44px -16px #0e462a38, 0 6px 14px #0f172a08;
  --espaco-xs: 4px;
  --espaco-p: 8px;
  --espaco-m: 16px;
  --espaco-g: 24px;
  --espaco-gg: 32px;
  --texto-apoio: 0.875rem;
  --texto-corpo: 1rem;
  --titulo-pagina: clamp(1.65rem, 3vw, 2.25rem);
  --fluidez: 300ms cubic-bezier(0.2, 0.75, 0.25, 1);
  font-family: "Inter", Arial, sans-serif;
  color: var(--tinta);
  background: var(--superficie-suave);
  font-synthesis: none;
  font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}
html,
body,
#app {
  min-height: 100%;
  margin: 0;
}
h1,
h2,
h3,
p,
dd {
  overflow-wrap: anywhere;
}
body {
  font-size: var(--texto-corpo);
  line-height: 1.6;
}
button,
input,
select,
textarea {
  font: inherit;
}
button,
a,
input,
select,
textarea {
  -webkit-tap-highlight-color: transparent;
}
button,
a {
  touch-action: manipulation;
}
button {
  cursor: pointer;
}
button:disabled {
  cursor: not-allowed;
}
img {
  max-width: 100%;
}
:focus-visible {
  outline: 3px solid var(--esmeralda);
  outline-offset: 4px;
}
html:has(dialog[open]) {
  overflow: hidden;
}

.botao-padrao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--espaco-p);
  min-height: 48px;
  padding: 11px 20px;
  border: 1px solid #0f472b;
  border-radius: var(--raio-controle);
  background: var(--fundo-botao);
  box-shadow: var(--sombra-botao);
  color: white;
  text-decoration: none;
  font-size: var(--texto-apoio);
  font-weight: 600;
  line-height: 1.5;
  transition:
    background-color 180ms,
    border-color 180ms,
    transform 180ms,
    box-shadow 180ms;
}
.botao-padrao svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}
.botao-padrao.secundario {
  box-shadow: var(--sombra-cartao);
  background: white;
  color: var(--verde);
  border-color: var(--borda);
}
.botao-padrao:disabled {
  opacity: 0.6;
}
@media (hover: hover) {
  .botao-padrao:hover:not(:disabled) {
    background: #0b3822;
    border-color: #0b3822;
    transform: translateY(-2px);
    box-shadow: 0 7px 20px #15673e30;
  }
  .botao-padrao.secundario:hover:not(:disabled) {
    background: #eaf2ee;
    color: var(--verde-escuro);
  }
}
.botao-padrao:active:not(:disabled) {
  transform: none;
}
.somente-leitor {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
@keyframes revelar-pagina {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

.campo-conta label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
}
.campo-conta input,
.campo-conta textarea,
.campo-conta select {
  width: 100%;
  min-width: 0;
  min-height: 52px;
  padding: 12px 14px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-controle);
  background: var(--superficie-suave);
  color: var(--tinta);
  font: inherit;
  font-size: 16px;
}
.campo-conta textarea {
  resize: vertical;
}
.campo-conta input:focus-visible,
.campo-conta textarea:focus-visible {
  outline: 2px solid var(--verde);
  outline-offset: 2px;
}
:where(.campo-conta) :is(input, select, textarea) {
  transition:
    border-color var(--fluidez),
    box-shadow var(--fluidez),
    background-color var(--fluidez);
}
.campo-conta :is(input, select, textarea):focus-visible {
  border-color: var(--verde);
  outline: 2px solid var(--verde);
  outline-offset: 1px;
  box-shadow: 0 0 0 5px #22a76516;
}
.campo-conta [aria-invalid="true"]:focus-visible {
  outline-color: var(--erro);
}
:where(.painel-base, .cartao-interativo) {
  background: var(--superficie);
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
  box-shadow: var(--sombra-cartao);
}
.cartao-interativo {
  transition:
    scale var(--resposta),
    translate var(--fluidez),
    box-shadow var(--fluidez),
    border-color var(--fluidez);
}
@media (hover: hover) and (pointer: fine) {
  .cartao-interativo:is(:hover, :focus-within) {
    box-shadow: var(--sombra-elevada);
    border-color: #22a76580;
  }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .cartao-interativo:hover {
    translate: 0 -4px;
  }
}
:where(button, a):focus-visible {
  outline-offset: 3px;
}
::selection {
  background: #ace3c8;
  color: var(--floresta);
}
@media (prefers-reduced-motion: no-preference) {
  :is(
      button,
      .botao-padrao,
      .acao-conta,
      .acao-secundaria,
      .link-menu,
      .atalho-perfil,
      .entrada-cabecalho,
      .botao-institucional,
      summary
    ):active:not(:disabled, .detalhes-cartao) {
    scale: 0.95;
    transition-duration: 90ms;
  }
  .campo-conta:focus-within label {
    color: var(--verde);
  }
}
:where(.campo-conta) label {
  transition: color var(--resposta);
}
.campo-conta
  :is(input, textarea, select):hover:not(:disabled, [aria-invalid="true"]) {
  border-color: #65b58d;
}
.campo-conta :is(input, textarea, select):focus:not([aria-invalid="true"]) {
  box-shadow: var(--sombra-foco);
  border-color: var(--verde);
}

.area-biblioteca
  :where(.campo-conta, form, fieldset, article, section, dl, dt, dd) {
  min-width: 0;
  overflow-wrap: anywhere;
}
.area-biblioteca .botao-padrao {
  max-width: 100%;
  text-align: center;
}
.area-biblioteca :is(input:not([type="checkbox"]), textarea, select) {
  max-width: 100%;
  min-width: 0;
}
</style>
<style>
/* Efeitos feitos com CSS: mude os tempos e as distâncias para ajustar. */
.botao-favorito[aria-pressed="true"] {
  background: #edf5f1;
  border-color: #9bb8aa;
}

@media (prefers-reduced-motion: no-preference) {
  /* Os cartões entram uma única vez, com um pequeno intervalo. */
  .grade-acervo > .cartao-acervo,
  .lista-leituras > .item-leitura,
  .lista-inventario > .item-inventario,
  .lista-emprestimos > .item-emprestimo,
  .resumo-administracao > div {
    animation: aparecer-item 480ms cubic-bezier(0.16, 1, 0.3, 1)
      var(--atraso, 0ms) backwards;
  }
  .grade-acervo > .cartao-acervo:focus-within,
  .lista-leituras > .item-leitura:focus-within {
    animation: none;
  }

  .botao-favorito[aria-pressed="true"] > svg {
    animation: destacar-favorito 300ms ease-out;
  }
  .link-menu > svg {
    transition: transform 180ms;
  }
  .notificacoes[open] .painel-notificacoes {
    animation: revelar-pagina 180ms ease-out;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .cartao-interativo:hover
    :is(
      .dados-cartao h3,
      .dados-emprestimo h2,
      .dados-leitura h2,
      .resumo-administracao dt svg
    ) {
    color: var(--verde);
  }
  .filtro-genero:hover {
    transform: translateY(-2px);
  }
  .link-menu:hover > svg {
    transform: translateX(3px);
  }
}

/* Troca de telas: o conteúdo desliza e o marcador do menu percorre os itens. */
::view-transition {
  pointer-events: none;
}
::view-transition-old(root) {
  animation: sair-tela 120ms ease-in both;
}
::view-transition-new(root) {
  animation: entrar-tela 260ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}
::view-transition-group(marcador-menu) {
  animation-duration: 320ms;
  animation-timing-function: cubic-bezier(0.2, 0.8, 0.25, 1);
}
@keyframes sair-tela {
  to {
    opacity: 0.4;
  }
}
@keyframes entrar-tela {
  from {
    opacity: 0;
  }
}

@keyframes aparecer-item {
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes destacar-favorito {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .area-biblioteca .cartao-interativo:focus-within {
    animation: none;
  }
  .area-biblioteca .cartao-interativo:focus-visible {
    border-color: var(--verde);
  }
  .area-biblioteca
    :is(.botao-padrao, .atalho-perfil, summary, .filtro-genero, .link-menu),
  .pagina-conta
    :is(
      .acao-conta,
      .acao-secundaria,
      .entrada-cabecalho,
      .botao-institucional
    ),
  .favoritar-capa {
    transition:
      scale var(--resposta),
      color var(--resposta),
      box-shadow var(--fluidez),
      background-color var(--resposta),
      border-color var(--resposta),
      transform var(--fluidez);
  }
  .cartao-interativo :is(h2, h3) {
    transition: color var(--resposta);
  }
  .corpo-biblioteca
    > :is(
      form,
      .filtros-administracao,
      .acoes-administracao,
      .filtros-acervo,
      .titulo-secao
    ) {
    animation: revelar-pagina 340ms 60ms backwards;
  }
}
</style>
