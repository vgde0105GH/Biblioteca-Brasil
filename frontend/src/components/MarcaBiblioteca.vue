<script setup lang="ts">
import bandeiraBrasil from "@/assets/bandeira-brasil.svg";
import { BookOpen } from "@lucide/vue";
</script>
<template>
  <RouterLink
    :to="{ name: 'inicio' }"
    class="marca-biblioteca"
    aria-label="Biblioteca Brasil, página inicial"
  >
    <BookOpen :size="36" :stroke-width="1.6" aria-hidden="true" />
    <span>Biblioteca <strong>Brasil</strong></span>
    <img
      class="marca-bandeira"
      :src="bandeiraBrasil"
      alt="Bandeira do Brasil"
      width="24"
      height="17"
    />
  </RouterLink>
</template>
