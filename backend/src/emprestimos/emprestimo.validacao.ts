import { BadRequestException } from "@nestjs/common";
import { SolicitarEmprestimoDto } from "./emprestimo.dto";
import { DIAS_MAXIMOS_LEITURA } from "./regras-emprestimo";

// Data de hoje no horário de São Paulo (AAAA-MM-DD).
export function dataHoje() {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  function parte(tipo: string) {
    return partes.find((item) => item.type === tipo)?.value;
  }
  return `${parte("year")}-${parte("month")}-${parte("day")}`;
}
// Reserva vencida não conta no limite; livro retirado sempre conta.
export function contaNoLimite(
  registro: { situacao: string; devolucao: string },
  hoje: string,
) {
  return (
    registro.situacao === "retirado" ||
    (registro.situacao === "solicitado" && registro.devolucao >= hoje)
  );
}
export function validarSolicitacao(dados: SolicitarEmprestimoDto) {
  if (!Number.isSafeInteger(dados?.bibliotecaId) || dados.bibliotecaId < 1)
    throw new BadRequestException("Selecione a biblioteca de retirada.");
  const nomeContato =
    typeof dados?.nomeContato === "string" ? dados.nomeContato.trim() : "";
  const telefoneContato =
    typeof dados?.telefoneContato === "string"
      ? dados.telefoneContato.replace(/\D/g, "")
      : "";
  if (
    !Number.isSafeInteger(dados?.livroId) ||
    dados.livroId < 1 ||
    !nomeContato ||
    nomeContato.length > 150 ||
    !/^\d{10,11}$/.test(telefoneContato)
  )
    throw new BadRequestException(
      "Confira o livro, o nome completo e o telefone com DDD.",
    );
  if (!dados || !/^\d{4}-\d{2}-\d{2}$/.test(dados.retirada))
    throw new BadRequestException("Informe uma data de retirada válida.");
  const inicio = new Date(dados.retirada + "T12:00:00Z");
  if (
    !Number.isFinite(inicio.getTime()) ||
    inicio.toISOString().slice(0, 10) !== dados.retirada ||
    dados.retirada < dataHoje()
  )
    throw new BadRequestException(
      "A retirada deve ser hoje ou em uma data futura válida.",
    );
  if (
    !Number.isInteger(dados.dias) ||
    dados.dias < 1 ||
    dados.dias > DIAS_MAXIMOS_LEITURA
  )
    throw new BadRequestException(
      `O período de leitura deve ser de 1 a ${DIAS_MAXIMOS_LEITURA} dias.`,
    );
  if (dados.regrasAceitas !== true)
    throw new BadRequestException(
      "Confirme a leitura das regras de empréstimo.",
    );
  inicio.setUTCDate(inicio.getUTCDate() + dados.dias);
  return {
    livroId: dados.livroId,
    nomeContato,
    telefoneContato,
    retirada: dados.retirada,
    devolucao: inicio.toISOString().slice(0, 10),
  };
}
