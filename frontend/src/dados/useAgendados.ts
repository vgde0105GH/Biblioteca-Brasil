import { ref, watch } from 'vue'

export interface LivroAgendado {
  id: number
  titulo: string
  autor: string
  genero: string
  capa: string
  dataRetirada: string
  local: string
}

const salvos = localStorage.getItem('biblioteca_agendados')
const agendados = ref<LivroAgendado[]>(salvos ? JSON.parse(salvos) : [])

watch(
  agendados,
  (novaLista: LivroAgendado[]) => {
    localStorage.setItem('biblioteca_agendados', JSON.stringify(novaLista))
  },
  { deep: true }
)

export function useAgendados() {
  function isAgendado(id: number): boolean {
    return agendados.value.some((item: LivroAgendado) => item.id === id)
  }

  function agendarLivro(livro: Omit<LivroAgendado, 'dataRetirada' | 'local'>, dataRetirada: string) {
    const existe = agendados.value.some((item: LivroAgendado) => item.id === livro.id)
    if (!existe) {
      agendados.value.push({
        ...livro,
        dataRetirada,
        local: 'Balcão Principal'
      })
    }
  }

  function atualizarData(id: number, novaData: string) {
    const item = agendados.value.find((l: LivroAgendado) => l.id === id)
    if (item) {
      item.dataRetirada = novaData
    }
  }

  function cancelarAgendamento(id: number) {
    const index = agendados.value.findIndex((item: LivroAgendado) => item.id === id)
    if (index !== -1) {
      agendados.value.splice(index, 1)
    }
  }

  return {
    agendados,
    isAgendado,
    agendarLivro,
    atualizarData,
    cancelarAgendamento
  }
}
