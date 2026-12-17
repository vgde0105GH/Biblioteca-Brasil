import { ApiProperty } from "@nestjs/swagger";
export class SolicitarEmprestimoDto {
  @ApiProperty() bibliotecaId!: number;
  @ApiProperty() livroId!: number;
  @ApiProperty({ maxLength: 150 }) nomeContato!: string;
  @ApiProperty({ maxLength: 11 }) telefoneContato!: string;
  @ApiProperty({ format: "date" }) retirada!: string;
  @ApiProperty({ minimum: 1, maximum: 15 }) dias!: number;
  @ApiProperty({ enum: [true] }) regrasAceitas!: boolean;
}
export class AtualizarEmprestimoDto {
  @ApiProperty({ enum: ["retirado", "devolvido", "cancelado"] }) situacao!:
    "retirado" | "devolvido" | "cancelado";
}
