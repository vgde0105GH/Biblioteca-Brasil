<script setup lang="ts">
import { ref } from "vue";
import { Check, Plus } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
const criarDados = () => ({
  codigo: "",
  titulo: "",
  autor: "",
  editora: "",
  ano: "",
  classificacao: "",
  prateleira: "",
  estante: "",
  observacoes: "",
  dataCadastro: "",
});
const livro = ref(criarDados());
const mensagem = ref("");
const erro = ref(false);
interface CampoLivro {
  nome: keyof ReturnType<typeof criarDados>;
  rotulo: string;
  tipo?: "text" | "number" | "date";
  obrigatorio?: boolean;
  largo?: boolean;
  limite?: number;
}
const campos: CampoLivro[] = [
  {
    nome: "titulo",
    rotulo: "Título do livro",
    obrigatorio: true,
    largo: true,
    limite: 200,
  },
  { nome: "autor", rotulo: "Autor", obrigatorio: true, limite: 150 },
  { nome: "editora", rotulo: "Editora", obrigatorio: true, limite: 150 },
  { nome: "codigo", rotulo: "Código do livro", obrigatorio: true, limite: 50 },
  { nome: "ano", rotulo: "Ano", tipo: "number", obrigatorio: true },
  {
    nome: "classificacao",
    rotulo: "Classificação",
    obrigatorio: true,
    limite: 100,
  },
  { nome: "dataCadastro", rotulo: "Data do cadastro", tipo: "date" },
  { nome: "prateleira", rotulo: "Prateleira (opcional)", limite: 50 },
  { nome: "estante", rotulo: "Estante (opcional)", limite: 50 },
];
function cadastrarLivro() {
  mensagem.value = "";
  erro.value = false;
  try {
    const salvos = JSON.parse(localStorage.getItem("livrosBiblioteca") ?? "[]");
    if (!Array.isArray(salvos)) throw new Error("Biblioteca local inválida.");
    salvos.push({ ...livro.value });
    localStorage.setItem("livrosBiblioteca", JSON.stringify(salvos));
    livro.value = criarDados();
    mensagem.value = "Livro salvo neste navegador.";
  } catch {
    erro.value = true;
    mensagem.value =
      "Não foi possível salvar o livro neste navegador. Tente novamente.";
  }
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Cadastro de livros"
    descricao="Organize as informações de cada leitura da sua biblioteca."
  >
    <form class="formulario-livro" @submit.prevent="cadastrarLivro">
      <div class="titulo-secao">
        <h2>Informações do livro</h2>
        <span class="quantidade-acervo">Cadastro local</span>
      </div>
      <p
        v-if="mensagem"
        class="mensagem-livro"
        :class="{ 'mensagem-erro': erro }"
        :role="erro ? 'alert' : 'status'"
      >
        <Check v-if="!erro" :size="18" aria-hidden="true" />{{ mensagem }}
      </p>
      <div class="campos-livro">
        <div
          v-for="campo in campos"
          :key="campo.nome"
          class="campo-conta"
          :class="{ 'campo-largo': campo.largo }"
        >
          <label :for="'livro-' + campo.nome">{{ campo.rotulo }}</label><input
            :id="'livro-' + campo.nome"
            v-model="livro[campo.nome]"
            :name="campo.nome"
            :type="campo.tipo ?? 'text'"
            :required="campo.obrigatorio"
            :maxlength="campo.limite"
            :min="campo.tipo === 'number' ? 1000 : undefined"
            :max="campo.tipo === 'number' ? 9999 : undefined"
          />
        </div>
        <div class="campo-conta campo-largo">
          <label for="livro-observacoes">Observações (opcional)</label
          ><textarea
            id="livro-observacoes"
            v-model="livro.observacoes"
            name="observacoes"
            rows="4"
            maxlength="2000"
            placeholder="Informações adicionais sobre esta edição"
          ></textarea>
        </div>
      </div>
      <footer class="acoes-formulario-livro">
        <RouterLink to="/feed" class="botao-padrao secundario"
          >Voltar ao acervo</RouterLink
        ><button class="botao-padrao" type="submit">
          <Plus :size="18" aria-hidden="true" />Cadastrar livro
        </button>
      </footer>
    </form>
  </LayoutBiblioteca>
</template>
<style src="@/assets/campos-conta.css"></style>
<style scoped src="@/assets/cadastro-livro.css"></style>
