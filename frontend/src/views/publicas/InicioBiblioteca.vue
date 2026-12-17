<script setup lang="ts">
import { ArrowDown, ArrowRight } from "@lucide/vue";
import CabecalhoPublico from "@/components/estrutura/CabecalhoPublico.vue";
import ComoFunciona from "@/components/inicio/ComoFunciona.vue";
import ConviteCadastro from "@/components/inicio/ConviteCadastro.vue";
import RodapePublico from "@/components/estrutura/RodapePublico.vue";
import ListaUnidades from "@/components/inicio/ListaUnidades.vue";
import { usarCenarioInicio } from "@/composables/usarCenarioInicio";
import { usarAberturaInicio } from "@/composables/usarAberturaInicio";

const { pagina } = usarCenarioInicio();
usarAberturaInicio(pagina);
// Cada palavra fica num span para entrar separada (usarAberturaInicio).
const titulo = [
  ["Sua", "próxima", "história"],
  ["começa", "aqui."],
];
</script>

<template>
  <div id="topo" ref="pagina" class="pagina-conta pagina-inicio">
    <div class="progresso-rolagem" aria-hidden="true"></div>
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <main id="inicio" tabindex="-1">
      <div class="abertura-inicio">
        <div class="foto-inicio" aria-hidden="true"></div>
        <CabecalhoPublico />
        <section class="apresentacao-inicio" aria-labelledby="titulo-inicio">
          <h1 id="titulo-inicio">
            <span v-for="(linha, indice) in titulo" :key="indice">
              <template v-for="palavra in linha" :key="palavra"
                ><span class="palavra-titulo">{{ palavra }}</span
                >{{ " " }}</template
              >
            </span>
          </h1>
          <p>
            Entre na sua conta ou
            <span class="trecho-sem-quebra">cadastre-se</span> para fazer parte
            da Biblioteca Brasil.
          </p>
          <nav class="acoes-inicio" aria-label="Comece pela sua conta">
            <RouterLink class="acao-conta" :to="{ name: 'login' }">
              Entrar
              <ArrowRight class="icone-acao" :size="20" aria-hidden="true" />
            </RouterLink>
            <RouterLink class="acao-secundaria" :to="{ name: 'cadastro' }"
              >Cadastrar</RouterLink
            >
          </nav>
          <a class="convite-bibliotecas" href="#bibliotecas">
            Conheça as bibliotecas <ArrowDown :size="18" aria-hidden="true" />
          </a>
        </section>
      </div>
      <ComoFunciona />
      <ListaUnidades />
      <ConviteCadastro />
    </main>
    <RodapePublico />
  </div>
</template>

<style>
.pagina-conta.pagina-inicio {
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  display: block;
  padding: 0;
  background: var(--floresta);

  color: #fff;
}
html:has(.pagina-inicio) {
  scroll-behavior: smooth;
}
.pagina-inicio::before,
.pagina-inicio::after {
  content: "";
  position: fixed;
  inset: -14vh 0;
  pointer-events: none;
}
.pagina-inicio::before {
  z-index: -2;
  translate: 0 var(--deslocamento-fundo, 0px);
  transition: translate 140ms linear;
  background:
    radial-gradient(ellipse at 74% 38%, #22a76566, transparent 54%),
    radial-gradient(ellipse at 6% 92%, #1b865159, transparent 48%),
    var(--floresta);
}
.pagina-inicio::after {
  z-index: -1;
  background: #05180f;
  opacity: var(--sombra-inicio, 0);
  transition: opacity 120ms linear;
}
.abertura-inicio {
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  min-height: 100svh;
  min-height: 100dvh;
  padding: clamp(32px, 5vh, 56px) max(32px, calc((100vw - 1280px) / 2))
    clamp(100px, 18dvh, 240px);
}
.progresso-rolagem {
  position: fixed;
  z-index: 10;
  inset: 0 0 auto;
  height: 3px;
  background: linear-gradient(90deg, var(--esmeralda), var(--menta));
  box-shadow: 0 0 12px #22a76580;
  transform: scaleX(var(--progresso-pagina, 0));
  transform-origin: left;
  pointer-events: none;
}
/* A foto desce mais devagar que o texto e some no verde da próxima seção. */
.foto-inicio {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(black 72%, transparent);
}
.foto-inicio::before,
.foto-inicio::after {
  content: "";
  position: absolute;
  inset: 0;
}
.foto-inicio::before {
  background: url("@/assets/imagens/fundo-biblioteca-brasil.webp") left center /
    cover no-repeat;
  translate: 0 var(--ondas, 0px);
  scale: var(--zoom-foto, 1);
}
.foto-inicio::after {
  background:
    radial-gradient(ellipse at 100% 100%, #061a10f2 12%, transparent 58%),
    linear-gradient(100deg, #061a10c7 12%, #061a1066 48%, transparent 72%),
    linear-gradient(#061a1080, transparent 24%);
}
.cabecalho-inicio .entrada-cabecalho {
  gap: 8px;
  backdrop-filter: blur(14px);
  background: var(--vidro);
  border: 1px solid #ffffff42;
}
.apresentacao-inicio {
  width: 100%;
  max-width: 820px;
  margin-block: auto;
  padding-block: 32px;
}
.apresentacao-inicio h1 {
  margin: 0;
  font-size: clamp(52px, 5.2vw, 78px);
  line-height: 1.07;
  font-weight: 730;
  letter-spacing: -2.4px;
  text-wrap: balance;
}
.apresentacao-inicio h1 > span {
  display: block;
}
.palavra-titulo {
  display: inline-block;
}
.apresentacao-inicio p {
  max-width: 640px;
  text-wrap: balance;
  margin: 26px 0 0;
  color: #eef5f2;
  font-size: 20px;
  line-height: 1.6;
}
.apresentacao-inicio .trecho-sem-quebra {
  white-space: nowrap;
}
.acoes-inicio {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 28px;
}
.pagina-inicio .acoes-inicio > a {
  min-width: 200px;
  min-height: 58px;
  font-size: 17px;
  border-radius: 10px;
  transition:
    transform 220ms,
    background-color 220ms,
    box-shadow 220ms;
}
.pagina-inicio .acoes-inicio .acao-conta {
  background: var(--fundo-botao);
  border-color: #22a76566;
  color: white;
  box-shadow: 0 8px 24px #061d1226;
}
.pagina-inicio .acoes-inicio .acao-secundaria {
  border-color: #ffffff80;
  backdrop-filter: blur(14px);
  background: #ffffff0a;
  color: #fff !important;
}
.pagina-inicio .acoes-inicio a:active {
  transform: translateY(1px) scale(1);
}
.acoes-inicio .icone-acao {
  flex-shrink: 0;
}
@media (hover: hover) and (pointer: fine) {
  .pagina-inicio .acoes-inicio > a:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px #061d1240;
  }
  .pagina-inicio .acoes-inicio .acao-conta:hover {
    border-color: var(--esmeralda);
    background: #15673e;
  }
  .pagina-inicio .acoes-inicio .acao-secundaria:hover {
    border-color: #22a76599;
    background: #ffffff18;
  }
  .acoes-inicio .acao-conta:hover .icone-acao {
    transform: translateX(6px);
  }
}
@media (max-width: 950px) {
  .abertura-inicio {
    padding: 32px 32px 120px;
  }
  .pagina-inicio::before {
    background-position: 30% center;
  }
  .apresentacao-inicio {
    padding-top: clamp(48px, 8vh, 80px);
    max-width: 620px;
  }
  .apresentacao-inicio h1 {
    font-size: clamp(44px, 7vw, 58px);
  }
  .apresentacao-inicio p {
    max-width: 510px;
    font-size: 18px;
  }
}
@media (max-width: 480px) {
  .abertura-inicio {
    padding: 24px 20px 80px;
  }
  .pagina-inicio::before {
    background-position: 20% center;
  }
  .apresentacao-inicio {
    margin-block: 0;
    padding-top: 60px;
    padding-bottom: 0;
  }
  .apresentacao-inicio h1 {
    font-size: clamp(30px, 9.3vw, 44px);
    line-height: 1.12;
    letter-spacing: -1.3px;
  }
  .apresentacao-inicio p {
    margin-top: 24px;
    font-size: 16px;
    line-height: 1.7;
  }
  .acoes-inicio {
    gap: 12px;
    margin-top: 26px;
  }
  .pagina-inicio .acoes-inicio > a {
    flex: 1;
    padding-inline: 12px;
    min-width: 0;
    min-height: 52px;
    font-size: 15px;
  }
}
@media (min-width: 951px) and (max-height: 740px) {
  .abertura-inicio {
    padding-top: 30px;
    padding-bottom: 140px;
  }
  .apresentacao-inicio {
    padding-top: 34px;
  }
  .apresentacao-inicio h1 {
    font-size: 58px;
  }
  .apresentacao-inicio p {
    margin-top: 22px;
    font-size: 18px;
  }
  .acoes-inicio {
    margin-top: 24px;
  }
}

.convite-bibliotecas {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  margin-top: 28px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}
.convite-bibliotecas svg {
  transition: transform 220ms;
}
.convite-bibliotecas:hover svg {
  transform: translateY(4px);
}

@media (min-width: 560px) and (max-width: 950px) and (max-height: 500px) {
  .abertura-inicio {
    padding: 16px 28px 60px;
  }
  .apresentacao-inicio {
    padding-top: 16px;
    max-width: 640px;
  }
  .apresentacao-inicio h1 {
    font-size: clamp(32px, 4.8vw, 40px);
    letter-spacing: -1.6px;
  }
  .apresentacao-inicio p {
    margin-top: 12px;
    font-size: 16px;
    line-height: 1.55;
    max-width: 640px;
  }
  .acoes-inicio {
    margin-top: 12px;
  }
  .pagina-inicio .acoes-inicio > a {
    min-height: 48px;
  }
  .convite-bibliotecas {
    margin-top: 12px;
  }
}
@media (max-width: 999px) and (min-height: 700px) {
  .pagina-inicio .abertura-inicio {
    padding-bottom: clamp(48px, 10vh, 112px);
  }
  .abertura-inicio .apresentacao-inicio {
    margin: auto;
    text-align: center;
    padding-block: 48px;
  }
  .abertura-inicio .apresentacao-inicio p {
    margin-inline: auto;
  }
  .abertura-inicio .acoes-inicio {
    justify-content: center;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .apresentacao-inicio {
    translate: 0 var(--recuo, 0px);
  }
  .apresentacao-inicio {
    opacity: var(--nitidez, 1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .foto-inicio::before {
    translate: none;
    scale: none;
  }
  html:has(.pagina-inicio) {
    scroll-behavior: auto;
  }
  .pagina-inicio::before {
    translate: none;
    transition: none;
  }
  .pagina-inicio::after {
    transition: none;
  }
}
</style>
