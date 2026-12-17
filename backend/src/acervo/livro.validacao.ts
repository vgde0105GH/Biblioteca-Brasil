import { BadRequestException } from "@nestjs/common";
import { CadastroLivroDto } from "./livro.dto";
export function validarLivro(dados: CadastroLivroDto) {
  function texto(
    campo: keyof CadastroLivroDto,
    limite: number,
    obrigatorio = true,
  ) {
    const valor =
      typeof dados?.[campo] === "string" ? String(dados[campo]).trim() : "";
    if ((obrigatorio && !valor) || valor.length > limite)
      throw new BadRequestException(
        `Confira o campo ${campo}: máximo de ${limite} caracteres.`,
      );
    return valor;
  }
  const capa = texto("capa", 1000, false);
  if (capa) {
    try {
      if (new URL(capa).protocol !== "https:") throw Error();
    } catch {
      throw new BadRequestException(
        "A capa deve usar um endereço HTTPS válido.",
      );
    }
  }
  const autor = texto("autor", 150);
  const autores =
    dados?.autores === undefined
      ? autor
          .split(",")
          .map((nome) => nome.trim())
          .filter(Boolean)
      : dados.autores;
  if (
    !Array.isArray(autores) ||
    !autores.length ||
    autores.length > 20 ||
    autores.some(
      (nome) => typeof nome !== "string" || !nome.trim() || nome.length > 150,
    ) ||
    autores.join(", ").length > 150
  )
    throw new BadRequestException(
      "Informe os autores com até 150 caracteres no total.",
    );
  const isbn = texto("isbn", 20, false).replace(/[\s-]/g, "").toUpperCase();
  if (isbn && !/^(\d{13}|\d{9}[\dX])$/.test(isbn))
    throw new BadRequestException(
      "Informe ISBN de 10 ou 13 caracteres, ou deixe vazio.",
    );
  const quantidadePaginas = dados?.quantidadePaginas ?? null;
  if (
    quantidadePaginas !== null &&
    (!Number.isInteger(quantidadePaginas) ||
      quantidadePaginas < 1 ||
      quantidadePaginas > 65535)
  )
    throw new BadRequestException("Quantidade de páginas inválida.");
  if (!Number.isInteger(dados?.ano) || dados.ano < 1 || dados.ano > 9999)
    throw new BadRequestException("Informe um ano de publicação válido.");
  return {
    codigo: texto("codigo", 50),
    titulo: texto("titulo", 255),
    autor: autores.map((nome) => nome.trim()).join(", "),
    autores: autores.map((nome) => nome.trim()),
    genero: texto("genero", 100),
    editora: texto("editora", 150),
    ano: dados.ano,
    capa,
    descricao: texto("descricao", 4000, false),
    isbn: isbn || null,
    subtitulo: texto("subtitulo", 255, false) || null,
    idioma: texto("idioma", 10, false) || null,
    quantidadePaginas,
    exemplares: 0,
  };
}
