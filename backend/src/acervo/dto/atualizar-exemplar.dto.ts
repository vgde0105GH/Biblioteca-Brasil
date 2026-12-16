import { ApiPropertyOptional } from "@nestjs/swagger";

export class AtualizarExemplarDto {
  @ApiPropertyOptional({
    example: 1,
    description: "Novo andar onde o exemplar está localizado.",
  })
  andar?: number;

  @ApiPropertyOptional({
    example: 5,
    description: "Nova estante onde o exemplar está localizado.",
  })
  estante?: number;

  @ApiPropertyOptional({
    example: 2,
    description: "Nova prateleira onde o exemplar está localizado.",
  })
  prateleira?: number;

  @ApiPropertyOptional({
    enum: ["novo", "bom", "regular", "danificado"],
    example: "bom",
    description: "Estado de conservação do exemplar.",
  })
  estadoConservacao?: "novo" | "bom" | "regular" | "danificado";

  @ApiPropertyOptional({
    enum: ["disponivel", "emprestado", "reservado", "manutencao"],
    example: "disponivel",
    description: "Situação atual do exemplar.",
  })
  status?: "disponivel" | "emprestado" | "reservado" | "manutencao";

  @ApiPropertyOptional({
    example: "Pequeno desgaste na capa.",
    nullable: true,
    description: "Observações sobre o estado do exemplar.",
  })
  observacao?: string | null;
}
