<script setup lang="ts">
import MarcaBiblioteca from "@/components/MarcaBiblioteca.vue";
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
        >Entrar</RouterLink
      >
    </nav>
  </header>
</template>
<style src="@/assets/conteudo-institucional.css"></style>
