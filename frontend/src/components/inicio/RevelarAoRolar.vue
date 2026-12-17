<script setup lang="ts">
import { usarAnimacaoAoRolar } from "@/composables/usarAnimacaoAoRolar";
withDefaults(
  defineProps<{
    tag?: string;
    efeito?: "subir" | "esquerda" | "direita" | "ampliar";
    atraso?: number;
  }>(),
  { tag: "div", efeito: "subir", atraso: 0 },
);
const { elemento, animar, visivel } = usarAnimacaoAoRolar();
</script>
<template>
  <component
    :is="tag"
    ref="elemento"
    class="revelar"
    :class="{ 'animacao-preparada': animar, 'revelar-visivel': visivel }"
    :data-efeito="efeito"
    :style="{ '--atraso': atraso + 'ms' }"
  >
    <slot />
  </component>
</template>
<style scoped>
.revelar.animacao-preparada:not(.revelar-visivel):not(:focus-within) {
  opacity: 0;
  transform: translateY(70px);
}
.revelar.animacao-preparada:not(.revelar-visivel)[data-efeito="esquerda"] {
  transform: translateX(-70px);
}
.revelar.animacao-preparada:not(.revelar-visivel)[data-efeito="direita"] {
  transform: translateX(70px);
}
.revelar.animacao-preparada:not(.revelar-visivel)[data-efeito="ampliar"] {
  transform: translateY(50px) scale(0.88);
}
/* Só a entrada é gradual; ao sair da tela, o bloco se prepara na hora. */
.revelar.animacao-preparada.revelar-visivel {
  transition:
    opacity 700ms var(--atraso) ease-out,
    transform 850ms var(--atraso) cubic-bezier(0.16, 1, 0.3, 1),
    translate var(--fluidez),
    border-color var(--fluidez),
    box-shadow var(--fluidez);
}
</style>
