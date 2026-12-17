import type { Livro } from "./livro.interface";
export type SituacaoEmprestimo =
  "solicitado" | "retirado" | "devolvido" | "cancelado";
export interface Emprestimo {
  unidade?: string | null;
  codigoPatrimonio?: string | null;
  id: number;
  livro: Livro;
  retirada: string;
  devolucao: string;
  situacao: SituacaoEmprestimo;
  nomeContato: string;
  telefoneContato: string;
}
export interface SolicitacaoEmprestimo {
  bibliotecaId: number;
  livroId: number;
  nomeContato: string;
  telefoneContato: string;
  retirada: string;
  dias: number;
  regrasAceitas: boolean;
}
export const nomesSituacoes: Record<SituacaoEmprestimo, string> = {
  solicitado: "Aguardando retirada",
  retirado: "Em leitura",
  devolvido: "Devolvido",
  cancelado: "Cancelado",
};
