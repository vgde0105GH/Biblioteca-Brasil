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
  <div class="estado-vazio">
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
  background: white;
  text-align: center;
  box-shadow: var(--sombra-cartao);
}
.icone-vazio {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  margin-bottom: 24px;
  border: 1px solid #e1eadf;
  border-radius: 20px;
  background: #f2f6ef;
  color: var(--verde);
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
