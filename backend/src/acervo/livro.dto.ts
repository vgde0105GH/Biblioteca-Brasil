import { ApiProperty } from "@nestjs/swagger";
export class CadastroLivroDto {
  @ApiProperty({ maxLength: 50 }) codigo!: string;
  @ApiProperty({ maxLength: 200 }) titulo!: string;
  @ApiProperty({ maxLength: 150 }) autor!: string;
  @ApiProperty({ maxLength: 100 }) genero!: string;
  @ApiProperty({ maxLength: 150 }) editora!: string;
  @ApiProperty({ minimum: 1, maximum: 9999 }) ano!: number;
  @ApiProperty({ minimum: 1, maximum: 10000 }) exemplares!: number;
  @ApiProperty({ maxLength: 1000 }) capa!: string;
  @ApiProperty({ maxLength: 4000 }) descricao!: string;
}
