import { ApiProperty } from "@nestjs/swagger";

export class AlterarAcessoDto {
  @ApiProperty()
  administrador!: boolean;
}
