import type { Livro } from "./livro.interface";
export interface Biblioteca {
  id: number;
  identificador: string;
  nome: string;
  ativa: boolean;
}
export interface PaginaResultados<T> {
  itens: T[];
  pagina: number;
  paginas: number;
  total: number;
}
export type ConservacaoExemplar = "novo" | "bom" | "regular" | "danificado";
export interface Exemplar {
  id: number;
  codigoPatrimonio: string;
  andar: number;
  estante: number;
  prateleira: number;
  estadoConservacao: ConservacaoExemplar;
  situacao: "disponivel" | "reservado" | "emprestado" | "manutencao";
  observacao: string;
  acervoLivro: { id: number; livro: Livro; biblioteca: Biblioteca };
}
export interface CadastroExemplares {
  bibliotecaId: number;
  livroId: number;
  codigosPatrimonio: string[];
  andar: number;
  estante: number;
  prateleira: number;
  estadoConservacao: ConservacaoExemplar;
  observacao: string;
}
export interface ConservacaoExemplarDados {
  situacao: "disponivel" | "manutencao";
  estadoConservacao: ConservacaoExemplar;
  observacao: string;
}
export interface ResumoAdministracao {
  usuarios: number;
  livros: number;
  exemplares: number;
  bibliotecas: number;
  solicitacoes: number;
  retirados: number;
  atrasados: number;
  manutencao: number;
}
export interface LeitorAdministracao {
  podeAlterarAcesso: boolean;
  id: number;
  nome: string;
  email: string;
  nivelAcesso: "admin" | "user";
}
export function paginaVazia<T>(): PaginaResultados<T> {
  return { itens: [], pagina: 1, paginas: 1, total: 0 };
}
