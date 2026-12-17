import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { AcessoAdminGuard } from "../usuarios/acesso/acesso-admin.guard";
import { CadastroExemplaresDto, ManutencaoExemplarDto } from "./exemplar.dto";
import { ExemplaresService } from "./exemplares.service";
import { Exemplar } from "./exemplar.entity";
@ApiTags("inventário de exemplares")
@UseGuards(AcessoAdminGuard)
@Controller("api/exemplares")
export class ExemplaresController {
  constructor(private readonly exemplares: ExemplaresService) {}
  @Get()
  @Header("Cache-Control", "no-store")
  @ApiOperation({
    summary: "Admin consulta inventário com pesquisa, unidade e paginação",
  })
  @ApiOkResponse()
  listar(
    @Query("pagina") pagina = "1",
    @Query("pesquisa") pesquisa = "",
    @Query("bibliotecaId") bibliotecaId?: string,
  ) {
    return this.exemplares.listar(
      Number(pagina),
      pesquisa,
      bibliotecaId ? Number(bibliotecaId) : undefined,
    );
  }
  @Post()
  @ApiOperation({
    summary: "Admin registra exemplares físicos com patrimônio único",
  })
  @ApiCreatedResponse({ type: [Exemplar] })
  cadastrar(@Body() dados: CadastroExemplaresDto) {
    return this.exemplares.cadastrar(dados);
  }
  @Patch(":id")
  @HttpCode(204)
  @ApiOperation({
    summary:
      "Admin atualiza conservação ou manutenção sem retirar exemplar em uso",
  })
  @ApiNoContentResponse()
  atualizar(
    @Param("id", ParseIntPipe) id: number,
    @Body() dados: ManutencaoExemplarDto,
  ) {
    return this.exemplares.atualizar(id, dados);
  }
}
