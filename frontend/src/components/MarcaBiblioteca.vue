<script setup lang="ts">
import { BookOpen } from "@lucide/vue";
</script>
<template>
  <RouterLink
    :to="{ name: 'inicio' }"
    class="marca-biblioteca"
    aria-label="Biblioteca Brasil, página inicial"
  >
    <BookOpen :size="36" :stroke-width="1.6" aria-hidden="true" />
    <span>Biblioteca <strong class="cores-brasil">Brasil</strong></span>
  </RouterLink>
</template>
