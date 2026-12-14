import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { ContaAutenticada } from "@/interfaces/conta-autenticada.interface";
import {
  consultarSessao,
  consultarSessaoDev,
  entrarNaConta,
  entrarComoDev,
  sairDaConta,
  ErroApi,
} from "@/services/api";

export function usarAcessoConta(somenteDev: boolean) {
  const roteador = useRouter();
  const rota = useRoute();
  const email = ref("");
  const senha = ref("");
  const conta = ref<ContaAutenticada | null>(null);
  const enviando = ref(false);
  const consultando = ref(true);

  const mensagem = ref(
    rota.query.motivo === "indisponivel"
      ? "Não foi possível confirmar seu acesso. Tente novamente."
      : rota.query.motivo === "restrito"
        ? "Entre com uma conta Dev autorizada para continuar."
        : "",
  );

  async function receberConta(resposta: ContaAutenticada | null) {
    console.log("Resposta recebida:", resposta);
    console.log("Somente Dev:", somenteDev);

    if (!resposta) {
      throw new Error("A API não confirmou sua conta.");
    }

    if (resposta.perfil === "dev") {
      console.log("Redirecionando para o painel Dev...");

      await roteador.replace({ name: "painel-dev" });
      return;
    }

    if (!somenteDev) {
      console.log("Redirecionando para o Feed...");

      await roteador.replace({ name: "feed" });
      return;
    }

    conta.value = resposta;
  }

  onMounted(async () => {
    try {
      await receberConta(
        await (somenteDev ? consultarSessaoDev : consultarSessao)(),
      );
    } catch (erro) {
      if (erro instanceof ErroApi && erro.status === 403) {
        mensagem.value =
          "Sua conta não tem acesso de desenvolvedor. Use uma conta Dev autorizada.";
      } else if (!(erro instanceof ErroApi) || erro.status !== 401) {
        mensagem.value = "Não foi possível consultar sua sessão.";
      }
    } finally {
      consultando.value = false;
    }
  });

  async function entrar() {
    if (enviando.value) return;

    mensagem.value = "";

    if (!email.value.trim() || !senha.value) {
      mensagem.value = "Informe seu e-mail e sua senha.";
      return;
    }

    enviando.value = true;

    try {
      const resposta = await (somenteDev ? entrarComoDev : entrarNaConta)({
        email: email.value.trim(),
        senha: senha.value,
      });

      senha.value = "";

      await receberConta(resposta);
    } catch (erro) {
      console.error("Erro durante o login:", erro);

      mensagem.value =
        erro instanceof ErroApi && [401, 403].includes(erro.status)
          ? erro.message
          : "Não foi possível entrar agora. Tente novamente.";
    } finally {
      enviando.value = false;
    }
  }

  async function sair() {
    enviando.value = true;
    mensagem.value = "";

    try {
      await sairDaConta();
      conta.value = null;
    } catch {
      mensagem.value = "Não foi possível sair. Tente novamente.";
    } finally {
      enviando.value = false;
    }
  }

  return {
    email,
    senha,
    conta,
    enviando,
    consultando,
    mensagem,
    entrar,
    sair,
  };
}
