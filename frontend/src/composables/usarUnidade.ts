import { computed, readonly, ref, shallowRef } from "vue";
import { listarBibliotecas, ErroApi } from "@/services/api";
import type { Biblioteca } from "@/interfaces/inventario.interface";
import type { Livro } from "@/interfaces/livro.interface";

// A escolha é compartilhada entre as telas e lembrada neste navegador.
const chave = "biblioteca-unidade";
const bibliotecas = shallowRef<Biblioteca[]>([]);
const escolhida = ref(lerEscolha());
const erro = ref("");

function lerEscolha() {
  try {
    return localStorage.getItem(chave) ?? "";
  } catch {
    return "";
  }
}

// Uma unidade desativada deixa de existir na lista e volta para "Todas".
const unidadeAtual = computed(
  () =>
    bibliotecas.value.find((item) => item.identificador === escolhida.value) ??
    null,
);

function escolherUnidade(identificador: string) {
  escolhida.value = identificador;
  try {
    localStorage.setItem(chave, identificador);
  } catch {
    // Sem armazenamento, a escolha vale até a página ser recarregada.
  }
}

async function carregarUnidades() {
  erro.value = "";
  try {
    bibliotecas.value = await listarBibliotecas();
  } catch (falha) {
    erro.value =
      falha instanceof ErroApi && falha.message
        ? falha.message
        : "Não foi possível carregar as unidades.";
  }
}

function pertenceUnidade(livro: Livro) {
  const unidade = unidadeAtual.value;
  return (
    !unidade ||
    !!livro.unidades?.some((item) => item.bibliotecaId === unidade.id)
  );
}

export function usarUnidade() {
  return {
    bibliotecas,
    unidadeAtual,
    escolhida: readonly(escolhida),
    erro,
    escolherUnidade,
    carregarUnidades,
    pertenceUnidade,
  };
}
