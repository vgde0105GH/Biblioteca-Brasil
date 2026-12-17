<script setup lang="ts">
import { ArrowLeft } from "@lucide/vue";
import { useRoute } from "vue-router";
import MarcaBiblioteca from "@/components/estrutura/MarcaBiblioteca.vue";
import ApresentacaoConta from "@/components/conta/ApresentacaoConta.vue";

const rota = useRoute();
</script>
<template>
  <div class="pagina-conta pagina-formulario">
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <ApresentacaoConta />
    <main id="inicio" class="conteudo-cadastro">
      <header class="cabecalho-acesso"><MarcaBiblioteca /></header>
      <div class="area-formulario">
        <RouterLink
          v-if="rota.name !== 'inicio'"
          class="voltar-inicio"
          :to="{ name: 'inicio' }"
        >
          <ArrowLeft :size="16" aria-hidden="true" /> Voltar para o início
        </RouterLink>
        <slot />
      </div>
    </main>
  </div>
</template>
<style src="@/assets/estilos/conta/formulario-conta.css"></style>
