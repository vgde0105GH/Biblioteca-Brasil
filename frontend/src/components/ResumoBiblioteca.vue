<script setup lang="ts">
import { Landmark } from "@lucide/vue";
import { computed } from "vue";
import type { BibliotecaResumo } from "@/interfaces/biblioteca-resumo.interface";
import { usarAnimacaoBiblioteca } from "@/composables/usarAnimacaoBiblioteca";

const propriedades = defineProps<{
  biblioteca: BibliotecaResumo;
  indice: number;
}>();
const { elemento, animar, visivel } = usarAnimacaoBiblioteca();
const formatador = new Intl.NumberFormat("pt-BR");
const acervo = computed(() => {
  const unidade = propriedades.biblioteca;
  return (
    "Em " +
    unidade.nome +
    ", o acervo reúne " +
    formatador.format(unidade.livros) +
    " livros e " +
    formatador.format(unidade.titulos) +
    " títulos diferentes, distribuídos em " +
    unidade.estantes +
    " estantes."
  );
});
</script>

<template>
  <article
    ref="elemento"
    class="resumo-biblioteca cartao-interativo"
    :class="{ 'animacao-preparada': animar, 'biblioteca-visivel': visivel }"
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
      <div class="historia-biblioteca">
        <p class="texto-acervo">{{ acervo }}</p>
        <p class="texto-equipe">
          A biblioteca conta com {{ biblioteca.funcionarios }} funcionários e
          {{ biblioteca.usuarios }} usuários ligados à unidade.
        </p>
      </div>
    </div>
  </article>
</template>
