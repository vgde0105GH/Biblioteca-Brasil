<script setup lang="ts">
import LivroLuminoso from "@/components/LivroLuminoso.vue";
import { ArrowDown, ArrowRight } from "@lucide/vue";
import CabecalhoBiblioteca from "@/components/CabecalhoBiblioteca.vue";
import SobreBiblioteca from "@/components/inicio/SobreBiblioteca.vue";
import ConviteCadastro from "@/components/inicio/ConviteCadastro.vue";
import RodapeBiblioteca from "@/components/RodapeBiblioteca.vue";
import InformacoesBibliotecas from "@/components/InformacoesBibliotecas.vue";
import { usarCenarioInicio } from "@/composables/usarCenarioInicio";

const { pagina } = usarCenarioInicio();
</script>

<template>
  <div id="topo" ref="pagina" class="pagina-conta pagina-inicio">
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <main id="inicio" tabindex="-1">
      <div class="abertura-inicio">
        <CabecalhoBiblioteca />
        <LivroLuminoso class="arte-inicio" />
        <section class="apresentacao-inicio" aria-labelledby="titulo-inicio">
          <h1 id="titulo-inicio">
            <span>Sua próxima <em>história</em></span>
            <span>começa aqui.</span>
          </h1>
          <p>
            Entre na sua conta ou
            <span class="trecho-sem-quebra">cadastre-se</span> para fazer parte
            da Biblioteca Brasil.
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
      <SobreBiblioteca />
      <InformacoesBibliotecas />
      <ConviteCadastro />
    </main>
    <RodapeBiblioteca />
  </div>
</template>

<style src="@/assets/formulario-conta.css"></style>
<style src="@/assets/inicio-biblioteca.css"></style>
