// Quantidade de itens por página em todas as listas da administração.
export const ITENS_POR_PAGINA = 40;

export function paginaValida(pagina: number) {
  return Number.isSafeInteger(pagina) && pagina >= 1 && pagina <= 100000;
}

export function itensAnteriores(pagina: number) {
  return (pagina - 1) * ITENS_POR_PAGINA;
}

export function montarPagina<T>(itens: T[], total: number, pagina: number) {
  return {
    itens,
    total,
    pagina,
    paginas: Math.max(1, Math.ceil(total / ITENS_POR_PAGINA)),
  };
}
