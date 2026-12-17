import { ApiProperty } from "@nestjs/swagger";
export class AtualizarPerfilDto {
  @ApiProperty({ maxLength: 150 }) nome!: string;
  @ApiProperty({ maxLength: 150 }) bio!: string;
  @ApiProperty({ maxLength: 2000 }) descricao!: string;
}
export class PerfilUsuarioDto extends AtualizarPerfilDto {
  @ApiProperty() email!: string;
  @ApiProperty() telefone!: string;
}
