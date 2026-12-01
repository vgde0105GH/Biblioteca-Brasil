import { Body, Controller, ForbiddenException, Get, Header, HttpCode, Post, Req, Res } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from "@nestjs/swagger";
import { randomBytes } from "node:crypto";
import type { Request, Response } from "express";
import { AcessoGoogleService } from "./acesso-google.service";
import { lerTokenSessao, nomeCookieSessao, opcoesCookie } from "./cookie-sessao";
import { DURACAO_SESSAO_MS } from "./usuarios.service";
import { ContaAutenticadaDto, CredencialGoogleDto } from "./usuario.dto";

const nomeCookieGoogle = "biblioteca_google_nonce";

@ApiTags("acesso com Google")
@Controller("api/usuarios/google")
export class AcessoGoogleController {
  constructor(private readonly google: AcessoGoogleService) {}

  @Get("configuracao")
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Obtém o ID público do Google e um desafio temporário de acesso" })
  configuracao(@Req() requisicao: Request, @Res({ passthrough: true }) resposta: Response) {
    const clientId = this.google.clientId;
    const nonce = clientId ? randomBytes(32).toString("hex") : "";
    if (nonce) resposta.cookie(nomeCookieGoogle, nonce, { ...opcoesCookie, secure: requisicao.secure, maxAge: 5 * 60 * 1000 });
    return { clientId, nonce };
  }

  private consumirNonce(requisicao: Request, resposta: Response) {
    if (requisicao.headers.origin !== "http://localhost:3000") throw new ForbiddenException("Origem não autorizada.");
    const cookie = requisicao.headers.cookie?.split(";").map(parte => parte.trim()).find(parte => parte.startsWith(nomeCookieGoogle + "="));
    const nonce = cookie?.slice(nomeCookieGoogle.length + 1) ?? "";
    resposta.clearCookie(nomeCookieGoogle, { ...opcoesCookie, secure: requisicao.secure });
    return /^[a-f0-9]{64}$/.test(nonce) ? nonce : "";
  }

  @Post("sessao")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Entra usando uma conta Google previamente conectada" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  async entrar(@Body() dados: CredencialGoogleDto, @Req() requisicao: Request, @Res({ passthrough: true }) resposta: Response) {
    const nonce = this.consumirNonce(requisicao, resposta);
    const { token, nome } = await this.google.entrar(dados?.credencial, nonce, lerTokenSessao(requisicao));
    resposta.cookie(nomeCookieSessao, token, { ...opcoesCookie, secure: requisicao.secure, maxAge: DURACAO_SESSAO_MS });
    return { nome };
  }

  @Post("vinculo")
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Conecta o Google após entrar com a senha da biblioteca" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  vincular(@Body() dados: CredencialGoogleDto, @Req() requisicao: Request, @Res({ passthrough: true }) resposta: Response) {
    return this.google.vincular(dados?.credencial, this.consumirNonce(requisicao, resposta), lerTokenSessao(requisicao));
  }
}
