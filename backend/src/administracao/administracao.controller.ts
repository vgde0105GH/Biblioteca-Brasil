import {
  Body,
  Controller,
  Get,
  Header,
  Query,
  UseGuards,
  Req,
  Param,
  ParseIntPipe,
  Patch,
  HttpCode,
} from "@nestjs/common";
import type { RequisicaoAutenticada } from "../usuarios/acesso/acesso-sessao.guard";
import { AlterarAcessoDto } from "./alterar-acesso.dto";
import {
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AcessoAdminGuard } from "../usuarios/acesso/acesso-admin.guard";
import { AdministracaoService } from "./administracao.service";
@ApiTags("administração")
@ApiUnauthorizedResponse()
@ApiForbiddenResponse()
@UseGuards(AcessoAdminGuard)
@Controller("api/administracao")
export class AdministracaoController {
  constructor(private readonly administracao: AdministracaoService) {}
  @Get("resumo")
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Admin monitora os totais reais do sistema" })
  @ApiOkResponse()
  resumir() {
    return this.administracao.resumir();
  }
  @Get("usuarios")
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Admin consulta contatos mínimos com paginação" })
  @ApiOkResponse()
  listar(
    @Req() requisicao: RequisicaoAutenticada,
    @Query("pagina") pagina = "1",
    @Query("pesquisa") pesquisa = "",
  ) {
    return this.administracao.listarUsuarios(
      requisicao.usuario.id,
      pagina,
      pesquisa,
    );
  }

  @Patch("usuarios/:id/acesso")
  @HttpCode(204)
  @ApiOperation({
    summary: "Concede ou retira acesso administrativo de outra conta",
  })
  alterar(
    @Req() requisicao: RequisicaoAutenticada,
    @Param("id", ParseIntPipe) id: number,
    @Body() dados: AlterarAcessoDto,
  ) {
    return this.administracao.alterarAcesso(
      requisicao.usuario.id,
      id,
      dados?.administrador,
    );
  }
}
