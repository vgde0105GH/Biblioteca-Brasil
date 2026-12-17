<script setup lang="ts">
import { ref } from "vue";
import { Search, X } from "@lucide/vue";
const pesquisa = defineModel<string>({ default: "" });
const campo = ref<HTMLInputElement | null>(null);
</script>
<template>
  <form class="barra-pesquisa" role="search" @submit.prevent="campo?.focus()">
    <label class="somente-leitor" for="pesquisa-acervo">Pesquisar livros</label>
    <div class="entrada-pesquisa">
      <Search :size="20" aria-hidden="true" /><input
        id="pesquisa-acervo"
        ref="campo"
        v-model="pesquisa"
        type="search"
        placeholder="Busque por título, autor ou gênero"
        autocomplete="off"
      /><button
        v-if="pesquisa"
        class="limpar-pesquisa"
        type="button"
        aria-label="Limpar pesquisa"
        @click="
          pesquisa = '';
          campo?.focus();
        "
      >
        <X :size="17" aria-hidden="true" />
      </button>
    </div>
    <button class="botao-padrao" type="submit">Pesquisar</button>
  </form>
</template>
<style scoped>
.barra-pesquisa {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}
.entrada-pesquisa {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 0 16px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-controle);
  box-shadow: var(--sombra-cartao);
  background: white;
  transition:
    border-color 180ms,
    box-shadow 180ms;
}
.entrada-pesquisa:focus-within {
  border-color: var(--verde);
  box-shadow: var(--sombra-foco);
}
.entrada-pesquisa:focus-within > svg {
  color: var(--verde);
  transform: scale(1.12);
}
.entrada-pesquisa > svg {
  transition:
    color var(--resposta),
    transform var(--fluidez);
  flex-shrink: 0;
  color: var(--suave);
}
input {
  width: 100%;
  min-width: 0;
  min-height: 52px;
  border: 0;
  background: transparent;
  color: var(--tinta);
  font-size: 16px;
  outline: none;
}
input::placeholder {
  color: var(--suave);
}
input::-webkit-search-cancel-button {
  display: none;
}
.limpar-pesquisa {
  display: grid;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
  margin-right: -12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--suave);
}
.limpar-pesquisa:hover {
  background: var(--superficie-suave);
}
@media (max-width: 480px) {
  .barra-pesquisa {
    flex-wrap: wrap;
  }
  .entrada-pesquisa {
    flex-basis: 100%;
  }
  .barra-pesquisa > button {
    width: 100%;
  }
}
</style>
