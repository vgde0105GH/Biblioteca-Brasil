import { Throttle } from "@nestjs/throttler";
import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Post,
  Query,
  Req,
  Res,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import type { Request, Response } from "express";
import {
  CadastroUsuarioDto,
  ContaCriadaDto,
  LoginUsuarioDto,
  ContaAutenticadaDto,
} from "./usuario.dto";
import { DURACAO_SESSAO_MS, UsuariosService } from "./usuarios.service";
import {
  lerTokenSessao,
  nomeCookieSessao,
  opcoesCookie,
} from "./cookie-sessao";

@ApiTags("contas de usuários")
@Controller("api/usuarios")
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: "Cadastra um leitor individual com endereço" })
  @ApiCreatedResponse({ type: ContaCriadaDto })
  @ApiBadRequestResponse()
  @ApiConflictResponse({ description: "CPF ou e-mail já cadastrado" })
  cadastrar(@Body() dados: CadastroUsuarioDto) {
    return this.usuariosService.cadastrar(dados);
  }

  @Post("sessao")
  @Throttle({ default: { limit: 10, ttl: 60000 } })
  @HttpCode(200)
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Entra na conta" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  async entrar(
    @Query("acesso") acesso: string,
    @Body() dados: LoginUsuarioDto,
    @Req() requisicao: Request,
    @Res({ passthrough: true }) resposta: Response,
  ) {
    const { token, nome, perfil, nivelAcesso } =
      await this.usuariosService.entrar(
        dados,
        lerTokenSessao(requisicao),
        acesso === "admin" ? "administracao" : undefined,
      );
    resposta.cookie(nomeCookieSessao, token, {
      ...opcoesCookie,
      secure: process.env.COOKIE_SEGURO === "true" || requisicao.secure,
      maxAge: DURACAO_SESSAO_MS,
    });
    return { nome, perfil, nivelAcesso };
  }

  @Get("sessao")
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Consulta a sessão atual" })
  @ApiOkResponse({ type: ContaAutenticadaDto })
  @ApiUnauthorizedResponse()
  consultar(@Req() requisicao: Request) {
    return this.usuariosService.consultarSessao(lerTokenSessao(requisicao));
  }

  @Delete("sessao")
  @HttpCode(204)
  @ApiOperation({ summary: "Encerra a sessão atual" })
  @ApiNoContentResponse()
  async sair(
    @Req() requisicao: Request,
    @Res({ passthrough: true }) resposta: Response,
  ) {
    await this.usuariosService.sair(lerTokenSessao(requisicao));
    resposta.clearCookie(nomeCookieSessao, {
      ...opcoesCookie,
      secure: process.env.COOKIE_SEGURO === "true" || requisicao.secure,
    });
  }
}
