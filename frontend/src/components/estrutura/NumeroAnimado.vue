<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";
const propriedades = withDefaults(
  defineProps<{ valor: number; ativo?: boolean }>(),
  { ativo: true },
);
const formatador = new Intl.NumberFormat("pt-BR");
const atual = ref(propriedades.valor);
let quadro = 0;
// Conta de zero até o valor, se a pessoa não pediu menos movimento.
function contar() {
  cancelAnimationFrame(quadro);
  atual.value = propriedades.valor;
  if (
    !propriedades.ativo ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const inicio = performance.now();
  function avancar(agora: number) {
    const progresso = Math.min(Math.max((agora - inicio) / 1100, 0), 1);
    atual.value = Math.round(
      propriedades.valor * (1 - Math.pow(1 - progresso, 4)),
    );
    if (progresso < 1) quadro = requestAnimationFrame(avancar);
  }
  avancar(inicio);
}
watch(() => [propriedades.valor, propriedades.ativo], contar, {
  immediate: true,
});
onBeforeUnmount(() => cancelAnimationFrame(quadro));
</script>
<template>
  <span>
    <span aria-hidden="true">{{ formatador.format(atual) }}</span>
    <span class="somente-leitor">{{ formatador.format(valor) }}</span>
  </span>
</template>
