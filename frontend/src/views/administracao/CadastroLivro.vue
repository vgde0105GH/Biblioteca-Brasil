<script setup lang="ts">
import { ref } from "vue";
import { Check, Plus } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import { cadastrarLivro, ErroApi } from "@/services/api";
function criarDados() {
  return {
    codigo: "",
    titulo: "",
    subtitulo: "",
    autor: "",
    editora: "",
    genero: "",
    ano: new Date().getFullYear(),
    isbn: "",
    idioma: "",
    quantidadePaginas: "",
    capa: "",
    descricao: "",
  };
}
const livro = ref(criarDados());
const mensagem = ref("");
const erro = ref("");
const enviando = ref(false);
const campos = [
  { nome: "titulo", rotulo: "Título do livro", limite: 255, obrigatorio: true },
  {
    nome: "subtitulo",
    rotulo: "Subtítulo (opcional)",
    limite: 255,
    obrigatorio: false,
  },
  {
    nome: "autor",
    rotulo: "Autores, separados por vírgula",
    limite: 150,
    obrigatorio: true,
  },
  { nome: "editora", rotulo: "Editora", limite: 150, obrigatorio: true },
  { nome: "genero", rotulo: "Gênero", limite: 100, obrigatorio: true },
  { nome: "codigo", rotulo: "Código do título", limite: 50, obrigatorio: true },
  { nome: "isbn", rotulo: "ISBN (opcional)", limite: 20, obrigatorio: false },
  {
    nome: "idioma",
    rotulo: "Idioma (opcional)",
    limite: 10,
    obrigatorio: false,
  },
] as const;
async function cadastrar() {
  if (enviando.value) return;
  enviando.value = true;
  mensagem.value = "";
  erro.value = "";
  try {
    await cadastrarLivro({
      ...livro.value,
      ano: Number(livro.value.ano),
      quantidadePaginas: livro.value.quantidadePaginas
        ? Number(livro.value.quantidadePaginas)
        : null,
    });
    livro.value = criarDados();
    mensagem.value =
      "Título cadastrado. Agora registre os exemplares físicos no inventário da unidade.";
  } catch (falha) {
    erro.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível cadastrar o livro.";
  } finally {
    enviando.value = false;
  }
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Cadastro de livros"
    descricao="Cadastre o título uma única vez, mesmo quando estiver em mais de uma biblioteca."
    ><form class="formulario-livro" @submit.prevent="cadastrar">
      <h2>Informações da edição</h2>
      <p v-if="mensagem" class="mensagem-livro" role="status">
        <Check :size="18" aria-hidden="true" />{{ mensagem }}
      </p>
      <p v-if="erro" class="mensagem-erro" role="alert">{{ erro }}</p>
      <div class="campos-livro">
        <div v-for="campo in campos" :key="campo.nome" class="campo-conta">
          <label :for="'livro-' + campo.nome">{{ campo.rotulo }}</label><input
            :id="'livro-' + campo.nome"
            v-model="livro[campo.nome]"
            :required="campo.obrigatorio"
            :maxlength="campo.limite"
          />
        </div>
        <div class="campo-conta">
          <label for="livro-ano">Ano da publicação</label
          ><input
            id="livro-ano"
            v-model="livro.ano"
            type="number"
            min="1"
            max="9999"
            required
          />
        </div>
        <div class="campo-conta">
          <label for="livro-paginas">Quantidade de páginas (opcional)</label
          ><input
            id="livro-paginas"
            v-model="livro.quantidadePaginas"
            type="number"
            min="1"
            max="65535"
          />
        </div>
        <div class="campo-conta campo-largo">
          <label for="livro-capa">Endereço HTTPS da capa (opcional)</label
          ><input
            id="livro-capa"
            v-model="livro.capa"
            type="url"
            maxlength="1000"
            placeholder="https://…"
          />
        </div>
        <div class="campo-conta campo-largo">
          <label for="livro-descricao">Descrição (opcional)</label
          ><textarea
            id="livro-descricao"
            v-model="livro.descricao"
            rows="4"
            maxlength="4000"
          ></textarea>
        </div>
      </div>
      <footer class="acoes-formulario-livro">
        <RouterLink
          to="/administracao/inventario"
          class="botao-padrao secundario"
          >Ver inventário</RouterLink
        ><button class="botao-padrao" :disabled="enviando">
          <Plus :size="18" aria-hidden="true" />{{
            enviando ? "Cadastrando…" : "Cadastrar livro"
          }}
        </button>
      </footer>
    </form></LayoutBiblioteca
  >
</template>
<style scoped>
.formulario-livro {
  width: 100%;
  max-width: 960px;
  padding: 32px;
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
  background: var(--superficie);
  box-shadow: var(--sombra-cartao);
}
.formulario-livro h2 {
  margin-bottom: 24px !important;
  padding-bottom: 16px;
  border-bottom: var(--linha-cartao);
  font-size: 22px;
  letter-spacing: -0.03em;
}
.campos-livro {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--espaco-g);
}
.campo-largo {
  grid-column: 1 / -1;
}
.campo-conta input {
  min-width: 0;
}
.campo-conta textarea {
  width: 100%;
  min-width: 0;
  padding: 14px 15px;
  border: var(--linha-cartao);
  border-radius: var(--raio-controle);
  background: var(--superficie-suave);
  color: var(--tinta);
  font-size: 16px;
  line-height: 1.6;
  resize: vertical;
}
.campo-conta textarea:focus {
  background: var(--superficie);
  border-color: var(--verde);
  outline: 2px solid #10503018;
  outline-offset: 1px;
}
.campo-conta textarea::placeholder {
  color: var(--suave);
}
.acoes-formulario-livro {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--borda);
}
.mensagem-livro {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px !important;
  padding: 14px 16px;
  border: var(--linha-cartao);
  border-radius: 12px;
  background: var(--superficie-suave);
  color: var(--verde) !important;
  font-size: 14px;
}
.mensagem-livro svg {
  flex-shrink: 0;
}
.mensagem-livro.mensagem-erro {
  color: var(--erro) !important;
  background: #fff3f4;
  border-color: #f0d7dc;
}
@media (max-width: 600px) {
  .formulario-livro {
    padding: 24px 20px;
  }
  .campos-livro {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .acoes-formulario-livro > * {
    width: 100%;
  }
}
</style>
