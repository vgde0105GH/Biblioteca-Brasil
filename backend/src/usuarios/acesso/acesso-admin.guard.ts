import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import {
  AcessoSessaoGuard,
  type RequisicaoAutenticada,
} from "./acesso-sessao.guard";
import { obterNivelAcesso } from "./perfil-conta";
// Confere o login e depois se a conta é admin.
@Injectable()
export class AcessoAdminGuard implements CanActivate {
  constructor(private readonly sessao: AcessoSessaoGuard) {}
  async canActivate(contexto: ExecutionContext) {
    await this.sessao.canActivate(contexto);
    const requisicao = contexto
      .switchToHttp()
      .getRequest<RequisicaoAutenticada>();
    if (obterNivelAcesso(requisicao.usuario.categoria) !== "admin")
      throw new ForbiddenException("Acesso exclusivo da administração.");
    return true;
  }
}
