export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  capa: string;
  nota?: number;
  leitores?: number;
  comentarios?: number;
}
