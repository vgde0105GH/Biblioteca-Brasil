<script setup lang="ts">
import { ArrowDown, ArrowRight } from "@lucide/vue";
import MarcaBiblioteca from "@/components/MarcaBiblioteca.vue";
import InformacoesBibliotecas from "@/components/InformacoesBibliotecas.vue";
import { usarCenarioInicio } from "@/composables/usarCenarioInicio";

const { pagina, explorandoBibliotecas } = usarCenarioInicio();
</script>

<template>
  <div
    id="topo"
    ref="pagina"
    class="pagina-conta pagina-inicio"
    :class="{ 'explorando-bibliotecas': explorandoBibliotecas }"
  >
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <main id="inicio">
      <div class="abertura-inicio">
        <header class="cabecalho-inicio"><MarcaBiblioteca /></header>
        <section class="apresentacao-inicio" aria-labelledby="titulo-inicio">
          <h1 id="titulo-inicio">
            <span>Sua próxima</span>
            <span><em>história</em> começa</span>
            <span>aqui.</span>
          </h1>
          <p>
            Entre na sua conta ou cadastre-se para fazer parte da Biblioteca
            Brasil.
          </p>
          <nav class="acoes-inicio" aria-label="Comece pela sua conta">
            <RouterLink class="acao-conta" :to="{ name: 'login' }">
              Entrar
              <ArrowRight class="icone-acao" :size="20" aria-hidden="true" />
            </RouterLink>
            <RouterLink class="acao-secundaria" :to="{ name: 'cadastro' }"
              >Cadastrar</RouterLink
            >
          </nav>
          <a class="convite-bibliotecas" href="#bibliotecas">
            Conheça as bibliotecas <ArrowDown :size="18" aria-hidden="true" />
          </a>
        </section>
      </div>
      <InformacoesBibliotecas />
    </main>
  </div>
</template>

<style src="@/assets/formulario-conta.css"></style>
<style src="@/assets/inicio-biblioteca.css"></style>
