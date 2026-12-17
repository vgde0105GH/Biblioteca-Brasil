export interface Livro {
  isbn?: string | null;
  subtitulo?: string | null;
  autores?: string[] | null;
  idioma?: string | null;
  quantidadePaginas?: number | null;
  unidades?: { bibliotecaId: number; nome: string; quantidade: number }[];
  codigo: string;
  editora: string;
  ano: number;
  exemplares: number;
  descricao: string;
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  capa: string;
  nota?: number;
  leitores?: number;
  comentarios?: number;
}
