<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { usarAnimacaoAoRolar } from "@/composables/usarAnimacaoAoRolar";

const { elemento } = usarAnimacaoAoRolar("ampliar");
</script>

<template>
  <section
    class="convite-cadastro largura-institucional"
    aria-labelledby="titulo-convite"
  >
    <div ref="elemento" class="faixa-cadastro">
      <div>
        <h2 id="titulo-convite">Um novo capítulo começa com seu cadastro.</h2>
        <p>Crie sua conta e faça parte da Biblioteca Brasil.</p>
      </div>
      <RouterLink class="botao-institucional" :to="{ name: 'cadastro' }"
        >Criar minha conta <ArrowRight :size="20" aria-hidden="true"
      /></RouterLink>
    </div>
  </section>
</template>
