<script setup lang="ts">
import { onMounted, ref } from "vue";
import {
  DIAS_MAXIMOS_LEITURA,
  LIMITE_LIVROS_ATIVOS,
} from "@/dados/regras-emprestimo";
import { usarUnidade } from "@/composables/usarUnidade";
import { consultarPerfil, solicitarEmprestimo, ErroApi } from "@/services/api";
const propriedades = defineProps<{
  livro: import("@/interfaces/livro.interface").Livro;
}>();
const { unidadeAtual } = usarUnidade();
const bibliotecaId = ref(sugerirUnidade());
// Sugere a unidade escolhida no acervo, se o livro existir nela.
function sugerirUnidade() {
  const unidades = propriedades.livro.unidades ?? [];
  const sugerida =
    unidades.find((item) => item.bibliotecaId === unidadeAtual.value?.id) ??
    (unidades.length === 1 ? unidades[0] : undefined);
  return sugerida ? String(sugerida.bibliotecaId) : "";
}
const emitir = defineEmits<{ enviado: [] }>();
const nomeContato = ref("");
const telefoneContato = ref("");
const hoje = new Date().toLocaleDateString("en-CA", {
  timeZone: "America/Sao_Paulo",
});
const retirada = ref(hoje);
const dias = ref(DIAS_MAXIMOS_LEITURA);
const regrasAceitas = ref(false);
const erro = ref("");
const enviando = ref(false);
onMounted(async () => {
  try {
    const perfil = await consultarPerfil();
    nomeContato.value = perfil.nome;
    telefoneContato.value = perfil.telefone;
  } catch {
    erro.value = "Informe seu nome e telefone para continuar.";
  }
});
async function solicitar(livroId: number) {
  if (enviando.value) return;
  enviando.value = true;
  erro.value = "";
  try {
    await solicitarEmprestimo({
      livroId,
      bibliotecaId: Number(bibliotecaId.value),
      nomeContato: nomeContato.value,
      telefoneContato: telefoneContato.value,
      retirada: retirada.value,
      dias: Number(dias.value),
      regrasAceitas: regrasAceitas.value,
    });
    emitir("enviado");
  } catch (falha) {
    erro.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível enviar sua solicitação.";
  } finally {
    enviando.value = false;
  }
}
</script>
<template>
  <form class="formulario-solicitacao" @submit.prevent="solicitar(livro.id)">
    <h3>Solicitar empréstimo</h3>
    <div class="campo-conta">
      <label for="biblioteca-retirada">Biblioteca para retirada</label
      ><select id="biblioteca-retirada" v-model="bibliotecaId" required>
        <option value="" disabled>Selecione a unidade</option>
        <option
          v-for="unidade in livro.unidades ?? []"
          :key="unidade.bibliotecaId"
          :value="unidade.bibliotecaId"
        >
          {{ unidade.nome }} · {{ unidade.quantidade }} no acervo
        </option>
      </select>
    </div>
    <p v-if="!livro.unidades?.length">
      Ainda não há exemplares aptos registrados para este título. Consulte a
      equipe da biblioteca.
    </p>
    <p>
      Até {{ LIMITE_LIVROS_ATIVOS }} livros ativos por conta e até
      {{ DIAS_MAXIMOS_LEITURA }} dias de leitura. A biblioteca confirma a
      retirada presencial. Atrasos bloqueiam novas solicitações.
    </p>
    <p v-if="erro" class="erro-solicitacao" role="alert">{{ erro }}</p>
    <div class="campo-conta">
      <label for="contato-nome">Nome completo</label
      ><input
        id="contato-nome"
        v-model="nomeContato"
        required
        maxlength="150"
        autocomplete="name"
      />
    </div>
    <div class="campo-conta">
      <label for="contato-telefone">Telefone com DDD</label
      ><input
        id="contato-telefone"
        v-model="telefoneContato"
        required
        maxlength="20"
        autocomplete="tel"
        inputmode="tel"
      />
    </div>
    <div class="campo-conta">
      <label for="retirada-prevista">Data prevista para retirada</label
      ><input
        id="retirada-prevista"
        v-model="retirada"
        type="date"
        :min="hoje"
        required
      />
    </div>
    <div class="campo-conta">
      <label for="dias-leitura">Dias para leitura</label
      ><input
        id="dias-leitura"
        v-model="dias"
        type="number"
        min="1"
        :max="DIAS_MAXIMOS_LEITURA"
        required
      />
    </div>
    <label class="aceite-regras"
      ><input v-model="regrasAceitas" type="checkbox" required /><span
        >Li as regras e me comprometo a devolver o livro no prazo.</span
      ></label
    >
    <button
      class="botao-padrao"
      :disabled="enviando || !livro.unidades?.length"
    >
      {{ enviando ? "Verificando disponibilidade…" : "Confirmar solicitação" }}
    </button>
  </form>
</template>
<style scoped>
.formulario-solicitacao {
  display: grid;
  gap: var(--espaco-m);
  animation: revelar-pagina var(--fluidez);
}
.formulario-solicitacao h3 {
  margin-top: 0;
}
.formulario-solicitacao p {
  font-size: 14px;
  line-height: 1.7;
}
.aceite-regras {
  cursor: pointer;
  padding: var(--espaco-m);
  border-radius: var(--raio-controle);
  background: var(--superficie-suave);
  transition: background var(--fluidez);
  display: flex;
  gap: 12px;
  align-items: center;
  min-height: 44px;
  font-size: 14px;
}
.aceite-regras:has(input:checked) {
  background: var(--verde-suave);
}
.aceite-regras input {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  accent-color: var(--verde);
}
.erro-solicitacao {
  color: var(--erro);
}
</style>
