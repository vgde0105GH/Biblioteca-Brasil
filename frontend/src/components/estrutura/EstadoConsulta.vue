<script setup lang="ts">
defineProps<{ carregando?: boolean; erro?: string }>();
defineEmits<{ tentar: [] }>();
</script>
<template>
  <p v-if="carregando" class="estado-consulta carregando" role="status">
    Carregando…
  </p>
  <div v-else-if="erro" class="estado-consulta mensagem-erro" role="alert">
    <p>{{ erro }}</p>
    <button class="botao-padrao secundario" @click="$emit('tentar')">
      Tentar novamente
    </button>
  </div>
</template>
<style scoped>
.estado-consulta {
  padding: 20px;
  margin-bottom: 20px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
  box-shadow: var(--sombra-cartao);
  background: white;
}
.carregando {
  display: flex;
  align-items: center;
  gap: 12px;
}
.carregando::before {
  content: "";
  width: 18px;
  height: 18px;
  border: 2px solid #10b98133;
  border-top-color: var(--verde);
  border-radius: 50%;
}
@media (prefers-reduced-motion: no-preference) {
  .carregando::before {
    animation: girar 700ms linear infinite;
  }
}
@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}
.estado-consulta button {
  margin-top: 16px;
}
.mensagem-erro {
  color: var(--erro);
}
</style>
