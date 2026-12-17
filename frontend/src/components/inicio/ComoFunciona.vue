<script setup lang="ts">
import { MapPin, UserRound, BookOpen } from "@lucide/vue";
import RevelarAoRolar from "@/components/inicio/RevelarAoRolar.vue";

const passos = [
  {
    icone: MapPin,
    titulo: "Conheça as unidades",
    descricao: "Descubra os espaços e os acervos das nossas três cidades.",
  },
  {
    icone: UserRound,
    titulo: "Crie sua conta",
    descricao: "Preencha seus dados e mantenha suas informações atualizadas.",
  },
  {
    icone: BookOpen,
    titulo: "Retire seus livros",
    descricao: "Consulte a unidade e retire até cinco livros por pessoa.",
  },
];
</script>

<template>
  <section id="sobre" class="sobre-biblioteca" aria-label="Como funciona">
    <div class="largura-institucional">
      <ol class="passos-biblioteca">
        <RevelarAoRolar
          v-for="(passo, indice) in passos"
          :key="passo.titulo"
          tag="li"
          :efeito="(['esquerda', 'subir', 'direita'] as const)[indice]"
          :atraso="indice * 130"
        >
          <component
            :is="passo.icone"
            :size="32"
            :stroke-width="1.6"
            aria-hidden="true"
          />
          <div>
            <h3>{{ passo.titulo }}</h3>
            <p>{{ passo.descricao }}</p>
          </div>
        </RevelarAoRolar>
      </ol>
    </div>
  </section>
</template>

<style src="@/assets/estilos/publicas/como-funciona.css"></style>
