import { BadRequestException, Controller, Get, Query } from "@nestjs/common";
import { ApiOperation, ApiQuery, ApiTags } from "@nestjs/swagger";
import { GoogleBooksService } from "./google-books.service";

@ApiTags("Google Books")
@Controller("api/livros/google-books")
export class GoogleBooksController {
  constructor(private readonly googleBooksService: GoogleBooksService) {}

  @Get()
  @ApiOperation({
    summary: "Pesquisar livros no Google Books",
  })
  @ApiQuery({
    name: "q",
    required: true,
    description: "Título, autor ou ISBN do livro",
  })
  pesquisar(@Query("q") termo?: string) {
    if (
      typeof termo !== "string" ||
      termo.trim().length < 2 ||
      termo.trim().length > 150
    ) {
      throw new BadRequestException(
        "Informe um termo de pesquisa entre 2 e 150 caracteres.",
      );
    }

    return this.googleBooksService.pesquisar(termo);
  }
}
