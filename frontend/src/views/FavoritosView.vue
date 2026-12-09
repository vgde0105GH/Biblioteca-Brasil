<script setup lang="ts">
import Sidebar from "../../components/Sidebar.vue";
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <h1>Favoritos</h1>
      <p>Aqui ficarão os seus livros favoritos.</p>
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
