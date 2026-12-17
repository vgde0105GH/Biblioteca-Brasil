import {
  Body,
  Controller,
  Get,
  Header,
  Patch,
  Req,
  UseGuards,
} from "@nestjs/common";
import {
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import {
  AcessoSessaoGuard,
  type RequisicaoAutenticada,
} from "../acesso/acesso-sessao.guard";
import { AtualizarPerfilDto, PerfilUsuarioDto } from "./perfil-usuario.dto";
import { PerfilUsuarioService } from "./perfil-usuario.service";

@ApiTags("perfil do leitor")
@ApiUnauthorizedResponse()
@UseGuards(AcessoSessaoGuard)
@Controller("api/perfil")
export class PerfilUsuarioController {
  constructor(private readonly perfis: PerfilUsuarioService) {}
  @Get()
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Consulta somente o próprio perfil" })
  @ApiOkResponse({ type: PerfilUsuarioDto })
  consultar(@Req() requisicao: RequisicaoAutenticada) {
    return this.perfis.consultar(requisicao.usuario.id);
  }
  @Patch()
  @Header("Cache-Control", "no-store")
  @ApiOperation({
    summary: "Atualiza somente nome, bio e descrição da própria conta",
  })
  @ApiOkResponse({ type: PerfilUsuarioDto })
  atualizar(
    @Req() requisicao: RequisicaoAutenticada,
    @Body() dados: AtualizarPerfilDto,
  ) {
    return this.perfis.atualizar(requisicao.usuario.id, dados);
  }
}
