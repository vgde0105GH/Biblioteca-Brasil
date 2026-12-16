import { ApiProperty } from "@nestjs/swagger";

export class AdicionarLivroAcervoDto {
  @ApiProperty({
    example: 1,
    description: "ID da biblioteca que receberá o livro.",
  })
  bibliotecaId!: number;

  @ApiProperty({
    example: 1,
    description: "ID do livro existente no catálogo.",
  })
  livroId!: number;
}
