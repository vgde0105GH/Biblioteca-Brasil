<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { CircleCheck } from "@lucide/vue";
import LayoutConta from "@/components/conta/LayoutConta.vue";
import type { ContaAutenticada } from "@/interfaces/conta-autenticada.interface";
import { consultarSessaoDev, sairDaConta, ErroApi } from "@/services/api";

const roteador = useRouter();
const conta = ref<ContaAutenticada | null>(null);
const mensagem = ref("");
const enviando = ref(false);
onMounted(async () => {
  try {
    conta.value = await consultarSessaoDev();
  } catch (erro) {
    await roteador.replace({
      name: "login-dev",
      query: {
        motivo:
          erro instanceof ErroApi && [401, 403].includes(erro.status)
            ? "restrito"
            : "indisponivel",
      },
    });
  }
});
async function sair() {
  enviando.value = true;
  try {
    await sairDaConta();
    conta.value = null;
    await roteador.replace({ name: "login-dev" });
  } catch {
    mensagem.value = "Não foi possível sair. Tente novamente.";
  } finally {
    enviando.value = false;
  }
}
</script>

<template>
  <LayoutConta>
    <section class="cartao-cadastro" aria-labelledby="titulo-dev">
      <header class="cabecalho-formulario">
        <h1 id="titulo-dev">Área do desenvolvedor</h1>
        <p class="subtitulo-formulario">Biblioteca Brasil</p>
      </header>
      <p v-if="!conta" class="estado-login" role="status">
        Confirmando seu acesso…
      </p>
      <div v-else class="conta-conectada">
        <CircleCheck
          class="icone-sucesso"
          :size="48"
          :stroke-width="1.4"
          aria-hidden="true"
        />
        <p class="estado-login" role="status">
          Olá, {{ conta.nome }}. Seu acesso Dev está confirmado.
        </p>
        <p v-if="mensagem" class="aviso-conta" role="alert">{{ mensagem }}</p>
        <button class="acao-conta" :disabled="enviando" @click="sair">
          {{ enviando ? "Saindo…" : "Sair da conta" }}
        </button>
      </div>
    </section>
  </LayoutConta>
</template>
