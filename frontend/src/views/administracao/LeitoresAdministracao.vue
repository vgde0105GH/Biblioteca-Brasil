<script setup lang="ts">
import { ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import PaginacaoResultados from "@/components/estrutura/PaginacaoResultados.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import ConfirmacaoAcao from "@/components/estrutura/ConfirmacaoAcao.vue";
import {
  listarLeitoresAdministracao,
  alterarAcessoAdministrativo,
  ErroApi,
} from "@/services/api";
import {
  paginaVazia,
  type LeitorAdministracao,
} from "@/interfaces/inventario.interface";
const pagina = ref(1),
  pesquisa = ref("");
const { dados, carregando, erro, carregar } = usarConsultaApi(
  () => listarLeitoresAdministracao(pagina.value, pesquisa.value),
  paginaVazia<LeitorAdministracao>(),
);
const selecionado = ref<LeitorAdministracao | null>(null);
const salvando = ref(false);
const aviso = ref("");
const falha = ref("");
async function confirmar() {
  const leitor = selecionado.value;
  if (!leitor || salvando.value) return;
  selecionado.value = null;
  salvando.value = true;
  aviso.value = "";
  falha.value = "";
  const conceder = leitor.nivelAcesso === "user";
  try {
    await alterarAcessoAdministrativo(leitor.id, conceder);
    aviso.value = `Acesso administrativo ${conceder ? "concedido" : "removido"} para ${leitor.email}. A pessoa precisa entrar novamente.`;
    await carregar();
  } catch (erro) {
    falha.value =
      erro instanceof ErroApi
        ? erro.message
        : "Não foi possível atualizar a permissão.";
  } finally {
    salvando.value = false;
  }
}
function pesquisar() {
  aviso.value = falha.value = "";
  pagina.value = 1;
  void carregar();
}
function mudarPagina(valor: number) {
  pagina.value = valor;
  void carregar();
}
// Importado por último para valer depois do layout, como antes.
import EstilosAdministracao from "@/components/estilos/EstilosAdministracao.vue";
</script>
<template>
  <EstilosAdministracao />
  <LayoutBiblioteca
    titulo="Contas e leitores"
    descricao="Pesquise o e-mail de uma conta cadastrada para conceder ou remover o acesso administrativo."
  >
    <RouterLink class="botao-padrao secundario" to="/administracao"
      >Voltar à administração</RouterLink
    >
    <form class="filtros-administracao" @submit.prevent="pesquisar">
      <div class="campo-conta">
        <label for="pesquisa-leitores">Nome ou e-mail</label
        ><input
          id="pesquisa-leitores"
          v-model="pesquisa"
          type="search"
          maxlength="254"
        />
      </div>
      <button class="botao-padrao">Pesquisar leitores</button>
    </form>
    <p v-if="aviso || salvando" role="status" class="mensagem-inventario">
      {{ salvando ? "Atualizando acesso…" : aviso }}
    </p>
    <p v-if="falha" role="alert" class="aviso-conta">{{ falha }}</p>
    <ConfirmacaoAcao
      v-if="selecionado"
      :titulo="
        selecionado.nivelAcesso === 'admin'
          ? 'Remover acesso administrativo?'
          : 'Tornar administrador?'
      "
      :descricao="
        selecionado.nivelAcesso === 'admin'
          ? `${selecionado.email} perderá o acesso ao painel. A conta e o histórico serão mantidos.`
          : `${selecionado.email} poderá gerenciar o acervo, os empréstimos e o acesso de outros administradores.`
      "
      @fechar="selecionado = null"
      @confirmar="confirmar"
    />
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <template v-if="!carregando && !erro"
      ><div class="lista-inventario">
        <article
          v-for="(leitor, indice) in dados.itens"
          :key="leitor.id"
          :style="{ '--atraso': Math.min(indice, 6) * 65 + 'ms' }"
          class="item-inventario cartao-interativo"
        >
          <div>
            <h2>{{ leitor.nome }}</h2>
            <p>{{ leitor.email }}</p>
          </div>
          <span class="quantidade-acervo">{{
            leitor.nivelAcesso === "admin" ? "Administração" : "Usuário"
          }}</span>
          <button
            v-if="leitor.podeAlterarAcesso"
            class="botao-padrao secundario"
            :disabled="salvando"
            @click="selecionado = leitor"
          >
            {{
              leitor.nivelAcesso === "admin"
                ? "Remover acesso admin"
                : "Tornar administrador"
            }}
          </button>
        </article>
      </div>
      <p v-if="!dados.itens.length" class="mensagem-inventario">
        Nenhuma conta encontrada.
      </p>
      <PaginacaoResultados
        :pagina="dados.pagina"
        :paginas="dados.paginas"
        :total="dados.total"
        @mudar="mudarPagina"
    /></template>
  </LayoutBiblioteca>
</template>
