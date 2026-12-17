import type { BibliotecaResumo } from "@/interfaces/biblioteca-resumo.interface";

// Informações institucionais fornecidas para a página inicial.
export const bibliotecas: BibliotecaResumo[] = [
  {
    identificador: "porto-alegre",
    nome: "Porto Alegre",
    estantes: 50,
    livros: 7500,
    titulos: 2500,
  },
  {
    identificador: "santa-cruz",
    nome: "Santa Cruz",
    estantes: 16,
    livros: 2400,
    titulos: 1200,
  },
  {
    identificador: "curitiba",
    nome: "Curitiba",
    estantes: 64,
    livros: 9600,
    titulos: 3200,
  },
];
