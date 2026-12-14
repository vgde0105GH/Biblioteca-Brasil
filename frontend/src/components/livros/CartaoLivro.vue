<script setup lang="ts">
import { ArrowUpRight, Star } from "@lucide/vue";
import CapaLivro from "./CapaLivro.vue";
import type { Livro } from "@/interfaces/livro.interface";
defineProps<{ livro: Livro }>();
defineEmits<{ detalhes: [livro: Livro] }>();
</script>
<template>
  <article class="cartao-acervo">
    <CapaLivro :capa="livro.capa" :titulo="livro.titulo" :autor="livro.autor" />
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
  border: 1px solid #e0e8e0;
  border-radius: 18px;
  background: white;
  box-shadow: var(--sombra-cartao);
  transition:
    transform 220ms,
    box-shadow 220ms;
}
.dados-cartao {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 18px 8px 4px;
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
  font-size: 10px;
  line-height: 1.5;
  font-weight: 550;
  background: #eff5ef;
  padding: 4px 8px;
  border-radius: 6px;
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
  font-size: 15px;
  letter-spacing: -0.3px;
  line-height: 1.5;
}
.dados-cartao p {
  margin: 7px 0 20px;
  font-size: 12px;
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
  border-top: 1px solid #e7ece6;
  color: var(--verde);
  background: transparent;
  font-weight: 600;
  font-size: 12px;
  text-align: left;
}
.detalhes-cartao svg {
  transition: transform 180ms;
}
@media (hover: hover) {
  .cartao-acervo:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px #163a2710;
  }
  .detalhes-cartao:hover svg {
    transform: translate(2px, -2px);
  }
}
</style>
