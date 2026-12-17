<script setup lang="ts">
import LivroLuminoso from "@/components/LivroLuminoso.vue";
import MarcaBiblioteca from "./MarcaBiblioteca.vue";
</script>
<template>
  <aside class="apresentacao-biblioteca" aria-labelledby="titulo-biblioteca">
    <MarcaBiblioteca />
    <div class="convite-biblioteca">
      <LivroLuminoso class="arte-acesso" />
      <h2 id="titulo-biblioteca">
        Bem-vindo à<strong
          >Biblioteca <span class="cores-brasil">Brasil</span>!</strong
        >
      </h2>
      <p>Seu portal de leitura, pesquisa e conhecimento.</p>
    </div>
  </aside>
</template>
