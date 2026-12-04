<script setup lang="ts">
import { MapPin, UserRound, BookOpen } from "@lucide/vue";
import { usarAnimacaoBiblioteca } from "@/composables/usarAnimacaoBiblioteca";

const { elemento, animar, visivel } = usarAnimacaoBiblioteca();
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
    <div
      ref="elemento"
      class="largura-institucional bloco-animado"
      :class="{ 'animacao-preparada': animar, 'biblioteca-visivel': visivel }"
    >
      <ol class="passos-biblioteca">
        <li v-for="passo in passos" :key="passo.titulo">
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
        </li>
      </ol>
    </div>
  </section>
</template>

<style src="@/assets/sobre-biblioteca.css"></style>
