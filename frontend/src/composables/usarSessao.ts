import { readonly, shallowRef } from "vue";
import type { ContaAutenticada } from "@/interfaces/conta-autenticada.interface";
// Conta logada, compartilhada entre as telas.
const contaAtual = shallowRef<ContaAutenticada | null>(null);
export function atualizarSessao(conta: ContaAutenticada | null) {
  contaAtual.value = conta;
}
export function usarSessao() {
  return { conta: readonly(contaAtual) };
}
