import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import type { Request } from "express";
import { lerTokenSessao } from "./cookie-sessao";
import { PerfilConta } from "./perfil-conta";
import type { ContaAutenticadaDto } from "../usuario.dto";
import { UsuariosService } from "../usuarios.service";

export interface RequisicaoDev extends Request {
  contaDev: ContaAutenticadaDto;
}

// Só deixa passar contas Dev.
@Injectable()
export class AcessoDevGuard implements CanActivate {
  constructor(private readonly contas: UsuariosService) {}

  async canActivate(contexto: ExecutionContext): Promise<boolean> {
    const requisicao = contexto.switchToHttp().getRequest<RequisicaoDev>();
    const conta = await this.contas.consultarSessao(lerTokenSessao(requisicao));
    if (conta.perfil !== PerfilConta.Dev)
      throw new ForbiddenException(
        "Esta área é exclusiva para desenvolvedores.",
      );
    requisicao.contaDev = conta;
    return true;
  }
}
