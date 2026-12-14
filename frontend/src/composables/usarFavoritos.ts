import { ref, watch } from "vue";
import type { Livro } from "@/interfaces/livro.interface";
export type { Livro } from "@/interfaces/livro.interface";
function lerFavoritos(): Livro[] {
  try {
    const lista = JSON.parse(
      localStorage.getItem("biblioteca_favoritos") ?? "[]",
    );
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}
const favoritos = ref<Livro[]>(lerFavoritos());
watch(
  favoritos,
  (lista) => {
    try {
      localStorage.setItem("biblioteca_favoritos", JSON.stringify(lista));
    } catch {
      /* A lista permanece disponível nesta sessão do navegador. */
    }
  },
  { deep: true },
);
export function usarFavoritos() {
  function estaNosFavoritos(id: number) {
    return favoritos.value.some((item) => item.id === id);
  }
  function alternarFavorito(livro: Livro) {
    const indice = favoritos.value.findIndex((item) => item.id === livro.id);
    if (indice === -1) favoritos.value.push(livro);
    else favoritos.value.splice(indice, 1);
  }
  return { favoritos, estaNosFavoritos, alternarFavorito };
}
