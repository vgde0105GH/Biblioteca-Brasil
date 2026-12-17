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
<style scoped>
.lista-emprestimos {
  display: grid;
  gap: 20px;
}
.item-emprestimo {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr) auto;
  gap: 24px;
  align-items: center;
  padding: 24px;
  background: var(--superficie);
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
}
.dados-emprestimo {
  min-width: 0;
  overflow-wrap: anywhere;
}
.dados-emprestimo h2 {
  font-size: 18px;
}
.dados-emprestimo p {
  margin: 8px 0;
  font-size: 14px;
}
.dados-emprestimo dl {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-m) var(--espaco-gg);
  margin: var(--espaco-m) 0;
  font-variant-numeric: tabular-nums;
  width: fit-content;
  padding: 12px 16px;
  border-radius: var(--raio-controle);
  background: var(--superficie-suave);
}
.dados-emprestimo dt {
  font-size: 12px;
  color: var(--suave);
}
.dados-emprestimo dd {
  margin: var(--espaco-xs) 0 0;
  font-weight: 600;
  font-size: 14px;
}
.acoes-emprestimo {
  display: grid;
  gap: 10px;
}
@media (max-width: 1100px) {
  .item-emprestimo {
    grid-template-columns: 72px minmax(0, 1fr);
  }
  .acoes-emprestimo {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
  }
}
@media (max-width: 480px) {
  .item-emprestimo {
    gap: 16px;
    padding: 18px;
  }
  .acoes-emprestimo button {
    width: 100%;
  }
}

.item-emprestimo > .capa-livro.capa-compacta {
  width: 100%;
  max-width: 100%;
  height: auto;
  flex-basis: auto;
}
.situacao-emprestimo {
  display: inline-flex;
  gap: 7px;
  align-items: center;
  border-radius: 99px;
  padding: 5px 12px;
  font-weight: 600;
  font-size: 12px;
  background: #f1f5f9;
  color: #475569;
}
.situacao-emprestimo::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}
.situacao-emprestimo[data-situacao="solicitado"] {
  background: #fff7df;
  color: #884600;
}
.situacao-emprestimo[data-situacao="retirado"] {
  background: #eff6ff;
  color: #1d4ed8;
}
.situacao-emprestimo[data-situacao="devolvido"] {
  background: var(--verde-suave);
  color: var(--verde);
}
@media (max-width: 480px) {
  .item-emprestimo {
    display: block;
  }
  .item-emprestimo > .capa-livro.capa-compacta {
    float: left;
    width: clamp(64px, 19vw, 84px);
    margin: 0 16px 14px 0;
  }
  .dados-emprestimo dl {
    clear: both;
    width: 100%;
    justify-content: space-between;
    gap: 10px;
    padding: 12px;
  }
  .acoes-emprestimo:not(:empty) {
    margin-top: 16px;
  }
}
</style>
