import { Body, Controller, Post } from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiOperation,
  ApiTags,
  ApiConflictResponse,
  ApiBadRequestResponse,
} from "@nestjs/swagger";

import { CadastrarLivroDto, LivrosService } from "./livros.service";

@ApiTags("Livros")
@Controller("api/livros")
export class LivrosController {
  constructor(private readonly livrosService: LivrosService) {}

  @Post()
  @ApiOperation({
    summary: "Cadastrar livro no catálogo",
    description:
      "Cadastra um livro selecionado pelo usuário no catálogo geral.",
  })
  @ApiCreatedResponse({
    description: "Livro cadastrado com sucesso.",
  })
  @ApiConflictResponse({
    description: "Livro já cadastrado ou dados incompatíveis.",
  })
  @ApiBadRequestResponse({
    description: "Dados inválidos.",
  })
  cadastrar(@Body() dados: CadastrarLivroDto) {
    return this.livrosService.cadastrar(dados);
  }
}
