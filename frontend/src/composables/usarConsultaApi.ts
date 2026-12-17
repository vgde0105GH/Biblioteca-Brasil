import { onMounted, ref, shallowRef } from "vue";
import { ErroApi } from "@/services/api";
// Cuida do carregando, do erro e dos dados de uma consulta.
export function usarConsultaApi<T>(consultar: () => Promise<T>, inicial: T) {
  const dados = shallowRef<T>(inicial);
  const carregando = ref(true);
  const erro = ref("");
  // Serve para ignorar a resposta de uma consulta antiga.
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
