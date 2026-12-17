<script setup lang="ts">
import { BookOpen, ArrowRight } from "@lucide/vue";
withDefaults(
  defineProps<{
    titulo: string;
    descricao: string;
    destino?: string;
    acao?: string;
  }>(),
  { destino: "/feed", acao: "Explorar livros" },
);
</script>
<template>
  <div class="estado-vazio cartao-interativo">
    <span class="icone-vazio"
      ><slot name="icone"
        ><BookOpen :size="28" :stroke-width="1.4" aria-hidden="true" /></slot
    ></span>
    <h2>{{ titulo }}</h2>
    <p>{{ descricao }}</p>
    <RouterLink v-if="acao" :to="destino" class="botao-padrao"
      >{{ acao }}<ArrowRight :size="17" aria-hidden="true"
    /></RouterLink>
  </div>
</template>
<style scoped>
.estado-vazio {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 340px;
  padding: 48px 24px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
  background:
    radial-gradient(ellipse at center top, #22a76510, transparent 62%),
    var(--superficie);
  animation: aparecer-item 440ms ease-out backwards;
  text-align: center;
  box-shadow: var(--sombra-cartao);
}
.icone-vazio {
  display: grid;
  place-items: center;
  position: relative;
  width: 66px;
  height: 66px;
  margin-bottom: 32px;
  border: 1px solid #22a76544;
  box-shadow:
    0 0 0 8px #22a7650c,
    0 0 0 16px #22a76506;
  border-radius: 20px;
  background: var(--verde-suave);
  color: var(--verde);
}
@media (prefers-reduced-motion: no-preference) {
  .icone-vazio {
    animation: surgir-icone 520ms 90ms cubic-bezier(0.2, 0.8, 0.35, 1.4)
      backwards;
  }
}
@keyframes surgir-icone {
  from {
    opacity: 0;
    transform: rotate(-12deg) scale(0.6);
  }
}
.estado-vazio h2 {
  font-size: 21px;
}
.estado-vazio p {
  max-width: 390px;
  margin-top: 12px;
  font-size: 14px;
}
.estado-vazio .botao-padrao {
  margin-top: 26px;
}
</style>
