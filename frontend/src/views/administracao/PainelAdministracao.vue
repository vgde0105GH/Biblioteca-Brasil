<script setup lang="ts">
import {
  Landmark,
  BookOpen,
  Library,
  Users,
  CalendarClock,
  BookMarked,
  ClockAlert,
  Wrench,
  Plus,
  Boxes,
} from "@lucide/vue";
import { ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import NumeroAnimado from "@/components/estrutura/NumeroAnimado.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import PaginacaoResultados from "@/components/estrutura/PaginacaoResultados.vue";
import ListaEmprestimos from "@/components/emprestimos/ListaEmprestimos.vue";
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
const metricas = [
  { campo: "bibliotecas", nome: "Bibliotecas", icone: Landmark },
  { campo: "livros", nome: "Títulos cadastrados", icone: BookOpen },
  { campo: "exemplares", nome: "Exemplares físicos", icone: Library },
  { campo: "usuarios", nome: "Contas cadastradas", icone: Users },
  { campo: "solicitacoes", nome: "Aguardando retirada", icone: CalendarClock },
  { campo: "retirados", nome: "Em leitura", icone: BookMarked },
  { campo: "atrasados", nome: "Em atraso", icone: ClockAlert },
  { campo: "manutencao", nome: "Em manutenção", icone: Wrench },
] as const;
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
// Importado por último para valer depois do layout, como antes.
import EstilosAdministracao from "@/components/estilos/EstilosAdministracao.vue";
</script>
<template>
  <EstilosAdministracao />
  <LayoutBiblioteca
    titulo="Administração da biblioteca"
    descricao="Acompanhe o acervo das unidades e as movimentações dos leitores."
  >
    <div class="acoes-administracao">
      <RouterLink to="/administracao/livros/novo" class="botao-padrao"
        ><Plus aria-hidden="true" />Cadastrar livro</RouterLink
      ><RouterLink
        to="/administracao/inventario"
        class="botao-padrao secundario"
        ><Boxes aria-hidden="true" />Inventário e exemplares</RouterLink
      ><RouterLink to="/administracao/leitores" class="botao-padrao secundario"
        ><Users aria-hidden="true" />Contas e leitores</RouterLink
      >
    </div>
    <EstadoConsulta :erro="erroResumo" @tentar="recarregar" />
    <dl v-if="resumo" class="resumo-administracao">
      <div
        v-for="(metrica, indice) in metricas"
        :key="metrica.campo"
        class="cartao-interativo"
        :class="{
          'metrica-alerta':
            metrica.campo === 'atrasados' && resumo.atrasados > 0,
        }"
        :style="{ '--atraso': indice * 65 + 'ms' }"
      >
        <dt>
          <component :is="metrica.icone" :size="20" aria-hidden="true" />{{
            metrica.nome
          }}
        </dt>
        <dd><NumeroAnimado :valor="resumo[metrica.campo]" /></dd>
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
