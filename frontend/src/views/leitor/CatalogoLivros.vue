<script setup lang="ts">
import { computed, ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import BarraPesquisa from "@/components/livros/BarraPesquisa.vue";
import SeletorUnidade from "@/components/livros/SeletorUnidade.vue";
import GradeLivros from "@/components/livros/GradeLivros.vue";
import DetalhesLivro from "@/components/livros/DetalhesLivro.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { usarUnidade } from "@/composables/usarUnidade";
import { listarLivros } from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
const { unidadeAtual, pertenceUnidade } = usarUnidade();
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
  livros.value.filter(
    (livro) =>
      pertenceUnidade(livro) &&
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
    <SeletorUnidade />
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <section v-if="!carregando && !erro" aria-labelledby="titulo-acervo">
      <div class="titulo-secao">
        <h2 id="titulo-acervo">
          {{ pesquisa ? "Resultados da pesquisa" : "Descubra no acervo"
          }}<template v-if="unidadeAtual"> · {{ unidadeAtual.nome }}</template>
        </h2>
        <span class="quantidade-acervo" role="status"
          >{{ livrosFiltrados.length }}
          {{ livrosFiltrados.length === 1 ? "livro" : "livros" }}</span
        >
      </div>
      <GradeLivros
        v-if="livrosFiltrados.length"
        :livros="livrosFiltrados"
        :biblioteca-id="unidadeAtual?.id"
        @detalhes="selecionado = $event"
      />
      <EstadoVazio
        v-else
        titulo="Nenhum livro encontrado"
        :descricao="
          unidadeAtual
            ? `Não há exemplares em ${unidadeAtual.nome} para esta busca. Escolha outra unidade ou veja todas.`
            : 'Experimente outra pesquisa. Novos títulos aparecem assim que a biblioteca os cadastrar.'
        "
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
