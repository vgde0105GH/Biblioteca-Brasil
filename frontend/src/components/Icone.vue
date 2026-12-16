<script setup lang="ts">
import { Icon } from "@iconify/vue";

interface IconifyProps {
  name: string;
  color?: string;
}

defineProps<IconifyProps>();
</script>

<template>
  <Icon :icon="name" :width="24" :height="24" :color="color ?? '#000'" />
</template>

<style scoped></style>
