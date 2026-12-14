<script setup lang="ts">
import { ref } from "vue";
import { CalendarDays } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
import JanelaDialogo from "@/components/layout/JanelaDialogo.vue";
import CapaLivro from "@/components/livros/CapaLivro.vue";
import { usarListaLocal } from "@/composables/usarListaLocal";
interface LivroAgendado {
  codigo: string;
  titulo: string;
  autor: string;
  descricao?: string;
  capa?: string;
  dataAgendada: string;
  prazoLeitura: string;
}
const livros = usarListaLocal<LivroAgendado>("livrosAgendados");
const selecionado = ref<LivroAgendado | null>(null);
const remocao = ref<LivroAgendado | null>(null);
const mensagem = ref("");
function remover() {
  const restantes = livros.value.filter(
    (livro) => livro.codigo !== remocao.value?.codigo,
  );
  try {
    localStorage.setItem("livrosAgendados", JSON.stringify(restantes));
    livros.value = restantes;
    remocao.value = null;
    mensagem.value = "Livro removido da sua agenda.";
  } catch {
    mensagem.value = "Não foi possível salvar a alteração neste navegador.";
    remocao.value = null;
  }
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Sua agenda de leitura"
    descricao="Organize os livros que você quer ler e acompanhe as datas."
  >
    <div class="titulo-secao">
      <h2>Leituras programadas</h2>
      <span class="quantidade-acervo"
        >{{ livros.length }}
        {{ livros.length === 1 ? "livro" : "livros" }}</span
      >
    </div>
    <p v-if="mensagem" class="aviso-agenda" role="status">{{ mensagem }}</p>
    <div v-if="livros.length" class="lista-leituras">
      <article v-for="livro in livros" :key="livro.codigo" class="item-leitura">
        <CapaLivro
          compacta
          :capa="livro.capa"
          :titulo="livro.titulo"
          :autor="livro.autor"
        />
        <div class="dados-leitura">
          <h3>{{ livro.titulo }}</h3>
          <p>{{ livro.autor }}</p>
          <dl class="datas-leitura">
            <div>
              <dt>Data agendada</dt>
              <dd>{{ livro.dataAgendada }}</dd>
            </div>
            <div>
              <dt>Prazo de leitura</dt>
              <dd>{{ livro.prazoLeitura }}</dd>
            </div>
          </dl>
          <div class="acoes-leitura">
            <button
              class="botao-padrao secundario"
              @click="selecionado = livro"
            >
              Ver detalhes</button
            ><button class="remover-leitura" @click="remocao = livro">
              Remover da agenda
            </button>
          </div>
        </div>
      </article>
    </div>
    <EstadoVazio
      v-else
      titulo="Espaço para suas próximas leituras"
      descricao="Você ainda não tem livros agendados. Conheça os títulos do acervo."
      ><template #icone
        ><CalendarDays
          :size="28"
          :stroke-width="1.4"
          aria-hidden="true" /></template
    ></EstadoVazio>
    <JanelaDialogo
      v-if="selecionado"
      titulo-id="titulo-agenda"
      @fechar="selecionado = null"
      ><h2 id="titulo-agenda">{{ selecionado.titulo }}</h2>
      <p>{{ selecionado.autor }}</p>
      <p>
        {{ selecionado.descricao || "Sem descrição disponível." }}
      </p></JanelaDialogo
    >
    <JanelaDialogo
      v-if="remocao"
      titulo-id="titulo-remover"
      @fechar="remocao = null"
      ><h2 id="titulo-remover">Remover da agenda?</h2>
      <p>{{ remocao.titulo }} deixará sua lista de leituras programadas.</p>
      <div class="acoes-leitura">
        <button class="botao-padrao secundario" @click="remocao = null">
          Manter livro</button
        ><button class="botao-padrao" @click="remover">
          Confirmar remoção
        </button>
      </div></JanelaDialogo
    >
  </LayoutBiblioteca>
</template>
<style scoped>
.aviso-agenda {
  margin-bottom: 20px;
  padding: 14px 18px;
  border: 1px solid var(--borda);
  border-radius: 12px;
  background: white;
  color: var(--verde);
  font-size: 14px;
}
</style>
