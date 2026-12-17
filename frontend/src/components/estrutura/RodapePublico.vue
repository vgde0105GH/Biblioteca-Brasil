<script setup lang="ts">
import { ArrowUp } from "@lucide/vue";
import IconeInstagram from "@/components/estrutura/IconeInstagram.vue";
import RevelarAoRolar from "@/components/inicio/RevelarAoRolar.vue";
import MarcaBiblioteca from "@/components/estrutura/MarcaBiblioteca.vue";
import { redesSociais } from "@/dados/redes-sociais";

const ano = new Date().getFullYear();
</script>

<template>
  <footer class="rodape-publico">
    <div class="largura-institucional">
      <RevelarAoRolar class="colunas-rodape">
        <div class="apresentacao-rodape">
          <MarcaBiblioteca />
          <p>Leitura, pesquisa e conhecimento para mais pessoas.</p>
          <a
            v-if="redesSociais.instagram"
            class="instagram-biblioteca"
            :href="redesSociais.instagram"
            target="_blank"
            rel="noopener noreferrer"
            ><IconeInstagram />Instagram</a
          >
          <span v-else class="instagram-biblioteca"
            ><IconeInstagram />Instagram <small>Em breve</small></span
          >
        </div>
        <nav aria-label="Explore a biblioteca">
          <h2>Explore</h2>
          <RouterLink :to="{ name: 'inicio', hash: '#sobre' }"
            >Sobre o site</RouterLink
          ><RouterLink :to="{ name: 'inicio', hash: '#bibliotecas' }"
            >Nossas unidades</RouterLink
          >
        </nav>
        <nav aria-label="Sua conta">
          <h2>Sua conta</h2>
          <RouterLink :to="{ name: 'login' }">Entrar</RouterLink
          ><RouterLink :to="{ name: 'cadastro' }">Cadastrar</RouterLink>
        </nav>
        <nav aria-label="Informações de uso">
          <h2>Informações</h2>
          <RouterLink :to="{ name: 'termos-de-uso' }">Termos de uso</RouterLink
          ><RouterLink :to="{ name: 'termos-de-uso', hash: '#dados-pessoais' }"
            >Privacidade</RouterLink
          >
        </nav>
      </RevelarAoRolar>
      <div class="base-rodape">
        <small>© {{ ano }} Biblioteca Brasil</small
        ><RouterLink :to="{ name: 'inicio', hash: '#topo' }"
          >Voltar ao topo <ArrowUp :size="18" aria-hidden="true"
        /></RouterLink>
      </div>
    </div>
  </footer>
</template>

<style src="@/assets/estilos/gerais/rodape-publico.css"></style>
