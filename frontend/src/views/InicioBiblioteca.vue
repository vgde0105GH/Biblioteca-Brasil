<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import MarcaBiblioteca from "@/components/MarcaBiblioteca.vue";
</script>

<template>
  <div class="pagina-conta pagina-inicio">
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <header class="cabecalho-inicio"><MarcaBiblioteca /></header>
    <main id="inicio" class="apresentacao-inicio" aria-labelledby="titulo-inicio">
      <h1 id="titulo-inicio">
        <span>Sua próxima</span>
        <span><em>história</em> começa</span>
        <span>aqui.</span>
      </h1>
      <p>Entre na sua conta ou cadastre-se para fazer parte da Biblioteca Brasil.</p>
      <nav class="acoes-inicio" aria-label="Comece pela sua conta">
        <RouterLink class="acao-conta" :to="{ name: 'login' }">
          Entrar <ArrowRight class="icone-acao" :size="20" aria-hidden="true" />
        </RouterLink>
        <RouterLink class="acao-secundaria" :to="{ name: 'cadastro' }">Cadastrar</RouterLink>
      </nav>
    </main>
  </div>
</template>

<style src="@/assets/formulario-conta.css"></style>
<style src="@/assets/inicio-biblioteca.css"></style>
