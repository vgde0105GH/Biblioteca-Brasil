<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "@lucide/vue";
defineProps<{
  pagina: number;
  paginas: number;
  total: number;
  carregando?: boolean;
}>();
defineEmits<{ mudar: [pagina: number] }>();
</script>
<template>
  <nav
    v-if="paginas > 1"
    class="paginacao-resultados"
    aria-label="Páginas dos resultados"
  >
    <button
      class="botao-padrao secundario"
      :disabled="pagina <= 1 || carregando"
      aria-label="Página anterior"
      @click="$emit('mudar', pagina - 1)"
    >
      <ChevronLeft :size="18" aria-hidden="true" />Anterior</button
    ><span>Página {{ pagina }} de {{ paginas }} · {{ total }} registros</span
    ><button
      class="botao-padrao secundario"
      :disabled="pagina >= paginas || carregando"
      aria-label="Próxima página"
      @click="$emit('mudar', pagina + 1)"
    >
      Próxima<ChevronRight :size="18" aria-hidden="true" />
    </button>
  </nav>
</template>
<style scoped>
.paginacao-resultados {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin: 24px 0;
}
.paginacao-resultados span {
  font-size: 13px;
  color: var(--suave);
}
@media (max-width: 480px) {
  .paginacao-resultados {
    justify-content: center;
  }
  .paginacao-resultados span {
    order: 3;
    flex-basis: 100%;
    text-align: center;
  }
}
</style>
