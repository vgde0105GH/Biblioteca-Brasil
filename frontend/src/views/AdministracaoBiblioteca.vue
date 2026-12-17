<script setup lang="ts">
import { ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import PaginacaoResultados from "@/components/estrutura/PaginacaoResultados.vue";
import ListaEmprestimos from "@/components/livros/ListaEmprestimos.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import {
  listarTodosEmprestimos,
  consultarResumoAdministracao,
  atualizarSituacaoEmprestimo,
  ErroApi,
} from "@/services/api";
import {
  paginaVazia,
  type ResumoAdministracao,
} from "@/interfaces/inventario.interface";
import type {
  Emprestimo,
  SituacaoEmprestimo,
} from "@/interfaces/emprestimo.interface";
const pagina = ref(1);
const mensagem = ref("");
const falha = ref(false);
const enviando = ref(false);
const { dados, carregando, erro, carregar } = usarConsultaApi(
  () => listarTodosEmprestimos(pagina.value),
  paginaVazia<Emprestimo>(),
);
const {
  dados: resumo,
  erro: erroResumo,
  carregar: carregarResumo,
} = usarConsultaApi<ResumoAdministracao | null>(
  consultarResumoAdministracao,
  null,
);
async function atualizar(id: number, situacao: SituacaoEmprestimo) {
  if (enviando.value) return;
  enviando.value = true;
  mensagem.value = "";
  falha.value = false;
  try {
    await atualizarSituacaoEmprestimo(id, situacao);
    await Promise.all([carregar(), carregarResumo()]);
    mensagem.value = "Empréstimo atualizado.";
  } catch (erro) {
    falha.value = true;
    mensagem.value =
      erro instanceof ErroApi
        ? erro.message
        : "Não foi possível atualizar o empréstimo.";
  } finally {
    enviando.value = false;
  }
}
function mudarPagina(valor: number) {
  pagina.value = valor;
  void carregar();
}
function recarregar() {
  void carregar();
  void carregarResumo();
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Administração da biblioteca"
    descricao="Acompanhe o acervo das unidades e as movimentações dos leitores."
  >
    <div class="acoes-administracao">
      <RouterLink to="/administracao/livros/novo" class="botao-padrao"
        >Cadastrar livro</RouterLink
      ><RouterLink
        to="/administracao/inventario"
        class="botao-padrao secundario"
        >Inventário e exemplares</RouterLink
      ><RouterLink to="/administracao/leitores" class="botao-padrao secundario"
        >Contas e leitores</RouterLink
      >
    </div>
    <EstadoConsulta :erro="erroResumo" @tentar="recarregar" />
    <dl v-if="resumo" class="resumo-administracao">
      <div>
        <dt>Bibliotecas</dt>
        <dd>{{ resumo.bibliotecas }}</dd>
      </div>
      <div>
        <dt>Títulos cadastrados</dt>
        <dd>{{ resumo.livros }}</dd>
      </div>
      <div>
        <dt>Exemplares físicos</dt>
        <dd>{{ resumo.exemplares }}</dd>
      </div>
      <div>
        <dt>Contas cadastradas</dt>
        <dd>{{ resumo.usuarios }}</dd>
      </div>
      <div>
        <dt>Aguardando retirada</dt>
        <dd>{{ resumo.solicitacoes }}</dd>
      </div>
      <div>
        <dt>Em leitura</dt>
        <dd>{{ resumo.retirados }}</dd>
      </div>
      <div>
        <dt>Em atraso</dt>
        <dd>{{ resumo.atrasados }}</dd>
      </div>
      <div>
        <dt>Em manutenção</dt>
        <dd>{{ resumo.manutencao }}</dd>
      </div>
    </dl>
    <h2>Solicitações e empréstimos</h2>
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <p
      v-if="mensagem"
      class="mensagem-perfil"
      :role="falha ? 'alert' : 'status'"
    >
      {{ mensagem }}
    </p>
    <template v-if="!carregando && !erro"
      ><ListaEmprestimos
        v-if="dados.itens.length"
        administracao
        :emprestimos="dados.itens"
        :enviando="enviando"
        @atualizar="atualizar" />
      <p v-else class="mensagem-perfil" role="status">
        Nenhuma solicitação foi registrada ainda.
      </p>
      <PaginacaoResultados
        :pagina="dados.pagina"
        :paginas="dados.paginas"
        :total="dados.total"
        @mudar="mudarPagina"
    /></template>
  </LayoutBiblioteca>
</template>
<style src="@/assets/administracao-biblioteca.css"></style>
