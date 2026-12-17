<script setup lang="ts">
import { ref } from "vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import PaginacaoResultados from "@/components/estrutura/PaginacaoResultados.vue";
import CadastroExemplares from "@/components/exemplares/CadastroExemplares.vue";
import ManutencaoExemplar from "@/components/exemplares/ManutencaoExemplar.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import {
  listarLivros,
  listarBibliotecas,
  listarExemplares,
} from "@/services/api";
import { paginaVazia, type Exemplar } from "@/interfaces/inventario.interface";
const pagina = ref(1),
  pesquisa = ref(""),
  bibliotecaId = ref("");
const selecionado = ref<Exemplar | null>(null);
const cadastroAberto = ref(false);
const {
  dados: livros,
  erro: erroLivros,
  carregar: carregarLivros,
} = usarConsultaApi(listarLivros, []);
const {
  dados: bibliotecas,
  erro: erroBibliotecas,
  carregar: carregarBibliotecas,
} = usarConsultaApi(listarBibliotecas, []);
const {
  dados: resultado,
  carregando,
  erro,
  carregar,
} = usarConsultaApi(
  () =>
    listarExemplares({
      pagina: pagina.value,
      pesquisa: pesquisa.value,
      bibliotecaId: bibliotecaId.value ? Number(bibliotecaId.value) : undefined,
    }),
  paginaVazia<Exemplar>(),
);
const nomesSituacoes: Record<Exemplar["situacao"], string> = {
  disponivel: "Disponível",
  reservado: "Reservado",
  emprestado: "Emprestado",
  manutencao: "Em manutenção",
};
function pesquisar() {
  pagina.value = 1;
  void carregar();
}
function mudarPagina(valor: number) {
  pagina.value = valor;
  void carregar();
}
function recarregar() {
  void carregar();
  void carregarLivros();
  void carregarBibliotecas();
}
function manutencaoSalva() {
  selecionado.value = null;
  void carregar();
}
// Importado por último para valer depois do layout, como antes.
import EstilosAdministracao from "@/components/estilos/EstilosAdministracao.vue";
</script>
<template>
  <EstilosAdministracao />
  <LayoutBiblioteca
    titulo="Inventário das bibliotecas"
    descricao="Controle cada exemplar, seu patrimônio e a localização na unidade."
  >
    <div class="acoes-administracao">
      <RouterLink class="botao-padrao secundario" to="/administracao"
        >Voltar à administração</RouterLink
      ><button
        class="botao-padrao"
        :aria-expanded="cadastroAberto"
        @click="cadastroAberto = !cadastroAberto"
      >
        {{
          cadastroAberto
            ? "Fechar cadastro de exemplares"
            : "Registrar exemplares"
        }}
      </button>
    </div>
    <EstadoConsulta
      :erro="erroLivros || erroBibliotecas"
      @tentar="recarregar"
    />
    <CadastroExemplares
      v-if="cadastroAberto"
      :livros="livros"
      :bibliotecas="bibliotecas"
      @cadastrado="recarregar"
    />
    <form class="filtros-administracao" @submit.prevent="pesquisar">
      <div class="campo-conta">
        <label for="pesquisa-inventario">Título ou patrimônio</label
        ><input
          id="pesquisa-inventario"
          v-model="pesquisa"
          type="search"
          maxlength="100"
        />
      </div>
      <div class="campo-conta">
        <label for="unidade-inventario">Biblioteca</label
        ><select id="unidade-inventario" v-model="bibliotecaId">
          <option value="">Todas as unidades</option>
          <option
            v-for="biblioteca in bibliotecas"
            :key="biblioteca.id"
            :value="biblioteca.id"
          >
            {{ biblioteca.nome }}
          </option>
        </select>
      </div>
      <button class="botao-padrao">Pesquisar inventário</button>
    </form>
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <template v-if="!carregando && !erro"
      ><p class="quantidade-inventario" role="status">
        {{ resultado.total }} exemplares cadastrados
      </p>
      <div class="lista-inventario">
        <article
          v-for="(exemplar, indice) in resultado.itens"
          :key="exemplar.id"
          :style="{ '--atraso': Math.min(indice, 6) * 65 + 'ms' }"
          class="item-inventario cartao-interativo"
        >
          <div>
            <span class="rotulo-pagina">{{
              exemplar.acervoLivro.biblioteca.nome
            }}</span>
            <h2>{{ exemplar.acervoLivro.livro.titulo }}</h2>
            <p>
              Patrimônio: <strong>{{ exemplar.codigoPatrimonio }}</strong>
            </p>
            <p>
              Andar {{ exemplar.andar }} · Estante {{ exemplar.estante }} ·
              Prateleira {{ exemplar.prateleira }}
            </p>
            <p v-if="exemplar.observacao">{{ exemplar.observacao }}</p>
            <div class="etiquetas-exemplar">
              <span
                class="etiqueta-exemplar"
                :data-situacao="exemplar.situacao"
                >{{ nomesSituacoes[exemplar.situacao] }}</span
              >
              <span class="etiqueta-exemplar"
                >Conservação: {{ exemplar.estadoConservacao }}</span
              >
            </div>
          </div>
          <button
            class="botao-padrao secundario"
            @click="selecionado = exemplar"
          >
            Conservação e manutenção
          </button>
        </article>
      </div>
      <p v-if="!resultado.itens.length" class="mensagem-inventario">
        Nenhum exemplar encontrado. Registre os exemplares físicos depois de
        cadastrar os títulos.
      </p>
      <PaginacaoResultados
        :pagina="resultado.pagina"
        :paginas="resultado.paginas"
        :total="resultado.total"
        @mudar="mudarPagina"
    /></template>
    <ManutencaoExemplar
      v-if="selecionado"
      :exemplar="selecionado"
      @fechar="selecionado = null"
      @salvo="manutencaoSalva"
    />
  </LayoutBiblioteca>
</template>
