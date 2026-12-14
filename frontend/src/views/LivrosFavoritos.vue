<script setup lang="ts">
import { ref } from "vue";
import { Heart } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
import CartaoLivro from "@/components/livros/CartaoLivro.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { usarFavoritos, type Livro } from "@/composables/usarFavoritos";
const { favoritos } = usarFavoritos();
const selecionado = ref<Livro | null>(null);
</script>
<template>
  <LayoutBiblioteca
    titulo="Seus favoritos"
    descricao="Guarde aqui as histórias que despertaram sua curiosidade."
  >
    <div class="titulo-secao">
      <h2>Sua seleção pessoal</h2>
      <span class="quantidade-acervo" role="status"
        >{{ favoritos.length }}
        {{ favoritos.length === 1 ? "livro" : "livros" }}</span
      >
    </div>
    <div v-if="favoritos.length" class="grade-acervo">
      <CartaoLivro
        v-for="livro in favoritos"
        :key="livro.id"
        :livro="livro"
        @detalhes="selecionado = $event"
      />
    </div>
    <EstadoVazio
      v-else
      titulo="Sua próxima história pode estar aqui"
      descricao="Ao encontrar um livro que goste, adicione aos favoritos para vê-lo depois."
      ><template #icone
        ><Heart :size="28" :stroke-width="1.4" aria-hidden="true" /></template
    ></EstadoVazio>
    <DetalhesLivro
      v-if="selecionado"
      :livro="selecionado"
      @fechar="selecionado = null"
    />
  </LayoutBiblioteca>
</template>
