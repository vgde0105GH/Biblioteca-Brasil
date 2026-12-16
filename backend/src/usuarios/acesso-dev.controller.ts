import { Throttle } from "@nestjs/throttler";
import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import {
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import type { Request, Response } from "express";
import { AcessoDevGuard, type RequisicaoDev } from "./acesso-dev.guard";
import {
  lerTokenSessao,
  nomeCookieSessao,
  opcoesCookie,
} from "./cookie-sessao";
import { PerfilConta } from "./perfil-conta";
import { ContaAutenticadaDto, LoginUsuarioDto } from "./usuario.dto";
import { DURACAO_SESSAO_MS, UsuariosService } from "./usuarios.service";

@ApiTags("acesso de desenvolvedores")
@Controller("api/desenvolvedores")
export class AcessoDevController {
  constructor(private readonly contas: UsuariosService) {}

  @Post("sessao")
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Entra em uma conta Dev previamente autorizada" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  @ApiForbiddenResponse()
  async entrar(
    @Body() dados: LoginUsuarioDto,
    @Req() requisicao: Request,
    @Res({ passthrough: true }) resposta: Response,
  ) {
    const { token, nome, perfil, nivelAcesso } = await this.contas.entrar(
      dados,
      lerTokenSessao(requisicao),
      PerfilConta.Dev,
    );
    resposta.cookie(nomeCookieSessao, token, {
      ...opcoesCookie,
      secure: process.env.COOKIE_SEGURO === "true" || requisicao.secure,
      maxAge: DURACAO_SESSAO_MS,
    });
    return { nome, perfil, nivelAcesso };
  }

  @Get("sessao")
  @UseGuards(AcessoDevGuard)
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Confirma a sessão e o perfil Dev no banco" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  @ApiForbiddenResponse()
  consultar(@Req() requisicao: RequisicaoDev) {
    return requisicao.contaDev;
  }
}
