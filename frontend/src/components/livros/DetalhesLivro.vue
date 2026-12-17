<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { Heart, BookCheck } from "@lucide/vue";
import JanelaDialogo from "@/components/estrutura/JanelaDialogo.vue";
import CapaLivro from "./CapaLivro.vue";
import SolicitacaoEmprestimo from "@/components/emprestimos/SolicitacaoEmprestimo.vue";
import { usarFavoritos } from "@/composables/usarFavoritos";
import { guardarLeitura, ErroApi } from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
const propriedades = defineProps<{ livro: Livro }>();
const emitir = defineEmits<{ fechar: [] }>();
const roteador = useRouter();
const { estaNosFavoritos, alternarFavorito, carregando, enviando, erro } =
  usarFavoritos();
const favorito = computed(() => estaNosFavoritos(propriedades.livro.id));
const solicitando = ref(false);
const mensagem = ref("");
const marcando = ref(false);
async function marcarLido() {
  if (marcando.value) return;
  marcando.value = true;
  try {
    await guardarLeitura("lido", propriedades.livro.id);
    mensagem.value = "Livro registrado entre suas leituras.";
  } catch (falha) {
    mensagem.value =
      falha instanceof ErroApi
        ? falha.message
        : "Não foi possível registrar sua leitura.";
  } finally {
    marcando.value = false;
  }
}
function emprestimoEnviado() {
  emitir("fechar");
  void roteador.push("/emprestimos");
}
</script>
<template>
  <JanelaDialogo titulo-id="titulo-detalhes" @fechar="$emit('fechar')">
    <div class="detalhes-livro">
      <div class="abertura-detalhes">
        <CapaLivro
          :capa="livro.capa"
          :titulo="livro.titulo"
          :autor="livro.autor"
        />
        <div>
          <span class="genero-detalhes">{{ livro.genero }}</span>
          <h2 id="titulo-detalhes">{{ livro.titulo }}</h2>
          <p v-if="livro.subtitulo">{{ livro.subtitulo }}</p>
          <p class="autor-detalhes">{{ livro.autor }}</p>
          <button
            class="botao-padrao secundario botao-favorito"
            :aria-pressed="favorito"
            :disabled="carregando || enviando"
            @click="alternarFavorito(livro)"
          >
            <Heart
              :fill="favorito ? 'currentColor' : 'none'"
              :size="18"
              aria-hidden="true"
            />{{
              favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"
            }}
          </button>
        </div>
      </div>
      <p v-if="erro" class="erro-detalhes" role="alert">{{ erro }}</p>
      <section class="secao-detalhes">
        <h3>Sobre esta leitura</h3>
        <p>
          {{
            livro.descricao ||
            "A biblioteca ainda não adicionou uma descrição desta obra."
          }}
        </p>
      </section>
      <section class="secao-detalhes">
        <h3>Informações do livro</h3>
        <dl class="informacoes-detalhes">
          <div>
            <dt>Autor</dt>
            <dd>{{ livro.autor }}</dd>
          </div>
          <div>
            <dt>Gênero</dt>
            <dd>{{ livro.genero }}</dd>
          </div>
          <div>
            <dt>Editora</dt>
            <dd>{{ livro.editora }}</dd>
          </div>
          <div>
            <dt>Ano</dt>
            <dd>{{ livro.ano }}</dd>
          </div>
          <div v-if="livro.isbn">
            <dt>ISBN</dt>
            <dd>{{ livro.isbn }}</dd>
          </div>
          <div v-if="livro.idioma">
            <dt>Idioma</dt>
            <dd>{{ livro.idioma }}</dd>
          </div>
          <div v-if="livro.quantidadePaginas">
            <dt>Páginas</dt>
            <dd>{{ livro.quantidadePaginas }}</dd>
          </div>
        </dl>
      </section>
      <section class="secao-detalhes">
        <div class="acoes-detalhes">
          <button
            class="botao-padrao"
            @click="solicitando = !solicitando"
            :aria-expanded="solicitando"
          >
            {{
              solicitando ? "Fechar solicitação" : "Solicitar empréstimo"
            }}</button><button
            class="botao-padrao secundario"
            :disabled="marcando"
            @click="marcarLido"
          >
            <BookCheck :size="18" aria-hidden="true" />Já li este livro
          </button>
        </div>
        <p v-if="mensagem" role="status">{{ mensagem }}</p>
      </section>
      <section v-if="solicitando" class="secao-detalhes">
        <SolicitacaoEmprestimo :livro="livro" @enviado="emprestimoEnviado" />
      </section>
    </div>
  </JanelaDialogo>
</template>
<style scoped>
.detalhes-livro {
  padding-top: 20px;
}
.abertura-detalhes {
  display: grid;
  grid-template-columns: minmax(0, 190px) minmax(0, 1fr);
  align-items: center;
  gap: var(--espaco-gg);
}
.genero-detalhes {
  display: inline-block;
  font-size: 12px;
  color: var(--verde);
  background: var(--verde-suave);
  padding: 5px 10px;
  border-radius: 999px;
  overflow-wrap: anywhere;
}
h2 {
  margin: 14px 0 10px;
  color: var(--tinta);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.8px;
}
.autor-detalhes {
  margin: 0 0 18px;
  color: var(--suave);
  font-size: 14px;
}
.secao-detalhes {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--borda);
}
.secao-detalhes h3 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 600;
}
.secao-detalhes p {
  margin: 0;
  color: var(--suave);
  font-size: 14px;
  line-height: 1.8;
}
.informacoes-detalhes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 0;
}
dt {
  color: var(--suave);
  font-size: 12px;
}
dd {
  margin: 6px 0 0;
  font-size: 14px;
}
.acoes-detalhes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}
@media (max-width: 540px) {
  .abertura-detalhes {
    grid-template-columns: 1fr;
  }
  .abertura-detalhes > :first-child {
    width: 180px;
    margin-inline: auto;
  }
  .acoes-detalhes > button {
    width: 100%;
  }
}

.erro-detalhes {
  color: var(--erro);
  margin-top: 16px;
}
</style>
