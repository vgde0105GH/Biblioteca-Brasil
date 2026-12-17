import { ApiProperty } from "@nestjs/swagger";
import type { ConservacaoExemplar } from "./exemplar.entity";
export class CadastroExemplaresDto {
  @ApiProperty() bibliotecaId!: number;
  @ApiProperty() livroId!: number;
  @ApiProperty({ type: [String], maxItems: 50 }) codigosPatrimonio!: string[];
  @ApiProperty({ minimum: 0, maximum: 65535 }) andar!: number;
  @ApiProperty({ minimum: 1, maximum: 65535 }) estante!: number;
  @ApiProperty({ minimum: 1, maximum: 65535 }) prateleira!: number;
  @ApiProperty({ enum: ["novo", "bom", "regular", "danificado"] })
  estadoConservacao!: ConservacaoExemplar;
  @ApiProperty({ maxLength: 2000 }) observacao!: string;
}
export class ManutencaoExemplarDto {
  @ApiProperty({ enum: ["disponivel", "manutencao"] }) situacao!:
    "disponivel" | "manutencao";
  @ApiProperty({ enum: ["novo", "bom", "regular", "danificado"] })
  estadoConservacao!: ConservacaoExemplar;
  @ApiProperty({ maxLength: 2000 }) observacao!: string;
}
