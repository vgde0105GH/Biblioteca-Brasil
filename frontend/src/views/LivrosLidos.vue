<script setup lang="ts">
import { BookCheck } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
import CapaLivro from "@/components/livros/CapaLivro.vue";
import { usarListaLocal } from "@/composables/usarListaLocal";
interface LivroLido {
  codigo: string;
  titulo: string;
  autor: string;
  editora?: string;
  ano?: string;
}
const livros = usarListaLocal<LivroLido>("livrosBiblioteca");
</script>
<template>
  <LayoutBiblioteca
    titulo="Livros lidos"
    descricao="Um espaço para acompanhar sua jornada de leitura."
  >
    <div class="titulo-secao">
      <h2>Minha biblioteca</h2>
      <span class="quantidade-acervo"
        >{{ livros.length }}
        {{
          livros.length === 1 ? "livro cadastrado" : "livros cadastrados"
        }}</span
      >
    </div>
    <div v-if="livros.length" class="lista-leituras">
      <article v-for="livro in livros" :key="livro.codigo" class="item-leitura">
        <CapaLivro compacta :titulo="livro.titulo" :autor="livro.autor" />
        <div class="dados-leitura">
          <h3>{{ livro.titulo }}</h3>
          <p>{{ livro.autor }}</p>
          <small
            >{{ livro.editora || "Editora não informada" }} ·
            {{ livro.ano || "Ano não informado" }}</small
          >
        </div>
        <span class="quantidade-acervo">Cadastrado</span>
      </article>
    </div>
    <EstadoVazio
      v-else
      titulo="Toda jornada começa com um livro"
      descricao="Seus livros cadastrados aparecerão aqui. Explore o acervo e encontre uma nova leitura."
      ><template #icone
        ><BookCheck
          :size="28"
          :stroke-width="1.4"
          aria-hidden="true" /></template
    ></EstadoVazio>
  </LayoutBiblioteca>
</template>
