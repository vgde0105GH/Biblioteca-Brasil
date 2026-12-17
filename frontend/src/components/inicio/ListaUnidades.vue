<script setup lang="ts">
import { bibliotecas } from "@/dados/bibliotecas";
import CartaoUnidade from "@/components/inicio/CartaoUnidade.vue";
</script>

<template>
  <section
    id="bibliotecas"
    class="informacoes-bibliotecas"
    aria-label="Nossas bibliotecas"
  >
    <div class="lista-bibliotecas">
      <CartaoUnidade
        v-for="(biblioteca, indice) in bibliotecas"
        :key="biblioteca.identificador"
        :biblioteca="biblioteca"
        :indice="indice"
      />
    </div>
  </section>
</template>

<style>
.informacoes-bibliotecas {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 92px max(24px, calc((100vw - 1280px) / 2));
  color: #fff;
}
.lista-bibliotecas {
  display: grid;
  gap: var(--espaco-g);
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.resumo-biblioteca {
  min-width: 0;
  background: var(--superficie);
  color: var(--tinta);
}
.quadro-biblioteca {
  padding: clamp(22px, 2.5vw, 36px);
}
.sequencia-biblioteca {
  display: flex;
  gap: 12px;
  align-items: center;
  color: var(--verde);
  font-size: 12px;
  text-transform: uppercase;
  font-weight: 650;
  letter-spacing: 0.1em;
  margin-bottom: 22px;
}
.sequencia-biblioteca svg {
  padding: 10px;
  width: 44px;
  height: 44px;
  background: var(--verde-suave);
  border-radius: 12px;
}
.titulo-cena {
  margin: 0;
  font-weight: 700;
}
.nome-biblioteca {
  display: block;
  color: var(--tinta);
  font-size: clamp(28px, 2.2vw, 36px);
  line-height: 1.25;
  letter-spacing: -1.2px;
}
.indicadores-unidade {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 24px 0 0;
  color: var(--suave);
  font-size: var(--texto-apoio);
}
.indicadores-unidade dd {
  margin: 0;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  color: var(--tinta);
}
.indicadores-unidade div:nth-child(-n + 2) {
  padding-bottom: 16px;
}
.indicadores-unidade div:nth-child(-n + 2) dd {
  font-size: clamp(22px, 2vw, 30px);
  letter-spacing: -0.04em;
  color: var(--verde);
}
.indicadores-unidade div:nth-child(n + 3) {
  grid-column: 1/-1;
  display: flex;
  justify-content: space-between;
  padding-block: 10px;
  border-top: var(--linha-cartao);
}
@media (prefers-reduced-motion: no-preference) {
  .sequencia-biblioteca svg {
    transition:
      transform var(--fluidez),
      background var(--fluidez),
      color var(--fluidez);
  }
  .resumo-biblioteca:hover .sequencia-biblioteca svg {
    transform: rotate(-6deg) scale(1.07);
    background: var(--verde);
    color: white;
  }
}
@media (max-width: 899px) {
  .informacoes-bibliotecas {
    padding-block: 56px 48px;
  }
  .lista-bibliotecas {
    grid-template-columns: 1fr;
    max-width: 560px;
    width: 100%;
    margin-inline: auto;
  }
  .sequencia-biblioteca {
    margin-bottom: 18px;
  }
  .nome-biblioteca {
    font-size: 26px;
  }
}
</style>
