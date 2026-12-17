<script setup lang="ts">
import { computed, ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import BarraPesquisa from "@/components/livros/BarraPesquisa.vue";
import CartaoLivro from "@/components/livros/CartaoLivro.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { listarLivros } from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
const pesquisa = ref("");
const selecionado = ref<Livro | null>(null);
const {
  dados: livros,
  carregando,
  erro,
  carregar,
} = usarConsultaApi(listarLivros, []);
function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}
const livrosFiltrados = computed(() =>
  livros.value.filter((livro) =>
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
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <section v-if="!carregando && !erro" aria-labelledby="titulo-acervo">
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
        descricao="Experimente outra pesquisa. Novos títulos aparecem assim que a biblioteca os cadastrar."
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
