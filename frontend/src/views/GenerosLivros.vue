<script setup lang="ts">
import { computed, ref } from "vue";
import { Check } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
import CartaoLivro from "@/components/livros/CartaoLivro.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { livrosDemonstracao, generosLiterarios } from "@/dados/livros";
import type { Livro } from "@/interfaces/livro.interface";
const generosSelecionados = ref<string[]>([]);
const selecionado = ref<Livro | null>(null);
const filtrados = computed(() =>
  livrosDemonstracao.filter(
    (livro) =>
      !generosSelecionados.value.length ||
      generosSelecionados.value.includes(livro.genero),
  ),
);
function alternarGenero(genero: string) {
  generosSelecionados.value = generosSelecionados.value.includes(genero)
    ? generosSelecionados.value.filter((item) => item !== genero)
    : [...generosSelecionados.value, genero];
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Gêneros literários"
    descricao="Encontre histórias que combinam com você. Selecione um ou mais gêneros."
  >
    <section class="filtros-acervo" aria-labelledby="titulo-generos">
      <div class="titulo-secao">
        <h2 id="titulo-generos">O que você quer ler?</h2>
        <button
          v-if="generosSelecionados.length"
          class="limpar-filtros"
          @click="generosSelecionados = []"
        >
          Limpar seleção
        </button>
      </div>
      <div class="lista-generos">
        <button
          v-for="genero in generosLiterarios"
          :key="genero"
          class="filtro-genero"
          :aria-pressed="generosSelecionados.includes(genero)"
          @click="alternarGenero(genero)"
        >
          {{ genero
          }}<Check
            v-if="generosSelecionados.includes(genero)"
            :size="14"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
    <section aria-labelledby="titulo-resultados">
      <div class="titulo-secao">
        <h2 id="titulo-resultados">
          {{
            generosSelecionados.length
              ? "Suas descobertas"
              : "Explore os livros"
          }}
        </h2>
        <span class="quantidade-acervo" role="status"
          >{{ filtrados.length }}
          {{ filtrados.length === 1 ? "livro" : "livros" }}</span
        >
      </div>
      <div v-if="filtrados.length" class="grade-acervo">
        <CartaoLivro
          v-for="livro in filtrados"
          :key="livro.id"
          :livro="livro"
          @detalhes="selecionado = $event"
        />
      </div>
      <EstadoVazio
        v-else
        titulo="Novas histórias vêm por aí"
        descricao="Ainda não há livros destes gêneros nesta seleção. Experimente outro filtro."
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
