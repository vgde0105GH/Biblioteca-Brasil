import { ref, watch } from 'vue'

export interface Livro {
  id: number
  titulo: string
  autor: string
  genero: string
  capa: string
}

const salvos = localStorage.getItem('biblioteca_favoritos')
const favoritos = ref<Livro[]>(salvos ? JSON.parse(salvos) : [])

watch(
  favoritos,
  (novaLista: Livro[]) => {
    localStorage.setItem('biblioteca_favoritos', JSON.stringify(novaLista))
  },
  { deep: true }
)

export function useFavoritos() {
  function isFavorito(id: number): boolean {
    return favoritos.value.some((item: Livro) => item.id === id)
  }

  function alternarFavorito(livro: Livro) {
    const index = favoritos.value.findIndex((item: Livro) => item.id === livro.id)
    if (index === -1) {
      favoritos.value.push(livro)
    } else {
      favoritos.value.splice(index, 1)
    }
  }

  return {
    favoritos,
    isFavorito,
    alternarFavorito
  }
}
