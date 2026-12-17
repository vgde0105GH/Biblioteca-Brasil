<script setup lang="ts">
import { ref } from "vue";
import JanelaDialogo from "@/components/estrutura/JanelaDialogo.vue";
import { atualizarExemplar, ErroApi } from "@/services/api";
import type {
  Exemplar,
  ConservacaoExemplar,
} from "@/interfaces/inventario.interface";
const propriedades = defineProps<{ exemplar: Exemplar }>();
const emitir = defineEmits<{ salvo: []; fechar: [] }>();
const situacao = ref<"disponivel" | "manutencao">(
  propriedades.exemplar.situacao === "manutencao" ? "manutencao" : "disponivel",
);
const conservacao = ref<ConservacaoExemplar>(
  propriedades.exemplar.estadoConservacao,
);
const observacao = ref(propriedades.exemplar.observacao);
const erro = ref("");
const enviando = ref(false);
async function salvar() {
  if (enviando.value) return;
  enviando.value = true;
  erro.value = "";
  try {
    await atualizarExemplar(propriedades.exemplar.id, {
      situacao: situacao.value,
      estadoConservacao: conservacao.value,
      observacao: observacao.value,
    });
    emitir("salvo");
  } catch (falha) {
    erro.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível atualizar este exemplar.";
  } finally {
    enviando.value = false;
  }
}
</script>
<template>
  <JanelaDialogo titulo-id="titulo-manutencao" @fechar="$emit('fechar')"
    ><form class="formulario-inventario" @submit.prevent="salvar">
      <h2 id="titulo-manutencao">Conservação do exemplar</h2>
      <p>
        Patrimônio {{ exemplar.codigoPatrimonio }} ·
        {{ exemplar.acervoLivro.biblioteca.nome }}
      </p>
      <p v-if="erro" class="erro-inventario" role="alert">{{ erro }}</p>
      <div class="campo-conta">
        <label for="manutencao-conservacao">Estado físico</label
        ><select id="manutencao-conservacao" v-model="conservacao">
          <option value="novo">Novo</option>
          <option value="bom">Bom</option>
          <option value="regular">Regular</option>
          <option value="danificado">Danificado</option>
        </select>
      </div>
      <div class="campo-conta">
        <label for="manutencao-situacao">Situação</label
        ><select id="manutencao-situacao" v-model="situacao">
          <option value="disponivel">Disponível</option>
          <option value="manutencao">Em manutenção</option>
        </select>
      </div>
      <div class="campo-conta">
        <label for="manutencao-observacao">Observação</label
        ><textarea
          id="manutencao-observacao"
          v-model="observacao"
          rows="4"
          maxlength="2000"
        ></textarea>
      </div>
      <p>
        Exemplares com solicitações ou empréstimos ativos só podem entrar em
        manutenção após resolver a movimentação.
      </p>
      <button class="botao-padrao" :disabled="enviando">
        {{ enviando ? "Salvando…" : "Salvar conservação" }}
      </button>
    </form></JanelaDialogo
  >
</template>
