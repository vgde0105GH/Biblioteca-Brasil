import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AcessoAdminGuard } from "../usuarios/acesso/acesso-admin.guard";
import { AcessoSessaoGuard } from "../usuarios/acesso/acesso-sessao.guard";
import { Biblioteca } from "./biblioteca.entity";
import { CadastroBibliotecaDto } from "./biblioteca.dto";
import { BibliotecasService } from "./bibliotecas.service";
@ApiTags("bibliotecas")
@ApiUnauthorizedResponse()
@Controller("api/bibliotecas")
export class BibliotecasController {
  constructor(private readonly bibliotecas: BibliotecasService) {}
  @Get()
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({ summary: "Lista unidades ativas para retirada" })
  @ApiOkResponse({ type: [Biblioteca] })
  listar() {
    return this.bibliotecas.listar();
  }
  @Post()
  @UseGuards(AcessoAdminGuard)
  @ApiOperation({ summary: "Admin cadastra uma unidade" })
  @ApiCreatedResponse({ type: Biblioteca })
  @ApiForbiddenResponse()
  cadastrar(@Body() dados: CadastroBibliotecaDto) {
    return this.bibliotecas.cadastrar(dados);
  }
}
