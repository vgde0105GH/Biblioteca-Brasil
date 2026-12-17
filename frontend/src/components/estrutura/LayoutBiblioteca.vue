<script setup lang="ts">
import MenuLateral from "./MenuLateral.vue";
import CabecalhoPagina from "./CabecalhoPagina.vue";
defineProps<{ titulo: string; descricao?: string }>();
</script>

<template>
  <div class="area-biblioteca">
    <a class="pular-area" href="#conteudo-biblioteca">Ir para o conteúdo</a>
    <MenuLateral />
    <div class="coluna-biblioteca">
      <main id="conteudo-biblioteca" class="conteudo-biblioteca" tabindex="-1">
        <CabecalhoPagina :titulo="titulo" :descricao="descricao" />
        <div class="corpo-biblioteca"><slot /></div>
      </main>
      <footer class="rodape-area">
        <span>Biblioteca Brasil</span>
        <RouterLink to="/termos-de-uso">Termos de uso e privacidade</RouterLink>
      </footer>
    </div>
  </div>
</template>

<style src="@/assets/estilos/gerais/layout-biblioteca.css"></style>
<style src="@/assets/estilos/leitor/acervo-biblioteca.css"></style>
