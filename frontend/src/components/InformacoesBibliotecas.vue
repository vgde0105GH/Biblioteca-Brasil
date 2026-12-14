<script setup lang="ts">
import { bibliotecas } from "@/dados/bibliotecas";
import ResumoBiblioteca from "@/components/ResumoBiblioteca.vue";
</script>

<template>
  <section
    id="bibliotecas"
    class="informacoes-bibliotecas"
    aria-label="Nossas bibliotecas"
  >
    <div class="lista-bibliotecas">
      <ResumoBiblioteca
        v-for="(biblioteca, indice) in bibliotecas"
        :key="biblioteca.identificador"
        :biblioteca="biblioteca"
        :indice="indice"
        :style="{ '--atraso': indice * 120 + 'ms' }"
      />
    </div>
  </section>
</template>

<style src="@/assets/informacoes-bibliotecas.css"></style>
