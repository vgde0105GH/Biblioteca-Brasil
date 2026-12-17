<script setup lang="ts">
import CartaoLivro from "./CartaoLivro.vue";
import { usarFavoritos, type Livro } from "@/composables/usarFavoritos";
const propriedades = defineProps<{
  livros: Livro[];
  bibliotecaId?: number;
  listaFavoritos?: ReturnType<typeof usarFavoritos>;
}>();
defineEmits<{ detalhes: [livro: Livro] }>();
const {
  estaNosFavoritos,
  alternarFavorito,
  carregando,
  enviando,
  erro,
  carregar,
} = propriedades.listaFavoritos ?? usarFavoritos();
</script>
<template>
  <p v-if="erro" role="alert">
    {{ erro }}
    <button class="botao-padrao secundario" @click="carregar">
      Tentar novamente
    </button>
  </p>
  <TransitionGroup name="catalogo" tag="div" class="grade-acervo">
    <CartaoLivro
      v-for="(livro, indice) in livros"
      :key="livro.id"
      :livro="livro"
      :biblioteca-id="bibliotecaId"
      :style="{ '--atraso': Math.min(indice, 7) * 65 + 'ms' }"
      :favorito="estaNosFavoritos(livro.id)"
      :ocupado="carregando || enviando || !!erro"
      @favoritar="alternarFavorito"
      @detalhes="$emit('detalhes', $event)"
    />
  </TransitionGroup>
</template>
