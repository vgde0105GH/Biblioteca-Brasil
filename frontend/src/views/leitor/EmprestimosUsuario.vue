<script setup lang="ts">
import { computed } from "vue";
import { Handshake } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import ListaEmprestimos from "@/components/emprestimos/ListaEmprestimos.vue";
import { LIMITE_LIVROS_ATIVOS } from "@/dados/regras-emprestimo";
import { usarEmprestimos } from "@/composables/usarEmprestimos";
const { dados, carregando, erro, carregar, enviando, mensagem, atualizar } =
  usarEmprestimos();
const ativos = computed(
  () =>
    dados.value.filter(
      (item) => item.situacao === "solicitado" || item.situacao === "retirado",
    ).length,
);
</script>
<template>
  <LayoutBiblioteca
    titulo="Seus empréstimos"
    descricao="Acompanhe solicitações, retiradas e devoluções da sua conta."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <p v-if="mensagem" class="mensagem-perfil" role="status">{{ mensagem }}</p>
    <template v-if="!carregando && !erro"
      ><div class="titulo-secao">
        <h2>Histórico de leitura</h2>
        <span class="quantidade-acervo"
          >{{ ativos }} de {{ LIMITE_LIVROS_ATIVOS }} ativos</span
        >
      </div>
      <ListaEmprestimos
        v-if="dados.length"
        :emprestimos="dados"
        :enviando="enviando"
        @cancelar="atualizar" /><EstadoVazio
        v-else
        titulo="Sua próxima leitura espera por você"
        descricao="Escolha um livro do acervo e solicite a retirada para hoje ou uma data futura."
        ><template #icone
          ><Handshake :size="28" aria-hidden="true" /></template></EstadoVazio
    ></template>
  </LayoutBiblioteca>
</template>
