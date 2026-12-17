<script setup lang="ts">
import { UserRound } from "@lucide/vue";
import MarcaBiblioteca from "@/components/estrutura/MarcaBiblioteca.vue";
</script>
<template>
  <header class="cabecalho-inicio cabecalho-biblioteca">
    <MarcaBiblioteca />
    <nav class="navegacao-biblioteca" aria-label="Navegação principal">
      <RouterLink :to="{ name: 'inicio', hash: '#sobre' }">Sobre</RouterLink>
      <RouterLink :to="{ name: 'inicio', hash: '#bibliotecas' }"
        >Unidades</RouterLink
      >
      <RouterLink class="entrada-cabecalho" :to="{ name: 'login' }"
        ><UserRound :size="17" aria-hidden="true" /> Entrar</RouterLink
      >
    </nav>
  </header>
</template>
<style src="@/assets/estilos/publicas/conteudo-institucional.css"></style>
