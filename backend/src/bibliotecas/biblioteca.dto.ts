import { ApiProperty } from "@nestjs/swagger";
export class CadastroBibliotecaDto {
  @ApiProperty({ maxLength: 50 }) identificador!: string;
  @ApiProperty({ maxLength: 150 }) nome!: string;
}
