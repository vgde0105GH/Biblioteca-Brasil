<script setup lang="ts">
import { ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import PaginacaoResultados from "@/components/estrutura/PaginacaoResultados.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { listarLeitoresAdministracao } from "@/services/api";
import {
  paginaVazia,
  type LeitorAdministracao,
} from "@/interfaces/inventario.interface";
const pagina = ref(1),
  pesquisa = ref("");
const { dados, carregando, erro, carregar } = usarConsultaApi(
  () => listarLeitoresAdministracao(pagina.value, pesquisa.value),
  paginaVazia<LeitorAdministracao>(),
);
function pesquisar() {
  pagina.value = 1;
  void carregar();
}
function mudarPagina(valor: number) {
  pagina.value = valor;
  void carregar();
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Contas e leitores"
    descricao="Consulte os contatos necessários ao atendimento. Senhas e documentos não são exibidos."
  >
    <RouterLink class="botao-padrao secundario" to="/administracao"
      >Voltar à administração</RouterLink
    >
    <form class="filtros-administracao" @submit.prevent="pesquisar">
      <div class="campo-conta">
        <label for="pesquisa-leitores">Nome ou e-mail</label
        ><input
          id="pesquisa-leitores"
          v-model="pesquisa"
          type="search"
          maxlength="100"
        />
      </div>
      <button class="botao-padrao">Pesquisar leitores</button>
    </form>
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <template v-if="!carregando && !erro"
      ><div class="lista-inventario">
        <article
          v-for="leitor in dados.itens"
          :key="leitor.id"
          class="item-inventario"
        >
          <div>
            <h2>{{ leitor.nome }}</h2>
            <p>{{ leitor.email }}</p>
          </div>
          <span class="quantidade-acervo">{{
            leitor.nivelAcesso === "admin" ? "Administração" : "Usuário"
          }}</span>
        </article>
      </div>
      <p v-if="!dados.itens.length" class="mensagem-inventario">
        Nenhuma conta encontrada.
      </p>
      <PaginacaoResultados
        :pagina="dados.pagina"
        :paginas="dados.paginas"
        :total="dados.total"
        @mudar="mudarPagina"
    /></template>
  </LayoutBiblioteca>
</template>
<style src="@/assets/administracao-biblioteca.css"></style>
