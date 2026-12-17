<script setup lang="ts">
import { computed } from "vue";
import { ArrowUpRight, Star, Heart } from "@lucide/vue";
import CapaLivro from "./CapaLivro.vue";
import type { Livro } from "@/interfaces/livro.interface";
const propriedades = defineProps<{
  livro: Livro;
  bibliotecaId?: number;
  favorito: boolean;
  ocupado: boolean;
}>();
defineEmits<{ favoritar: [livro: Livro]; detalhes: [livro: Livro] }>();
// Conta exemplares aptos; a data livre só é confirmada na solicitação.
const quantidade = computed(() =>
  propriedades.bibliotecaId
    ? (propriedades.livro.unidades?.find(
        (item) => item.bibliotecaId === propriedades.bibliotecaId,
      )?.quantidade ?? 0)
    : propriedades.livro.exemplares,
);
const descricaoAcervo = computed(() => {
  if (!quantidade.value) return "Sem exemplares";
  return quantidade.value === 1
    ? "1 exemplar"
    : `${quantidade.value} exemplares`;
});
</script>
<template>
  <article class="cartao-acervo cartao-interativo">
    <div class="moldura-livro">
      <CapaLivro
        :capa="livro.capa"
        :titulo="livro.titulo"
        :autor="livro.autor"
      />
      <button
        type="button"
        class="favoritar-capa"
        :aria-pressed="favorito"
        :aria-label="
          (favorito ? 'Remover dos favoritos: ' : 'Adicionar aos favoritos: ') +
          livro.titulo
        "
        :disabled="ocupado"
        @click="$emit('favoritar', livro)"
      >
        <Heart
          :size="20"
          :fill="favorito ? 'currentColor' : 'none'"
          aria-hidden="true"
        />
      </button>
      <span class="acervo-cartao" :class="{ 'sem-exemplares': !quantidade }">{{
        descricaoAcervo
      }}</span>
    </div>
    <div class="dados-cartao">
      <div class="linha-genero">
        <span class="genero-cartao">{{ livro.genero }}</span><span
          v-if="livro.nota"
          class="nota-cartao"
          ><Star :size="13" aria-hidden="true" />{{
            livro.nota.toLocaleString("pt-BR")
          }}<span class="somente-leitor"> de 5</span></span
        >
      </div>
      <h3>{{ livro.titulo }}</h3>
      <p>{{ livro.autor }}</p>
      <button
        type="button"
        class="detalhes-cartao"
        :aria-label="`Ver detalhes de ${livro.titulo}`"
        @click="$emit('detalhes', livro)"
      >
        Ver detalhes <ArrowUpRight :size="17" aria-hidden="true" />
      </button>
    </div>
  </article>
</template>
<style scoped>
.cartao-acervo {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 12px;
  container-type: inline-size;
  isolation: isolate;
  position: relative;
}
@media (prefers-reduced-motion: no-preference) {
  .cartao-acervo:has(.detalhes-cartao:active) {
    scale: 0.98;
  }
}
.moldura-livro {
  position: relative;
}
.favoritar-capa {
  position: absolute;
  z-index: 2;
  right: 8px;
  top: 8px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #061a1073;
  box-shadow:
    inset 0 1px 0 #ffffff2e,
    0 4px 14px #061a1033;
  border: 1px solid #ffffff40;
  backdrop-filter: blur(12px) saturate(1.4);
  color: white;
  transition:
    scale var(--resposta),
    color var(--resposta),
    background var(--fluidez),
    transform var(--fluidez);
}
.favoritar-capa:hover {
  background: var(--floresta);
}
.favoritar-capa[aria-pressed="true"] {
  color: #be123c;
  background: #fff1f2db;
  border-color: #ffffffb3;
}
.favoritar-capa[aria-pressed="true"] svg {
  animation: destacar-favorito 320ms;
}
.favoritar-capa:active {
  background: #061a10bf;
}
.acervo-cartao {
  position: absolute;
  left: 12px;
  bottom: 10px;
  max-width: calc(100% - 20px);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid #ffffff2e;
  border-radius: 999px;
  background: #061a10b8;
  backdrop-filter: blur(12px);
  color: white;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.acervo-cartao::before {
  content: "";
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--esmeralda);
  box-shadow: 0 0 8px var(--esmeralda);
}
.acervo-cartao.sem-exemplares::before {
  background: #cbd5e1;
  box-shadow: none;
}
.dados-cartao {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 22px 6px 6px;
}
.linha-genero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.genero-cartao {
  color: var(--verde);
  overflow-wrap: anywhere;
  font-size: 12px;
  line-height: 1.5;
  font-weight: 550;
  background: var(--verde-suave);
  padding: 4px 8px;
  border-radius: 999px;
}
.nota-cartao {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--suave);
}
.nota-cartao svg {
  color: #957221;
}
.dados-cartao h3 {
  margin: 0;
  color: var(--tinta);
  font-size: clamp(16px, 8cqw, 19px);
  font-weight: 700;
  letter-spacing: -0.3px;
  line-height: 1.5;
}
.dados-cartao p {
  margin: 5px 0 16px;
  color: var(--suave);
  font-size: 14px;
}
.detalhes-cartao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 44px;
  padding: 12px 0 8px;
  margin-top: auto;
  border: 0;
  border-top: var(--linha-cartao);
  color: var(--verde);
  background: transparent;
  font-weight: 600;
  font-size: 13px;
  text-align: left;
}
.detalhes-cartao svg {
  transition: transform 180ms;
}
@media (hover: hover) {
  .detalhes-cartao:hover svg {
    transform: translate(2px, -2px);
  }
}

.detalhes-cartao::before {
  /* A área de clique acompanha o cartão inteiro, inclusive a capa. */
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: var(--raio-cartao);
}
.cartao-acervo:has(.detalhes-cartao:focus-visible) {
  outline: 2px solid var(--verde);
  outline-offset: 3px;
}
@container (max-width:165px) {
  .dados-cartao {
    padding: 14px 0 0;
  }
  .linha-genero {
    flex-wrap: wrap;
    gap: 4px;
  }
  .favoritar-capa {
    right: 4px;
    top: 4px;
  }
  .acervo-cartao {
    left: 8px;
    bottom: 8px;
    padding-inline: 8px;
  }
  .detalhes-cartao {
    gap: 4px;
    font-size: 12px;
  }
  .dados-cartao p {
    font-size: 13px;
  }
}
</style>
