<script setup lang="ts">
import { onMounted } from "vue";
import { MapPin } from "@lucide/vue";
import { usarUnidade } from "@/composables/usarUnidade";
const { bibliotecas, unidadeAtual, erro, escolherUnidade, carregarUnidades } =
  usarUnidade();
onMounted(carregarUnidades);
</script>
<template>
  <section class="seletor-unidade" aria-labelledby="titulo-unidade">
    <h2 id="titulo-unidade">
      <MapPin :size="18" aria-hidden="true" />Escolha a unidade
    </h2>
    <p v-if="erro" role="alert">
      {{ erro }}
      <button class="botao-padrao secundario" @click="carregarUnidades">
        Tentar novamente
      </button>
    </p>
    <div v-else class="opcoes-unidade">
      <button
        type="button"
        class="opcao-unidade"
        :aria-pressed="!unidadeAtual"
        @click="escolherUnidade('')"
      >
        Todas
      </button>
      <button
        v-for="biblioteca in bibliotecas"
        :key="biblioteca.id"
        type="button"
        class="opcao-unidade"
        :aria-pressed="unidadeAtual?.id === biblioteca.id"
        @click="escolherUnidade(biblioteca.identificador)"
      >
        {{ biblioteca.nome }}
      </button>
    </div>
  </section>
</template>
<style scoped>
.seletor-unidade {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 20px;
  margin-bottom: 28px;
}
.seletor-unidade h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  letter-spacing: -0.2px;
}
.seletor-unidade h2 svg {
  color: var(--verde);
}
.opcoes-unidade {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px;
  border: 1px solid var(--borda);
  border-radius: 16px;
  background: #eef3f6;
}
.opcao-unidade {
  min-height: 44px;
  padding: 8px 18px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--suave);
  font-size: 13px;
  font-weight: 600;
  transition:
    scale var(--resposta),
    color var(--resposta),
    background-color var(--resposta),
    box-shadow var(--fluidez);
}
.opcao-unidade:hover {
  color: var(--verde);
}
.opcao-unidade[aria-pressed="true"] {
  border-color: #22a76559;
  background: white;
  box-shadow: 0 4px 14px -4px #15673e40;
  color: var(--verde);
}
@media (max-width: 480px) {
  .opcoes-unidade {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
  }
  .opcao-unidade {
    padding-inline: 8px;
  }
}
</style>
