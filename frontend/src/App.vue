<script setup lang="ts">
import { RouterView } from "vue-router";
import EstilosGerais from "@/components/estilos/EstilosGerais.vue";
import EstilosConta from "@/components/estilos/EstilosConta.vue";
</script>
<template>
  <EstilosGerais />
  <EstilosConta />
  <RouterView />
</template>
