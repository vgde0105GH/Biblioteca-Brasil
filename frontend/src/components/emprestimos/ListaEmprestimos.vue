<script setup lang="ts">
import { ref } from "vue";
import ConfirmacaoAcao from "@/components/estrutura/ConfirmacaoAcao.vue";
import CapaLivro from "@/components/livros/CapaLivro.vue";
import {
  nomesSituacoes,
  type Emprestimo,
  type SituacaoEmprestimo,
} from "@/interfaces/emprestimo.interface";
defineProps<{
  emprestimos: Emprestimo[];
  administracao?: boolean;
  enviando?: boolean;
}>();
const emitir = defineEmits<{
  cancelar: [id: number];
  atualizar: [id: number, situacao: SituacaoEmprestimo];
}>();
function formatarData(data: string) {
  return data.split("-").reverse().join("/");
}
const acaoPendente = ref<{
  id: number;
  situacao?: SituacaoEmprestimo;
  titulo: string;
} | null>(null);
function pedirConfirmacao(id: number, situacao?: SituacaoEmprestimo) {
  acaoPendente.value = {
    id,
    situacao,
    titulo:
      situacao === "retirado"
        ? "Confirmar retirada do livro?"
        : situacao === "devolvido"
          ? "Registrar a devolução?"
          : "Cancelar esta solicitação?",
  };
}
function confirmar() {
  const acao = acaoPendente.value;
  if (!acao) return;
  if (acao.situacao) emitir("atualizar", acao.id, acao.situacao);
  else emitir("cancelar", acao.id);
  acaoPendente.value = null;
}
</script>
<template>
  <div class="lista-emprestimos">
    <article
      v-for="(emprestimo, indice) in emprestimos"
      :key="emprestimo.id"
      :style="{ '--atraso': Math.min(indice, 6) * 65 + 'ms' }"
      class="item-emprestimo cartao-interativo"
    >
      <CapaLivro
        compacta
        :capa="emprestimo.livro.capa"
        :titulo="emprestimo.livro.titulo"
        :autor="emprestimo.livro.autor"
      />
      <div class="dados-emprestimo">
        <h2>{{ emprestimo.livro.titulo }}</h2>
        <p>{{ emprestimo.livro.autor }}</p>
        <p>
          {{ emprestimo.unidade || "Unidade a confirmar"
          }}<span v-if="emprestimo.codigoPatrimonio">
            · Patrimônio {{ emprestimo.codigoPatrimonio }}</span
          >
        </p>
        <p v-if="administracao">
          {{ emprestimo.nomeContato }} · {{ emprestimo.telefoneContato }}
        </p>
        <dl>
          <div>
            <dt>Retirada prevista</dt>
            <dd>
              <time :datetime="emprestimo.retirada">{{
                formatarData(emprestimo.retirada)
              }}</time>
            </dd>
          </div>
          <div>
            <dt>Devolução</dt>
            <dd>
              <time :datetime="emprestimo.devolucao">{{
                formatarData(emprestimo.devolucao)
              }}</time>
            </dd>
          </div>
        </dl>
        <span
          class="situacao-emprestimo"
          :data-situacao="emprestimo.situacao"
          >{{ nomesSituacoes[emprestimo.situacao] }}</span
        >
      </div>
      <div class="acoes-emprestimo">
        <template v-if="administracao"
          ><button
            v-if="emprestimo.situacao === 'solicitado'"
            class="botao-padrao"
            :disabled="enviando"
            @click="pedirConfirmacao(emprestimo.id, 'retirado')"
          >
            Confirmar retirada</button
          ><button
            v-if="emprestimo.situacao === 'retirado'"
            class="botao-padrao"
            :disabled="enviando"
            @click="pedirConfirmacao(emprestimo.id, 'devolvido')"
          >
            Registrar devolução</button
          ><button
            v-if="emprestimo.situacao === 'solicitado'"
            class="botao-padrao secundario"
            :disabled="enviando"
            @click="pedirConfirmacao(emprestimo.id, 'cancelado')"
          >
            Cancelar solicitação
          </button></template
        >
        <button
          v-else-if="emprestimo.situacao === 'solicitado'"
          class="botao-padrao secundario"
          :disabled="enviando"
          @click="pedirConfirmacao(emprestimo.id)"
        >
          Cancelar solicitação
        </button>
      </div>
    </article>
  </div>
  <ConfirmacaoAcao
    v-if="acaoPendente"
    :titulo="acaoPendente.titulo"
    descricao="A alteração será registrada na biblioteca. Confira as informações antes de continuar."
    @confirmar="confirmar"
    @fechar="acaoPendente = null"
  />
</template>
<style scoped src="@/assets/estilos/leitor/lista-emprestimos.css"></style>
