<script setup lang="ts">
import { Landmark } from "@lucide/vue";
import { computed } from "vue";
import type { BibliotecaResumo } from "@/interfaces/biblioteca-resumo.interface";
import { usarAnimacaoAoRolar } from "@/composables/usarAnimacaoAoRolar";
import NumeroAnimado from "@/components/estrutura/NumeroAnimado.vue";

const propriedades = defineProps<{
  biblioteca: BibliotecaResumo;
  indice: number;
}>();
// Cada cartão gira um pouco depois do anterior.
const { elemento, visivel } = usarAnimacaoAoRolar(
  "girar",
  propriedades.indice * 120,
);
const indicadores = computed(() => {
  const unidade = propriedades.biblioteca;
  return [
    { nome: "Livros", valor: unidade.livros },
    { nome: "Títulos", valor: unidade.titulos },
    { nome: "Estantes", valor: unidade.estantes },
  ];
});
</script>

<template>
  <article
    ref="elemento"
    class="resumo-biblioteca cartao-interativo"
    :aria-labelledby="biblioteca.identificador"
  >
    <div class="quadro-biblioteca">
      <span class="sequencia-biblioteca" aria-hidden="true">
        <Landmark :size="24" /> Unidade
        {{ String(indice + 1).padStart(2, "0") }}
      </span>
      <h3 :id="biblioteca.identificador" class="titulo-cena">
        <span class="nome-biblioteca">{{ biblioteca.nome }}</span>
      </h3>
      <dl class="indicadores-unidade">
        <div v-for="item in indicadores" :key="item.nome">
          <dt>{{ item.nome }}</dt>
          <dd><NumeroAnimado :valor="item.valor" :ativo="visivel" /></dd>
        </div>
      </dl>
    </div>
  </article>
</template>
