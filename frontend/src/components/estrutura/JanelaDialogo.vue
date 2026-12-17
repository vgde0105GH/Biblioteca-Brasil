<script setup lang="ts">
import { onMounted, ref } from "vue";
import { X } from "@lucide/vue";
defineProps<{ tituloId: string }>();
const emitir = defineEmits<{ fechar: [] }>();
const janela = ref<HTMLDialogElement | null>(null);
onMounted(() => janela.value?.showModal());
</script>
<template>
  <Teleport to="body"
    ><dialog
      ref="janela"
      class="janela-dialogo"
      :aria-labelledby="tituloId"
      @close="emitir('fechar')"
      @click.self="janela?.close()"
    >
      <button
        type="button"
        class="fechar-dialogo"
        aria-label="Fechar janela"
        @click="janela?.close()"
      >
        <X :size="21" aria-hidden="true" /></button
      ><slot /></dialog
  ></Teleport>
</template>
<style scoped>
.janela-dialogo {
  width: min(800px, calc(100% - 32px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 36px;
  border: 1px solid var(--borda);
  border-radius: 24px;
  color: var(--tinta);
  background: white;
  box-shadow: 0 24px 100px #00291e33;
  overflow-y: auto;
  animation: revelar-pagina 220ms ease both;
}
.janela-dialogo::backdrop {
  background: #061a1499;
  backdrop-filter: blur(10px);
}
.fechar-dialogo {
  display: grid;
  place-items: center;
  position: absolute;
  top: 12px;
  right: 12px;
  width: 44px;
  height: 44px;
  transition:
    background-color var(--fluidez),
    border-color var(--fluidez);
  border: 1px solid var(--borda);
  border-radius: 50%;
  background: white;
  color: var(--verde);
  z-index: 1;
}
.fechar-dialogo:hover {
  background: var(--verde-suave);
  border-color: var(--esmeralda);
}
@media (max-width: 480px) {
  .janela-dialogo {
    padding: 44px 20px 24px;
    border-radius: 18px;
  }
}
</style>
