import { onMounted, ref } from "vue";
export function usarListaLocal<T>(chave: string) {
  const itens = ref<T[]>([]);
  onMounted(() => {
    try {
      const lista = JSON.parse(localStorage.getItem(chave) ?? "[]");
      itens.value = Array.isArray(lista) ? lista : [];
    } catch {
      itens.value = [];
    }
  });
  return itens;
}
