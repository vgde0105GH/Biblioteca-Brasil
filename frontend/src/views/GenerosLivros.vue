<script setup lang="ts">
import { computed, ref } from "vue";
import { Check } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import CartaoLivro from "@/components/livros/CartaoLivro.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { listarLivros } from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
const generosSelecionados = ref<string[]>([]);
const selecionado = ref<Livro | null>(null);
const {
  dados: livros,
  carregando,
  erro,
  carregar,
} = usarConsultaApi(listarLivros, []);
const generos = computed(() =>
  [...new Set(livros.value.map((livro) => livro.genero))].sort((a, b) =>
    a.localeCompare(b, "pt-BR"),
  ),
);
const filtrados = computed(() =>
  livros.value.filter(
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
    descricao="Encontre histórias que combinam com você."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <template v-if="!carregando && !erro"
      ><section
        v-if="generos.length"
        class="filtros-acervo"
        aria-labelledby="titulo-generos"
      >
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
            v-for="genero in generos"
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
        descricao="Ainda não há livros nesta seleção. Experimente outro filtro ou aguarde os novos títulos."
        acao=""
    /></template>
    <DetalhesLivro
      v-if="selecionado"
      :livro="selecionado"
      @fechar="selecionado = null"
    />
  </LayoutBiblioteca>
</template>
