import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import type { Request } from "express";
import { UsuariosService } from "./usuarios.service";
import { lerTokenSessao } from "./cookie-sessao";
import { Usuario } from "./usuario.entity";

export interface RequisicaoAutenticada extends Request {
  usuario: Usuario;
}

@Injectable()
export class AcessoSessaoGuard implements CanActivate {
  constructor(private readonly contas: UsuariosService) {}
  async canActivate(contexto: ExecutionContext) {
    const requisicao = contexto
      .switchToHttp()
      .getRequest<RequisicaoAutenticada>();
    if (
      !["GET", "HEAD", "OPTIONS"].includes(requisicao.method) &&
      requisicao.headers.origin &&
      requisicao.headers.origin !== "http://localhost:3000"
    ) {
      throw new ForbiddenException("Origem da solicitação não autorizada.");
    }
    requisicao.usuario = await this.contas.obterUsuarioDaSessao(
      lerTokenSessao(requisicao),
    );
    return true;
  }
}
