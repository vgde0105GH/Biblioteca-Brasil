import {
  BadRequestException, ConflictException, Injectable, NotFoundException,
  ServiceUnavailableException, UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { OAuth2Client } from "google-auth-library";
import { timingSafeEqual } from "node:crypto";
import { QueryFailedError, Repository } from "typeorm";
import { Usuario } from "./usuario.entity";
import { UsuariosService } from "./usuarios.service";
import { VinculoGoogle } from "./vinculo-google.entity";

@Injectable()
export class AcessoGoogleService {
  private readonly cliente = new OAuth2Client();

  constructor(
    @InjectRepository(VinculoGoogle) private readonly vinculos: Repository<VinculoGoogle>,
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    private readonly contas: UsuariosService,
  ) {}

  get clientId() {
    const identificador = process.env.GOOGLE_CLIENT_ID?.trim() ?? "";
    return identificador.endsWith(".apps.googleusercontent.com") ? identificador : "";
  }

  private async verificar(credencial: unknown, nonce: string) {
    if (!this.clientId) throw new ServiceUnavailableException("O acesso com Google ainda não está disponível. Entre com e-mail e senha.");
    if (typeof credencial !== "string" || credencial.length > 10000 || !nonce)
      throw new UnauthorizedException("Não foi possível confirmar o acesso com Google. Tente novamente.");
    try {
      const comprovante = await this.cliente.verifyIdToken({ idToken: credencial, audience: this.clientId });
      const perfil = comprovante.getPayload();
      const nonceRecebido = typeof perfil?.nonce === "string" ? perfil.nonce : "";
      if (!perfil?.sub || perfil.sub.length > 255 || !perfil.email || perfil.email_verified !== true ||
          nonceRecebido.length !== nonce.length ||
          !timingSafeEqual(Buffer.from(nonceRecebido), Buffer.from(nonce))) throw new Error("Credencial inválida");
      return { googleId: perfil.sub, email: perfil.email.toLowerCase() };
    } catch {
      throw new UnauthorizedException("Não foi possível confirmar o acesso com Google. Tente novamente.");
    }
  }

  async entrar(credencial: unknown, nonce: string, tokenAnterior: string) {
    const perfil = await this.verificar(credencial, nonce);
    const vinculo = await this.vinculos.findOne({ where: { googleId: perfil.googleId }, relations: { usuario: true } });
    if (!vinculo) throw new NotFoundException("Primeiro, entre com seu e-mail e senha e conecte sua conta Google. Se ainda não tem cadastro, crie sua conta.");
    return this.contas.criarSessao(vinculo.usuario, tokenAnterior);
  }

  async vincular(credencial: unknown, nonce: string, token: string) {
    const sessao = await this.contas.obterUsuarioDaSessao(token);
    const perfil = await this.verificar(credencial, nonce);
    const usuario = await this.usuarios.findOneBy({ id: sessao.id });
    if (!usuario || usuario.email.toLowerCase() !== perfil.email)
      throw new BadRequestException("Escolha a conta Google com o mesmo e-mail do seu cadastro.");
    const existente = await this.vinculos.findOne({ where: [{ googleId: perfil.googleId }, { usuarioId: usuario.id }] });
    if (existente && (existente.googleId !== perfil.googleId || existente.usuarioId !== usuario.id))
      throw new ConflictException("Já existe outra conta Google conectada a este cadastro.");
    try {
      if (!existente) await this.vinculos.insert({ googleId: perfil.googleId, usuarioId: usuario.id });
    } catch (erro) {
      if (erro instanceof QueryFailedError && erro.driverError.code === "ER_DUP_ENTRY")
        throw new ConflictException("Não foi possível conectar essa conta Google.");
      throw erro;
    }
    return { nome: usuario.nome };
  }
}
