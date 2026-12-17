<script setup lang="ts">
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import { ref } from "vue";
import { Heart } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import GradeLivros from "@/components/livros/GradeLivros.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { usarFavoritos, type Livro } from "@/composables/usarFavoritos";
const listaFavoritos = usarFavoritos();
const { favoritos, carregando, erro, carregar } = listaFavoritos;
const selecionado = ref<Livro | null>(null);
</script>
<template>
  <LayoutBiblioteca
    titulo="Seus favoritos"
    descricao="Guarde aqui as histórias que despertaram sua curiosidade."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <div v-if="!carregando && !erro" class="titulo-secao">
      <h2>Sua seleção pessoal</h2>
      <span class="quantidade-acervo" role="status"
        >{{ favoritos.length }}
        {{ favoritos.length === 1 ? "livro" : "livros" }}</span
      >
    </div>
    <GradeLivros
      v-if="!carregando && !erro && favoritos.length"
      :livros="favoritos"
      :lista-favoritos="listaFavoritos"
      @detalhes="selecionado = $event"
    />
    <EstadoVazio
      v-else-if="!carregando && !erro"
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
