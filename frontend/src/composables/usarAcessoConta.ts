import { atualizarSessao } from "@/composables/usarSessao";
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
  const somenteAdmin = ref(!somenteDev && rota.query.acesso === "admin");
  const email = ref("");
  const senha = ref("");
  const conta = ref<ContaAutenticada | null>(null);
  const enviando = ref(false);
  const consultando = ref(true);

  const mensagem = ref(
    rota.query.motivo === "indisponivel"
      ? "Não foi possível confirmar seu acesso. Tente novamente."
      : rota.query.motivo === "restrito"
        ? "Entre na sua conta autorizada para continuar."
        : "",
  );

  // Volta à tela interna pedida antes do login; o roteador confere a permissão.
  function telaPedida() {
    const caminho = rota.query.destino;
    if (typeof caminho !== "string" || !/^\/(?!\/)/.test(caminho)) return null;
    return roteador.resolve(caminho).meta.exigeSessao ? caminho : null;
  }

  async function receberConta(resposta: ContaAutenticada | null) {
    if (!resposta) {
      throw new Error("A API não confirmou sua conta.");
    }

    atualizarSessao(resposta);
    if (somenteAdmin.value && resposta.nivelAcesso !== "admin") {
      conta.value = resposta;
      mensagem.value =
        "Sua conta não tem acesso administrativo. Saia para usar outra conta.";
      return;
    }
    if (!somenteDev && resposta.nivelAcesso === "admin") {
      await roteador.replace(telaPedida() ?? { name: "administracao" });
      return;
    }
    if (resposta.perfil === "dev") {
      await roteador.replace({ name: "painel-dev" });
      return;
    }

    if (!somenteDev) {
      await roteador.replace(telaPedida() ?? { name: "feed" });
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
      const dados = {
        email: email.value.trim(),
        senha: senha.value,
      };
      const resposta = await (somenteDev
        ? entrarComoDev(dados)
        : entrarNaConta(dados, somenteAdmin.value));

      senha.value = "";

      await receberConta(resposta);
    } catch (erro) {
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
      atualizarSessao(null);
      mensagem.value = "";
      conta.value = null;
    } catch {
      mensagem.value = "Não foi possível sair. Tente novamente.";
    } finally {
      enviando.value = false;
    }
  }

  return {
    somenteAdmin,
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
