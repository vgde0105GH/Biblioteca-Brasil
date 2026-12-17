import { onMounted, ref, shallowRef } from "vue";
import { ErroApi } from "@/services/api";
export function usarConsultaApi<T>(consultar: () => Promise<T>, inicial: T) {
  const dados = shallowRef<T>(inicial);
  const carregando = ref(true);
  const erro = ref("");
  let sequencia = 0;
  async function carregar() {
    const atual = ++sequencia;
    carregando.value = true;
    erro.value = "";
    try {
      const resultado = await consultar();
      if (atual === sequencia) dados.value = resultado;
    } catch (falha) {
      if (atual === sequencia)
        erro.value =
          falha instanceof ErroApi
            ? falha.message
            : "Não foi possível carregar os dados. Tente novamente.";
    } finally {
      if (atual === sequencia) carregando.value = false;
    }
  }
  onMounted(carregar);
  return { dados, carregando, erro, carregar };
}
