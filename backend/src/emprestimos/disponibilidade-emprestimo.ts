import { dataHoje } from "./emprestimo.validacao";
import type { Emprestimo } from "./emprestimo.entity";
type Ocupacao = Pick<Emprestimo, "retirada" | "devolucao" | "situacao">;
// Verifica a ocupação por dia, sem somar reservas de períodos diferentes.
export function temExemplarDisponivel(
  exemplares: number,
  inicio: string,
  fim: string,
  ocupacoes: Ocupacao[],
) {
  const data = new Date(inicio + "T12:00:00Z");
  while (data.toISOString().slice(0, 10) <= fim) {
    const dia = data.toISOString().slice(0, 10);
    const ocupados = ocupacoes.filter(
      (item) =>
        (item.situacao === "retirado" && item.devolucao < dataHoje()) ||
        (item.retirada <= dia && item.devolucao >= dia),
    ).length;
    if (ocupados >= exemplares) return false;
    data.setUTCDate(data.getUTCDate() + 1);
  }
  return true;
}
