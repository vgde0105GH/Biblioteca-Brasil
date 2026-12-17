import { ApiProperty } from "@nestjs/swagger";
export class CadastroLivroDto {
  @ApiProperty({ required: false, nullable: true }) isbn?: string | null;
  @ApiProperty({ required: false, nullable: true }) subtitulo?: string | null;
  @ApiProperty({ type: [String], required: false }) autores?: string[];
  @ApiProperty({ required: false, nullable: true }) idioma?: string | null;
  @ApiProperty({ required: false, nullable: true }) quantidadePaginas?:
    number | null;
  @ApiProperty({ maxLength: 50 }) codigo!: string;
  @ApiProperty({ maxLength: 255 }) titulo!: string;
  @ApiProperty({ maxLength: 150 }) autor!: string;
  @ApiProperty({ maxLength: 100 }) genero!: string;
  @ApiProperty({ maxLength: 150 }) editora!: string;
  @ApiProperty({ minimum: 1, maximum: 9999 }) ano!: number;
  @ApiProperty({ maxLength: 1000 }) capa!: string;
  @ApiProperty({ maxLength: 4000 }) descricao!: string;
}
