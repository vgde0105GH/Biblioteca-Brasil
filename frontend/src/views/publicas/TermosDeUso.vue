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

<style>
.pagina-termos {
  padding-block: 48px 88px;
}
.retornar-termos {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  color: var(--menta);
  font-size: 14px;
}
.cabecalho-termos {
  max-width: 800px;
  margin: 28px 0 48px;
}
.cabecalho-termos h1 {
  margin: 0;
  font-size: clamp(38px, 4vw, 54px);
  line-height: 1.15;
  letter-spacing: -1.8px;
  font-weight: 600;
}
.cabecalho-termos p {
  margin: 18px 0 12px;
  color: #d5e3dc;
  font-size: 18px;
  line-height: 1.7;
}
.cabecalho-termos small {
  color: #d5e3dc;
  font-size: 13px;
}
.composicao-termos {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: start;
}
.sumario-termos {
  padding: 24px;
  border: 1px solid var(--vidro);
  background: var(--vidro);
  backdrop-filter: blur(12px);
  border-radius: var(--raio-cartao);
}
.sumario-termos h2 {
  margin: 0 0 18px;
  font-size: 15px;
}
.sumario-termos a {
  display: flex;
  align-items: center;
  min-height: 44px;
  padding-block: 8px;
  color: #d5e3dc;
  font-size: 14px;
  line-height: 1.6;
}
.sumario-termos a:hover,
.fonte-termos:hover {
  color: var(--menta);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.texto-termos {
  max-width: 840px;
  min-width: 0;
  background: var(--superficie);
  padding: clamp(20px, 4vw, 52px);
  border-radius: var(--raio-cartao);
  box-shadow: var(--sombra-elevada);
  color: var(--tinta);
  overflow-wrap: anywhere;
  animation: revelar-pagina var(--fluidez);
}
.texto-termos section + section {
  margin-top: var(--espaco-gg);
  padding-top: var(--espaco-gg);
  border-top: var(--linha-cartao);
}
.texto-termos h2 {
  margin: 0 0 16px;
  font-size: 23px;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -0.5px;
}
.texto-termos p {
  margin: 0 0 16px;
  color: var(--suave);
  font-size: 16px;
  line-height: 1.9;
}
.pagina-documento .texto-termos a {
  color: var(--verde);
}
.fonte-termos {
  display: inline-block;
  margin-top: 4px;
  color: var(--menta);
  font-size: 14px;
  text-decoration: underline !important;
  text-underline-offset: 4px;
}
@media (max-width: 800px) {
  .composicao-termos {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .sumario-termos {
    max-width: 560px;
  }
}
@media (max-width: 480px) {
  .pagina-termos {
    padding-block: 32px 56px;
  }
  .cabecalho-termos {
    margin-block: 24px 36px;
  }
  .cabecalho-termos p {
    font-size: 16px;
  }
  .texto-termos h2 {
    font-size: 21px;
  }
}

.pagina-documento {
  display: block;
  padding: 0;
  color: #fff;
  background: var(--fundo-escuro) fixed;
}
.cabecalho-documento {
  padding-top: 36px;
}
.pagina-documento .cabecalho-biblioteca .marca-biblioteca > span {
  font-size: 24px;
}
.pagina-documento .cabecalho-biblioteca .marca-biblioteca strong {
  font-size: inherit;
}
</style>
