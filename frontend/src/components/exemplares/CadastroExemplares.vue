<script setup lang="ts">
import { ref } from "vue";
import { cadastrarExemplares, ErroApi } from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
import type {
  Biblioteca,
  ConservacaoExemplar,
} from "@/interfaces/inventario.interface";
defineProps<{ livros: Livro[]; bibliotecas: Biblioteca[] }>();
const emitir = defineEmits<{ cadastrado: [] }>();
const livroId = ref("");
const bibliotecaId = ref("");
const codigos = ref("");
const andar = ref(0);
const estante = ref("");
const prateleira = ref("");
const conservacao = ref<ConservacaoExemplar>("bom");
const observacao = ref("");
const enviando = ref(false);
const mensagem = ref("");
const erro = ref("");
async function cadastrar() {
  if (enviando.value) return;
  enviando.value = true;
  erro.value = "";
  mensagem.value = "";
  try {
    const resultado = await cadastrarExemplares({
      livroId: Number(livroId.value),
      bibliotecaId: Number(bibliotecaId.value),
      codigosPatrimonio: codigos.value
        .split(/\r?\n/)
        .map((codigo) => codigo.trim())
        .filter(Boolean),
      andar: Number(andar.value),
      estante: Number(estante.value),
      prateleira: Number(prateleira.value),
      estadoConservacao: conservacao.value,
      observacao: observacao.value,
    });
    mensagem.value = `${resultado.length} exemplar(es) cadastrado(s) no inventário.`;
    codigos.value = "";
    emitir("cadastrado");
  } catch (falha) {
    erro.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível registrar os exemplares.";
  } finally {
    enviando.value = false;
  }
}
</script>
<template>
  <form class="formulario-inventario" @submit.prevent="cadastrar">
    <h2>Registrar exemplares físicos</h2>
    <p>
      Cada livro físico precisa de um patrimônio único. O mesmo título pode
      fazer parte de mais de uma biblioteca.
    </p>
    <p v-if="mensagem" class="mensagem-inventario" role="status">
      {{ mensagem }}
    </p>
    <p v-if="erro" class="erro-inventario" role="alert">{{ erro }}</p>
    <div class="campos-inventario">
      <div class="campo-conta">
        <label for="exemplar-livro">Título cadastrado</label
        ><select id="exemplar-livro" v-model="livroId" required>
          <option disabled value="">Selecione o livro</option>
          <option v-for="livro in livros" :key="livro.id" :value="livro.id">
            {{ livro.titulo }}
          </option>
        </select>
      </div>
      <div class="campo-conta">
        <label for="exemplar-biblioteca">Biblioteca</label
        ><select id="exemplar-biblioteca" v-model="bibliotecaId" required>
          <option disabled value="">Selecione a unidade</option>
          <option
            v-for="biblioteca in bibliotecas"
            :key="biblioteca.id"
            :value="biblioteca.id"
          >
            {{ biblioteca.nome }}
          </option>
        </select>
      </div>
      <div class="campo-conta campo-largo">
        <label for="patrimonios-exemplares">Códigos de patrimônio</label
        ><textarea
          id="patrimonios-exemplares"
          v-model="codigos"
          rows="4"
          required
          maxlength="2600"
          placeholder="Um código por linha, até 50 exemplares"
        ></textarea>
      </div>
      <div class="campo-conta">
        <label for="exemplar-andar">Andar (0 para térreo)</label
        ><input
          id="exemplar-andar"
          v-model="andar"
          type="number"
          min="0"
          max="65535"
          required
        />
      </div>
      <div class="campo-conta">
        <label for="exemplar-estante">Estante</label
        ><input
          id="exemplar-estante"
          v-model="estante"
          type="number"
          min="1"
          max="65535"
          required
        />
      </div>
      <div class="campo-conta">
        <label for="exemplar-prateleira">Prateleira</label
        ><input
          id="exemplar-prateleira"
          v-model="prateleira"
          type="number"
          min="1"
          max="65535"
          required
        />
      </div>
      <div class="campo-conta">
        <label for="exemplar-conservacao">Conservação</label
        ><select id="exemplar-conservacao" v-model="conservacao">
          <option value="novo">Novo</option>
          <option value="bom">Bom</option>
          <option value="regular">Regular</option>
          <option value="danificado">Danificado — entra em manutenção</option>
        </select>
      </div>
      <div class="campo-conta campo-largo">
        <label for="exemplar-observacao">Observação (opcional)</label
        ><textarea
          id="exemplar-observacao"
          v-model="observacao"
          maxlength="2000"
          rows="3"
        ></textarea>
      </div>
    </div>
    <button class="botao-padrao" :disabled="enviando">
      {{ enviando ? "Registrando…" : "Registrar exemplares" }}
    </button>
  </form>
</template>
