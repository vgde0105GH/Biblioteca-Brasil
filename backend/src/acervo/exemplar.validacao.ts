import { BadRequestException } from "@nestjs/common";
import { CadastroExemplaresDto, ManutencaoExemplarDto } from "./exemplar.dto";
export function validarConservacao(
  dados: ManutencaoExemplarDto | CadastroExemplaresDto,
) {
  if (
    !["novo", "bom", "regular", "danificado"].includes(dados?.estadoConservacao)
  )
    throw new BadRequestException("Estado de conservação inválido.");
  const observacao =
    typeof dados?.observacao === "string" ? dados.observacao.trim() : "";
  if (observacao.length > 2000)
    throw new BadRequestException("Use até 2.000 caracteres na observação.");
  return { estadoConservacao: dados.estadoConservacao, observacao };
}
export function validarExemplares(dados: CadastroExemplaresDto) {
  const conservacao = validarConservacao(dados);
  if (
    !Number.isSafeInteger(dados?.livroId) ||
    dados.livroId < 1 ||
    !Number.isSafeInteger(dados.bibliotecaId) ||
    dados.bibliotecaId < 1
  )
    throw new BadRequestException("Selecione livro e biblioteca válidos.");
  for (const [valor, minimo] of [
    [dados.andar, 0],
    [dados.estante, 1],
    [dados.prateleira, 1],
  ])
    if (!Number.isInteger(valor) || valor < minimo || valor > 65535)
      throw new BadRequestException("Confira andar, estante e prateleira.");
  if (
    !Array.isArray(dados.codigosPatrimonio) ||
    !dados.codigosPatrimonio.length ||
    dados.codigosPatrimonio.length > 50
  )
    throw new BadRequestException(
      "Informe de 1 a 50 códigos de patrimônio, um por exemplar.",
    );
  const codigos = dados.codigosPatrimonio.map((codigo) =>
    typeof codigo === "string" ? codigo.trim() : "",
  );
  if (
    codigos.some((codigo) => !codigo || codigo.length > 50) ||
    new Set(codigos.map((codigo) => codigo.toLowerCase())).size !==
      codigos.length
  )
    throw new BadRequestException(
      "Códigos de patrimônio devem ser únicos, preenchidos e ter até 50 caracteres.",
    );
  return {
    ...conservacao,
    bibliotecaId: dados.bibliotecaId,
    livroId: dados.livroId,
    codigos,
    andar: dados.andar,
    estante: dados.estante,
    prateleira: dados.prateleira,
  };
}
