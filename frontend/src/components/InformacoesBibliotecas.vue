<script setup lang="ts">
import { ArrowUp } from "@lucide/vue";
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
    <footer class="rodape-bibliotecas">
      <a href="#topo" class="voltar-ao-topo">
        <ArrowUp :size="20" aria-hidden="true" />Voltar ao topo
      </a>
    </footer>
  </section>
</template>

<style src="@/assets/informacoes-bibliotecas.css"></style>
