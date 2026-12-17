import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { AcervoLivro } from "./acervo-livro.entity";
export type SituacaoExemplar =
  "disponivel" | "emprestado" | "reservado" | "manutencao";
export type ConservacaoExemplar = "novo" | "bom" | "regular" | "danificado";
// Cada cópia física do livro.
@Entity("exemplares")
export class Exemplar {
  @ApiProperty() @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @Column({ name: "acervo_livro_id", unsigned: true }) acervoLivroId!: number;
  @ApiProperty()
  @Column({ name: "codigo_patrimonio", length: 50, unique: true })
  codigoPatrimonio!: string;
  @ApiProperty() @Column({ type: "smallint", unsigned: true }) andar!: number;
  @ApiProperty() @Column({ type: "smallint", unsigned: true }) estante!: number;
  @ApiProperty()
  @Column({ type: "smallint", unsigned: true })
  prateleira!: number;
  @ApiProperty()
  @Column({
    name: "estado_conservacao",
    type: "enum",
    enum: ["novo", "bom", "regular", "danificado"],
  })
  estadoConservacao!: ConservacaoExemplar;
  @ApiProperty()
  @Column({
    type: "enum",
    enum: ["disponivel", "emprestado", "reservado", "manutencao"],
    default: "disponivel",
  })
  situacao!: SituacaoExemplar;
  @ApiProperty() @Column({ type: "text" }) observacao!: string;
  @ManyToOne(() => AcervoLivro, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "acervo_livro_id" })
  acervoLivro!: AcervoLivro;
}
