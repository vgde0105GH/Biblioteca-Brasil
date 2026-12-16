<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import {
  Camera,
  UserRound,
  Info,
  Library,
  UsersRound,
  Shapes,
  Settings,
  Check,
} from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import JanelaDialogo from "@/components/layout/JanelaDialogo.vue";
const nome = ref("Nome do usuário");
const bio = ref("Leitor da Biblioteca Brasil");
const descricao = ref(
  "Conte um pouco sobre você, seus autores preferidos e as histórias que marcaram sua vida.",
);
const foto = ref<string | null>(null);
const arquivoFoto = ref<HTMLInputElement | null>(null);
const descricaoAberta = ref(false);
const paginaAtual = ref("Sobre");
const mensagem = ref("");
const nomeInvalido = ref(false);
const descricaoCurta = computed(() =>
  descricao.value.length > 115
    ? descricao.value.slice(0, 115) + "…"
    : descricao.value,
);
const paginas = [
  { nome: "Sobre", icone: Info },
  { nome: "Minhas bibliotecas", icone: Library },
  { nome: "Bibliotecas da conta", icone: UsersRound },
  { nome: "Categorias", icone: Shapes },
  { nome: "Editar perfil", icone: Settings },
];
function selecionarFoto(evento: Event) {
  const arquivo = (evento.target as HTMLInputElement).files?.[0];
  if (!arquivo) return;
  if (!arquivo.type.startsWith("image/")) {
    mensagem.value = "Selecione um arquivo de imagem.";
    return;
  }
  if (foto.value) URL.revokeObjectURL(foto.value);
  foto.value = URL.createObjectURL(arquivo);
}
function salvarAlteracoes() {
  nomeInvalido.value = !nome.value.trim();
  if (nomeInvalido.value) return;
  paginaAtual.value = "Sobre";
  mensagem.value = "Perfil atualizado nesta visualização.";
}
onBeforeUnmount(() => {
  if (foto.value) URL.revokeObjectURL(foto.value);
});
</script>
<template>
  <LayoutBiblioteca
    titulo="Conta e perfil"
    descricao="Seu jeito de fazer parte da Biblioteca Brasil."
  >
    <p v-if="mensagem" class="mensagem-perfil" role="status">{{ mensagem }}</p>
    <section class="cartao-perfil" aria-label="Seu perfil">
      <div class="area-avatar">
        <button
          class="foto-perfil"
          aria-label="Alterar foto do perfil"
          @click="arquivoFoto?.click()"
        >
          <img v-if="foto" :src="foto" alt="Sua foto de perfil" /><UserRound
            v-else
            :size="42"
            :stroke-width="1.3"
            aria-hidden="true"
          /><span class="camera-perfil"
            ><Camera :size="15" aria-hidden="true"
          /></span></button
        ><input
          ref="arquivoFoto"
          type="file"
          accept="image/*"
          hidden
          @change="selecionarFoto"
        /><span>Alterar foto</span>
      </div>
      <div class="apresentacao-perfil">
        <span class="rotulo-perfil">Seu perfil de leitor</span>
        <h2>{{ nome }}</h2>
        <p class="bio-perfil">{{ bio }}</p>
        <p>
          {{ descricaoCurta }}
          <button
            v-if="descricao.length > 115"
            class="ler-descricao"
            @click="descricaoAberta = true"
          >
            Continuar lendo
          </button>
        </p>
      </div>
    </section>
    <div class="estrutura-perfil">
      <nav class="navegacao-perfil" aria-label="Configurações do perfil">
        <button
          v-for="pagina in paginas"
          :key="pagina.nome"
          :aria-pressed="paginaAtual === pagina.nome"
          aria-controls="painel-perfil"
          @click="paginaAtual = pagina.nome"
        >
          <component :is="pagina.icone" :size="18" aria-hidden="true" />{{
            pagina.nome
          }}
        </button>
      </nav>
      <section
        id="painel-perfil"
        class="painel-perfil"
        aria-labelledby="titulo-painel-perfil"
      >
        <template v-if="paginaAtual === 'Sobre'"
          ><h2 id="titulo-painel-perfil">Sobre você</h2>
          <p>As histórias que você lê também contam quem você é.</p>
          <dl class="informacoes-perfil">
            <div>
              <dt>Nome do usuário</dt>
              <dd>{{ nome }}</dd>
            </div>
            <div>
              <dt>Bio</dt>
              <dd>{{ bio }}</dd>
            </div>
            <div>
              <dt>Descrição</dt>
              <dd>{{ descricao }}</dd>
            </div>
          </dl></template
        >
        <form
          v-else-if="paginaAtual === 'Editar perfil'"
          class="editar-perfil"
          @submit.prevent="salvarAlteracoes"
        >
          <h2 id="titulo-painel-perfil">Editar perfil</h2>
          <p>Personalize suas informações nesta visualização.</p>
          <label for="perfil-nome"
            >Nome do usuário<input
              id="perfil-nome"
              v-model="nome"
              maxlength="40"
              required
              :aria-invalid="nomeInvalido || undefined"
              :aria-describedby="
                nomeInvalido ? 'erro-perfil-nome' : undefined
              " /></label
          ><small v-if="nomeInvalido" id="erro-perfil-nome"
            >Informe seu nome.</small
          ><label for="perfil-bio"
            >Bio<input id="perfil-bio" v-model="bio" maxlength="100" /></label
          ><label for="perfil-descricao"
            >Descrição<textarea
              id="perfil-descricao"
              v-model="descricao"
              rows="5"
              maxlength="2000"
            ></textarea></label
          ><button class="botao-padrao" type="submit">
            <Check :size="18" aria-hidden="true" />Salvar alterações
          </button>
        </form>
        <template v-else
          ><h2 id="titulo-painel-perfil">{{ paginaAtual }}</h2>
          <p>
            Este espaço está em preparação. Suas informações aparecerão aqui
            quando estiver disponível.
          </p></template
        >
      </section>
    </div>
    <JanelaDialogo
      v-if="descricaoAberta"
      titulo-id="titulo-descricao-perfil"
      @fechar="descricaoAberta = false"
      ><h2 id="titulo-descricao-perfil">Sobre você</h2>
      <p class="descricao-completa">{{ descricao }}</p></JanelaDialogo
    >
  </LayoutBiblioteca>
</template>
<style scoped src="@/assets/perfil-usuario.css"></style>
