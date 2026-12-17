import { ref } from "vue";
import { usarConsultaApi } from "./usarConsultaApi";
import {
  listarEmprestimos,
  cancelarEmprestimo,
  atualizarSituacaoEmprestimo,
  ErroApi,
} from "@/services/api";
import type { SituacaoEmprestimo } from "@/interfaces/emprestimo.interface";
export function usarEmprestimos() {
  const consulta = usarConsultaApi(listarEmprestimos, []);
  const enviando = ref(false);
  const mensagem = ref("");
  async function atualizar(id: number, situacao?: SituacaoEmprestimo) {
    if (enviando.value) return;
    enviando.value = true;
    mensagem.value = "";
    try {
      if (situacao) await atualizarSituacaoEmprestimo(id, situacao);
      else await cancelarEmprestimo(id);
      await consulta.carregar();
      mensagem.value = "Empréstimo atualizado.";
    } catch (falha) {
      mensagem.value =
        falha instanceof ErroApi
          ? falha.message
          : "Não foi possível atualizar. Tente novamente.";
    } finally {
      enviando.value = false;
    }
  }
  return { ...consulta, enviando, mensagem, atualizar };
}
