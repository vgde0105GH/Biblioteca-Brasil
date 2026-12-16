import { ArgumentsHost, Catch, ExceptionFilter } from "@nestjs/common";
import { QueryFailedError } from "typeorm";
import type { Response } from "express";
// Evita registrar SQL e parâmetros pessoais quando o banco rejeita uma operação.
@Catch(QueryFailedError)
export class ErroBancoFilter implements ExceptionFilter {
  catch(_erro: QueryFailedError, contexto: ArgumentsHost) {
    contexto
      .switchToHttp()
      .getResponse<Response>()
      .status(503)
      .json({
        statusCode: 503,
        message:
          "Não foi possível acessar os dados. Tente novamente ou avise a equipe da biblioteca.",
      });
  }
}
