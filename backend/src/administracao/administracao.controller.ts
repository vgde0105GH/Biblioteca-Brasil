import { Controller, Get, Header, Query, UseGuards } from "@nestjs/common";
import {
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AcessoAdminGuard } from "../usuarios/acesso-admin.guard";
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
  listar(@Query("pagina") pagina = "1", @Query("pesquisa") pesquisa = "") {
    return this.administracao.listarUsuarios(pagina, pesquisa);
  }
}
