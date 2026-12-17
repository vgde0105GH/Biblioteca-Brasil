import {
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Put,
  Req,
  UseGuards,
} from "@nestjs/common";
import {
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import { Livro } from "../acervo/livro.entity";
import {
  AcessoSessaoGuard,
  type RequisicaoAutenticada,
} from "../usuarios/acesso/acesso-sessao.guard";
import { LeiturasService } from "./leituras.service";
@ApiTags("listas do leitor")
@ApiUnauthorizedResponse()
@UseGuards(AcessoSessaoGuard)
@Controller("api/leituras")
export class LeiturasController {
  constructor(private readonly leituras: LeiturasService) {}
  @Get(":tipo")
  @Header("Cache-Control", "no-store")
  @ApiOperation({ summary: "Lista os próprios favoritos ou livros lidos" })
  @ApiOkResponse({ type: [Livro] })
  listar(
    @Req() requisicao: RequisicaoAutenticada,
    @Param("tipo") tipo: string,
  ) {
    return this.leituras.listar(requisicao.usuario.id, tipo);
  }
  @Put(":tipo/:livroId")
  @HttpCode(204)
  @ApiOperation({ summary: "Inclui livro na própria lista" })
  @ApiNoContentResponse()
  guardar(
    @Req() requisicao: RequisicaoAutenticada,
    @Param("tipo") tipo: string,
    @Param("livroId", ParseIntPipe) livroId: number,
  ) {
    return this.leituras.guardar(requisicao.usuario.id, livroId, tipo);
  }
  @Delete(":tipo/:livroId")
  @HttpCode(204)
  @ApiOperation({ summary: "Remove livro da própria lista" })
  @ApiNoContentResponse()
  remover(
    @Req() requisicao: RequisicaoAutenticada,
    @Param("tipo") tipo: string,
    @Param("livroId", ParseIntPipe) livroId: number,
  ) {
    return this.leituras.remover(requisicao.usuario.id, livroId, tipo);
  }
}
