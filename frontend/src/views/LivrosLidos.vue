<script setup lang="ts">
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import CapaLivro from "@/components/livros/CapaLivro.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { listarLidos, removerLeitura, ErroApi } from "@/services/api";
import { ref } from "vue";
const {
  dados: livros,
  carregando,
  erro,
  carregar,
} = usarConsultaApi(listarLidos, []);
const removendo = ref(false);
const mensagem = ref("");
async function remover(id: number) {
  if (removendo.value) return;
  removendo.value = true;
  mensagem.value = "";
  try {
    await removerLeitura("lido", id);
    await carregar();
  } catch (falha) {
    mensagem.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível remover esta leitura.";
  } finally {
    removendo.value = false;
  }
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Livros lidos"
    descricao="As histórias que já fazem parte da sua jornada."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <p v-if="mensagem" role="alert">{{ mensagem }}</p>
    <template v-if="!carregando && !erro"
      ><div v-if="livros.length" class="lista-leituras">
        <article
          v-for="(livro, indice) in livros"
          :key="livro.id"
          :style="{ '--atraso': Math.min(indice, 6) * 65 + 'ms' }"
          class="item-leitura cartao-interativo"
        >
          <CapaLivro
            compacta
            :capa="livro.capa"
            :titulo="livro.titulo"
            :autor="livro.autor"
          />
          <div class="dados-leitura">
            <h2>{{ livro.titulo }}</h2>
            <p>{{ livro.autor }}</p>
          </div>
          <button
            class="botao-padrao secundario"
            :disabled="removendo"
            @click="remover(livro.id)"
          >
            Remover da lista
          </button>
        </article>
      </div>
      <EstadoVazio
        v-else
        titulo="Toda jornada começa com um livro"
        descricao="Ao concluir uma leitura, abra o livro no acervo e escolha Já li este livro."
    /></template>
  </LayoutBiblioteca>
</template>
