<script setup lang="ts">
import { computed, ref } from "vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
import BarraPesquisa from "@/components/livros/BarraPesquisa.vue";
import CartaoLivro from "@/components/livros/CartaoLivro.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { livrosDemonstracao } from "@/dados/livros";
import type { Livro } from "@/interfaces/livro.interface";
const pesquisa = ref("");
const selecionado = ref<Livro | null>(null);
const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
const livrosFiltrados = computed(() =>
  livrosDemonstracao.filter((livro) =>
    normalizar(`${livro.titulo} ${livro.autor} ${livro.genero}`).includes(
      normalizar(pesquisa.value.trim()),
    ),
  ),
);
</script>
<template>
  <LayoutBiblioteca
    titulo="Explore sua próxima leitura"
    descricao="Histórias para descobrir, guardar e compartilhar."
  >
    <BarraPesquisa v-model="pesquisa" />
    <section aria-labelledby="titulo-acervo">
      <div class="titulo-secao">
        <h2 id="titulo-acervo">
          {{ pesquisa ? "Resultados da pesquisa" : "Descubra no acervo" }}
        </h2>
        <span class="quantidade-acervo" role="status"
          >{{ livrosFiltrados.length }}
          {{ livrosFiltrados.length === 1 ? "livro" : "livros" }}</span
        >
      </div>
      <div v-if="livrosFiltrados.length" class="grade-acervo">
        <CartaoLivro
          v-for="livro in livrosFiltrados"
          :key="livro.id"
          :livro="livro"
          @detalhes="selecionado = $event"
        />
      </div>
      <EstadoVazio
        v-else
        titulo="Nenhum livro encontrado"
        descricao="Tente outro título, autor ou gênero para encontrar sua próxima leitura."
        acao=""
      />
    </section>
    <DetalhesLivro
      v-if="selecionado"
      :livro="selecionado"
      @fechar="selecionado = null"
    />
  </LayoutBiblioteca>
</template>
