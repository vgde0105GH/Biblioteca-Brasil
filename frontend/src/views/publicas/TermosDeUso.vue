<script setup lang="ts">
import { ArrowLeft } from "@lucide/vue";
import CabecalhoPublico from "@/components/estrutura/CabecalhoPublico.vue";
import RodapePublico from "@/components/estrutura/RodapePublico.vue";
import { atualizacaoTermos, secoesTermos } from "@/dados/termos-de-uso";
</script>

<template>
  <div id="topo" class="pagina-conta pagina-documento">
    <a class="pular-cadastro" href="#conteudo-termos">Ir para o conteúdo</a>
    <div class="largura-institucional cabecalho-documento">
      <CabecalhoPublico />
    </div>
    <main
      id="conteudo-termos"
      tabindex="-1"
      class="largura-institucional pagina-termos"
    >
      <RouterLink class="retornar-termos" :to="{ name: 'inicio' }"
        ><ArrowLeft :size="18" aria-hidden="true" />Voltar para o
        início</RouterLink
      >
      <header class="cabecalho-termos">
        <h1>Termos de uso</h1>
        <p>Orientações para usar a Biblioteca Brasil com responsabilidade.</p>
        <small>Última atualização: {{ atualizacaoTermos }}</small>
      </header>
      <div class="composicao-termos">
        <nav class="sumario-termos" aria-label="Sumário dos termos">
          <h2>Nesta página</h2>
          <a
            v-for="secao in secoesTermos"
            :key="secao.id"
            :href="'#' + secao.id"
            >{{ secao.titulo }}</a
          >
        </nav>
        <article
          class="texto-termos"
          aria-label="Regras de utilização do portal"
        >
          <section
            v-for="secao in secoesTermos"
            :key="secao.id"
            :aria-labelledby="secao.id"
          >
            <h2 :id="secao.id">{{ secao.titulo }}</h2>
            <p v-for="paragrafo in secao.paragrafos" :key="paragrafo">
              {{ paragrafo }}
            </p>
            <a
              v-if="secao.id === 'dados-pessoais'"
              class="fonte-termos"
              href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
              target="_blank"
              rel="noopener noreferrer"
              >Consultar a Lei Geral de Proteção de Dados</a
            >
          </section>
        </article>
      </div>
    </main>
    <RodapePublico />
  </div>
</template>

<style src="@/assets/estilos/conta/formulario-conta.css"></style>
<style src="@/assets/estilos/publicas/termos-de-uso.css"></style>
