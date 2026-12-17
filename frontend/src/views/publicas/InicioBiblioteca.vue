<script setup lang="ts">
import { ArrowDown, ArrowRight } from "@lucide/vue";
import CabecalhoPublico from "@/components/estrutura/CabecalhoPublico.vue";
import ComoFunciona from "@/components/inicio/ComoFunciona.vue";
import ConviteCadastro from "@/components/inicio/ConviteCadastro.vue";
import RodapePublico from "@/components/estrutura/RodapePublico.vue";
import ListaUnidades from "@/components/inicio/ListaUnidades.vue";
import { usarCenarioInicio } from "@/composables/usarCenarioInicio";

const { pagina } = usarCenarioInicio();
// Cada palavra entra depois da anterior, na ordem indicada.
const titulo = [
  [
    { texto: "Sua", ordem: 0 },
    { texto: "próxima", ordem: 1 },
    { texto: "história", ordem: 2 },
  ],
  [
    { texto: "começa", ordem: 3 },
    { texto: "aqui.", ordem: 4 },
  ],
];
</script>

<template>
  <div id="topo" ref="pagina" class="pagina-conta pagina-inicio">
    <div class="progresso-rolagem" aria-hidden="true"></div>
    <a class="pular-cadastro" href="#inicio">Ir para o conteúdo</a>
    <main id="inicio" tabindex="-1">
      <div class="abertura-inicio">
        <div class="foto-inicio" aria-hidden="true"></div>
        <CabecalhoPublico />
        <section class="apresentacao-inicio" aria-labelledby="titulo-inicio">
          <h1 id="titulo-inicio">
            <span v-for="(linha, indice) in titulo" :key="indice">
              <template v-for="palavra in linha" :key="palavra.texto"
                ><span
                  class="palavra-titulo"
                  :style="{ '--ordem': palavra.ordem }"
                  >{{ palavra.texto }}</span
                >{{ " " }}</template
              >
            </span>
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
      <ComoFunciona />
      <ListaUnidades />
      <ConviteCadastro />
    </main>
    <RodapePublico />
  </div>
</template>

<style src="@/assets/estilos/conta/formulario-conta.css"></style>
<style src="@/assets/estilos/publicas/inicio-biblioteca.css"></style>
