<script setup lang="ts">
import { computed } from "vue";
import { CalendarDays } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import EstadoVazio from "@/components/estrutura/EstadoVazio.vue";
import ListaEmprestimos from "@/components/emprestimos/ListaEmprestimos.vue";
import { usarEmprestimos } from "@/composables/usarEmprestimos";
const { dados, carregando, erro, carregar, enviando, mensagem, atualizar } =
  usarEmprestimos();
const agendados = computed(() =>
  dados.value.filter((item) => item.situacao === "solicitado"),
);
</script>
<template>
  <LayoutBiblioteca
    titulo="Retiradas agendadas"
    descricao="Livros solicitados que aguardam sua retirada na biblioteca."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <p v-if="mensagem" class="mensagem-perfil" role="status">{{ mensagem }}</p>
    <template v-if="!carregando && !erro"
      ><ListaEmprestimos
        v-if="agendados.length"
        :emprestimos="agendados"
        :enviando="enviando"
        @cancelar="atualizar" /><EstadoVazio
        v-else
        titulo="Sua agenda está livre"
        descricao="Selecione um livro no acervo e escolha uma data de retirada."
        ><template #icone
          ><CalendarDays
            :size="28"
            aria-hidden="true" /></template></EstadoVazio
    ></template>
  </LayoutBiblioteca>
</template>
