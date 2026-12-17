import { AcessoAdminGuard } from "../usuarios/acesso/acesso-admin.guard";
import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { AcessoSessaoGuard } from "../usuarios/acesso/acesso-sessao.guard";
import { AcervoService } from "./acervo.service";
import { CadastroLivroDto } from "./livro.dto";
import { Livro } from "./livro.entity";
@ApiTags("acervo")
@ApiUnauthorizedResponse()
@Controller("api/livros")
export class AcervoController {
  constructor(private readonly acervo: AcervoService) {}
  @Get()
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({ summary: "Lista o acervo cadastrado" })
  @ApiOkResponse({ type: [Livro] })
  listar() {
    return this.acervo.listar();
  }
  @Get(":id")
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({ summary: "Consulta um livro" })
  @ApiOkResponse({ type: Livro })
  consultar(@Param("id", ParseIntPipe) id: number) {
    return this.acervo.consultar(id);
  }
  @Post()
  @UseGuards(AcessoAdminGuard)
  @ApiOperation({ summary: "Admin cadastra um título e seu estoque" })
  @ApiCreatedResponse({ type: Livro })
  @ApiForbiddenResponse()
  cadastrar(@Body() dados: CadastroLivroDto) {
    return this.acervo.cadastrar(dados);
  }
}
