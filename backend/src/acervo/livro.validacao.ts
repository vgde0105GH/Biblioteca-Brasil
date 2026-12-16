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
  if (
    !Number.isInteger(dados?.ano) ||
    dados.ano < 1 ||
    dados.ano > 9999 ||
    !Number.isInteger(dados.exemplares) ||
    dados.exemplares < 1 ||
    dados.exemplares > 10000
  )
    throw new BadRequestException(
      "Informe ano e quantidade de exemplares válidos.",
    );
  return {
    codigo: texto("codigo", 50),
    titulo: texto("titulo", 200),
    autor: texto("autor", 150),
    genero: texto("genero", 100),
    editora: texto("editora", 150),
    ano: dados.ano,
    exemplares: dados.exemplares,
    capa,
    descricao: texto("descricao", 4000, false),
  };
}
