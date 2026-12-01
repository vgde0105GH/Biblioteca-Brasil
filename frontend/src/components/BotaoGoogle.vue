<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import { carregarBibliotecaGoogle, consultarConfiguracaoGoogle, entrarComGoogle, vincularContaGoogle, ErroApi } from "@/services/api";
import marcaGoogle from "@/assets/marca-google.png";

const propriedades = withDefaults(defineProps<{ modo?: "entrar" | "vincular" }>(), { modo: "entrar" });
const emitir = defineEmits<{ conectado: [nome: string] }>();
const recipiente = ref<HTMLElement | null>(null);
const pronto = ref(false);
const enviando = ref(false);
const mensagem = ref("");
const conectado = ref(false);
let desmontado = false;

async function preparar() {
  try {
    const configuracao = await consultarConfiguracaoGoogle();
    if (!configuracao?.clientId || desmontado) return;
    await carregarBibliotecaGoogle();
    if (desmontado || !recipiente.value || !window.google) return;
    window.google.accounts.id.initialize({
      client_id: configuracao.clientId, nonce: configuracao.nonce, auto_select: false,
      callback: async ({ credential }) => {
        enviando.value = true;
        mensagem.value = "";
        try {
          const resposta = await (propriedades.modo === "vincular" ? vincularContaGoogle : entrarComGoogle)(credential);
          if (desmontado) return;
          if (!resposta) throw new Error("Resposta vazia");
          conectado.value = true;
          emitir("conectado", resposta.nome);
        } catch (erro) {
          if (!desmontado) {
            mensagem.value = erro instanceof ErroApi ? erro.message : "Não foi possível acessar com Google. Tente novamente.";
            await preparar();
          }
        } finally { enviando.value = false; }
      },
    });
    recipiente.value.replaceChildren();
    window.google.accounts.id.renderButton(recipiente.value, {
      theme: "outline", size: "large", text: propriedades.modo === "vincular" ? "continue_with" : "signin_with",
      shape: "rectangular", width: Math.min(recipiente.value.clientWidth || 400, 400), locale: "pt-BR",
    });
    pronto.value = true;
  } catch { pronto.value = false; }
}

function avisarIndisponibilidade() {
  mensagem.value = "O acesso com Google ainda não está disponível. Por enquanto, use seu e-mail e senha.";
}
onMounted(preparar);
onBeforeUnmount(() => { desmontado = true; });
</script>

<template>
  <div class="acesso-google" :aria-busy="enviando">
    <p v-if="conectado && modo === 'vincular'" class="google-conectado" role="status">Sua conta Google está conectada. No próximo acesso, você já pode usá-la para entrar.</p>
    <template v-else>
      <div ref="recipiente" class="google-oficial" :hidden="!pronto" :inert="enviando || undefined" />
      <button v-if="!pronto" type="button" class="botao-google" @click="avisarIndisponibilidade">
        <img :src="marcaGoogle" alt="" width="20" height="20" />
        {{ modo === 'vincular' ? 'Conectar conta Google' : 'Entrar com Google' }}
      </button>
      <p v-if="enviando" class="estado-login" role="status">Confirmando seu acesso…</p>
    </template>
    <p v-if="mensagem" class="aviso-conta" role="alert">{{ mensagem }}</p>
  </div>
</template>
