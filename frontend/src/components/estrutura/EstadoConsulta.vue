<script setup lang="ts">
defineProps<{ carregando?: boolean; erro?: string }>();
defineEmits<{ tentar: [] }>();
</script>
<template>
  <p v-if="carregando" class="estado-consulta" role="status">Carregando…</p>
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
  border-radius: var(--raio-controle);
  background: white;
}
.estado-consulta button {
  margin-top: 16px;
}
.mensagem-erro {
  color: var(--erro);
}
</style>
