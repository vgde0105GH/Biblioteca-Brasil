<script setup lang="ts">
import { usarAnimacaoAoRolar } from "@/composables/usarAnimacaoAoRolar";
import type { Efeito } from "@/composables/usarMovimento";
const propriedades = withDefaults(
  defineProps<{ tag?: string; efeito?: Efeito; atraso?: number }>(),
  { tag: "div", efeito: "subir", atraso: 0 },
);
const { elemento } = usarAnimacaoAoRolar(
  propriedades.efeito,
  propriedades.atraso,
);
</script>
<template>
  <component :is="tag" ref="elemento"><slot /></component>
</template>
