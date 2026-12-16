import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CadastrarExemplarDto {
  @ApiProperty({
    example: "BIB-001-EX01",
    description: "Código único de patrimônio do exemplar.",
  })
  codigoPatrimonio!: string;

  @ApiProperty({ example: 1 })
  andar!: number;

  @ApiProperty({ example: 2 })
  estante!: number;

  @ApiProperty({ example: 3 })
  prateleira!: number;

  @ApiPropertyOptional({
    enum: ["novo", "bom", "regular", "danificado"],
    default: "bom",
  })
  estadoConservacao?: string;

  @ApiPropertyOptional({
    enum: ["disponivel", "emprestado", "reservado", "manutencao"],
    default: "disponivel",
  })
  status?: string;

  @ApiPropertyOptional({
    example: "Pequeno desgaste na capa.",
  })
  observacao?: string | null;
}
