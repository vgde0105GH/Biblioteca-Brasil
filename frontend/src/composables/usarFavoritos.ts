import { onMounted, onUnmounted, ref } from "vue";
import {
  guardarLeitura,
  listarFavoritos,
  removerLeitura,
  ErroApi,
} from "@/services/api";
import type { Livro } from "@/interfaces/livro.interface";
export type { Livro } from "@/interfaces/livro.interface";
export function usarFavoritos() {
  const favoritos = ref<Livro[]>([]);
  const carregando = ref(true);
  const enviando = ref(false);
  const erro = ref("");
  let ativo = true;
  async function carregar() {
    carregando.value = true;
    erro.value = "";
    try {
      const livros = await listarFavoritos();
      if (ativo) favoritos.value = livros;
    } catch (falha) {
      erro.value =
        falha instanceof ErroApi
          ? falha.message
          : "Não foi possível consultar os favoritos.";
    } finally {
      carregando.value = false;
    }
  }
  function estaNosFavoritos(id: number) {
    return favoritos.value.some((livro) => livro.id === id);
  }
  async function alternarFavorito(livro: Livro) {
    if (enviando.value || carregando.value) return;
    enviando.value = true;
    erro.value = "";
    try {
      if (estaNosFavoritos(livro.id))
        await removerLeitura("favorito", livro.id);
      else await guardarLeitura("favorito", livro.id);
      // Avisa as outras telas que a lista mudou.
      window.dispatchEvent(new Event("favoritos-alterados"));
    } catch (falha) {
      erro.value =
        falha instanceof ErroApi
          ? falha.message
          : "Não foi possível atualizar seus favoritos.";
    } finally {
      enviando.value = false;
    }
  }
  onMounted(() => {
    void carregar();
    window.addEventListener("favoritos-alterados", carregar);
  });
  onUnmounted(() => {
    ativo = false;
    window.removeEventListener("favoritos-alterados", carregar);
  });
  return {
    favoritos,
    carregando,
    enviando,
    erro,
    carregar,
    estaNosFavoritos,
    alternarFavorito,
  };
}
