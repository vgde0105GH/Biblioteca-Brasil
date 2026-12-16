import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from "@nestjs/common";

import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";

import { AcervoService } from "./acervo.service";
import { AdicionarLivroAcervoDto } from "./dto/adicionar-livro-acervo.dto";
import { CadastrarExemplarDto } from "./dto/cadastrar-exemplar.dto";
import { AtualizarExemplarDto } from "./dto/atualizar-exemplar.dto";

@ApiTags("Acervo")
@Controller("api/acervo")
export class AcervoController {
  constructor(private readonly acervoService: AcervoService) {}

  @Post()
  @ApiOperation({
    summary: "Adicionar livro ao acervo de uma biblioteca",
  })
  @ApiCreatedResponse({
    description: "Livro adicionado ao acervo com sucesso.",
  })
  @ApiNotFoundResponse({
    description: "Biblioteca ou livro não encontrado.",
  })
  @ApiConflictResponse({
    description: "Livro já cadastrado no acervo.",
  })
  adicionarLivro(@Body() dados: AdicionarLivroAcervoDto) {
    return this.acervoService.adicionarLivro(dados);
  }

  @Get(":bibliotecaId")
  @ApiOperation({
    summary: "Listar livros do acervo de uma biblioteca",
  })
  @ApiOkResponse({
    description: "Lista de livros do acervo da biblioteca.",
  })
  @ApiNotFoundResponse({
    description: "Biblioteca não encontrada.",
  })
  listarPorBiblioteca(
    @Param("bibliotecaId", ParseIntPipe) bibliotecaId: number,
  ) {
    return this.acervoService.listarPorBiblioteca(bibliotecaId);
  }

  @Post(":acervoLivroId/exemplares")
  @ApiOperation({
    summary: "Cadastrar exemplar físico de um livro",
  })
  @ApiCreatedResponse({
    description: "Exemplar cadastrado com sucesso.",
  })
  @ApiNotFoundResponse({
    description: "Livro não encontrado no acervo.",
  })
  @ApiConflictResponse({
    description: "Código de patrimônio já cadastrado ou vínculo inativo.",
  })
  cadastrarExemplar(
    @Param("acervoLivroId", ParseIntPipe) acervoLivroId: number,
    @Body() dados: CadastrarExemplarDto,
  ) {
    return this.acervoService.cadastrarExemplar(acervoLivroId, dados);
  }

  @Get(":acervoLivroId/exemplares")
  @ApiOperation({
    summary: "Listar exemplares físicos de um livro do acervo",
  })
  @ApiOkResponse({
    description: "Lista de exemplares físicos do livro.",
  })
  @ApiNotFoundResponse({
    description: "Livro não encontrado no acervo.",
  })
  listarExemplares(
    @Param("acervoLivroId", ParseIntPipe) acervoLivroId: number,
  ) {
    return this.acervoService.listarExemplares(acervoLivroId);
  }

  @Patch("exemplares/:exemplarId")
  @ApiOperation({
    summary: "Atualizar informações de um exemplar físico",
  })
  @ApiOkResponse({
    description: "Exemplar atualizado com sucesso.",
  })
  @ApiNotFoundResponse({
    description: "Exemplar não encontrado.",
  })
  @ApiBadRequestResponse({
    description: "Nenhum campo informado para atualização.",
  })
  atualizarExemplar(
    @Param("exemplarId", ParseIntPipe) exemplarId: number,
    @Body() dados: AtualizarExemplarDto,
  ) {
    return this.acervoService.atualizarExemplar(exemplarId, dados);
  }
}
