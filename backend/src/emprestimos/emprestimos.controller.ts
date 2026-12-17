import { AcessoAdminGuard } from "../usuarios/acesso/acesso-admin.guard";
import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  Query,
  UseGuards,
} from "@nestjs/common";
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from "@nestjs/swagger";
import {
  AcessoSessaoGuard,
  type RequisicaoAutenticada,
} from "../usuarios/acesso/acesso-sessao.guard";
import { EmprestimosService } from "./emprestimos.service";
import { Emprestimo } from "./emprestimo.entity";
import {
  SolicitarEmprestimoDto,
  AtualizarEmprestimoDto,
} from "./emprestimo.dto";
@ApiTags("empréstimos")
@ApiUnauthorizedResponse()
@Controller("api/emprestimos")
export class EmprestimosController {
  constructor(private readonly emprestimos: EmprestimosService) {}
  @Get()
  @Header("Cache-Control", "no-store")
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({
    summary: "Lista somente os próprios empréstimos e solicitações",
  })
  @ApiOkResponse({ type: [Emprestimo] })
  listar(@Req() requisicao: RequisicaoAutenticada) {
    return this.emprestimos.listar(requisicao.usuario.id);
  }
  @Post()
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({
    summary: "Solicita livro disponível, até cinco ativos e até quinze dias",
  })
  @ApiCreatedResponse({ type: Emprestimo })
  @ApiConflictResponse()
  solicitar(
    @Req() requisicao: RequisicaoAutenticada,
    @Body() dados: SolicitarEmprestimoDto,
  ) {
    return this.emprestimos.solicitar(requisicao.usuario.id, dados);
  }
  @Delete(":id")
  @HttpCode(204)
  @UseGuards(AcessoSessaoGuard)
  @ApiOperation({ summary: "Cancela a própria solicitação antes da retirada" })
  @ApiNoContentResponse()
  cancelar(
    @Req() requisicao: RequisicaoAutenticada,
    @Param("id", ParseIntPipe) id: number,
  ) {
    return this.emprestimos.cancelar(requisicao.usuario.id, id);
  }
  @Get("administracao/todos")
  @Header("Cache-Control", "no-store")
  @UseGuards(AcessoAdminGuard)
  @ApiOperation({ summary: "Admin acompanha solicitações e devoluções" })
  @ApiOkResponse({ description: "Página com itens, total, pagina e paginas" })
  @ApiForbiddenResponse()
  listarTodos(@Query("pagina") pagina = "1") {
    return this.emprestimos.listarAdministracao(Number(pagina));
  }
  @Patch(":id/situacao")
  @HttpCode(204)
  @UseGuards(AcessoAdminGuard)
  @ApiOperation({
    summary: "Admin confirma retirada, devolução ou cancelamento",
  })
  @ApiNoContentResponse()
  @ApiForbiddenResponse()
  atualizar(
    @Param("id", ParseIntPipe) id: number,
    @Body() dados: AtualizarEmprestimoDto,
  ) {
    return this.emprestimos.atualizar(id, dados);
  }
}
