<script setup lang="ts">
import Sidebar from "../../components/Sidebar.vue";
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <h1>Empréstimos</h1>
      <p>Gerencie seus empréstimos de livros.</p>
    </main>
  </div>
</template>

<style scoped>
.pagina {
  display: flex;
  min-height: 100vh;
}

.conteudo {
  flex: 1;
  padding: 40px;
}
</style>
