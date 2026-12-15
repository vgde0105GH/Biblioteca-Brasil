import { ApiProperty } from "@nestjs/swagger";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AcervoLivro } from "./acervo-livro.entity";

@Entity("exemplares")
export class Exemplar {
  @ApiProperty()
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @ApiProperty({ type: () => AcervoLivro })
  @ManyToOne(() => AcervoLivro, { nullable: false })
  @JoinColumn({ name: "acervo_livro_id" })
  acervoLivro!: AcervoLivro;

  @ApiProperty()
  @Column({ length: 50, unique: true })
  codigoPatrimonio!: string;

  @ApiProperty()
  @Column({ type: "smallint", unsigned: true })
  andar!: number;

  @ApiProperty()
  @Column({ type: "smallint", unsigned: true })
  estante!: number;

  @ApiProperty()
  @Column({ type: "smallint", unsigned: true })
  prateleira!: number;

  @ApiProperty({
    enum: ["novo", "bom", "regular", "danificado"],
  })
  @Column({
    type: "enum",
    enum: ["novo", "bom", "regular", "danificado"],
    default: "bom",
  })
  estadoConservacao!: string;

  @ApiProperty({
    enum: ["disponivel", "emprestado", "reservado", "manutencao"],
  })
  @Column({
    type: "enum",
    enum: ["disponivel", "emprestado", "reservado", "manutencao"],
    default: "disponivel",
  })
  status!: string;

  @ApiProperty({ nullable: true })
  @Column({ type: "text", nullable: true })
  observacao!: string | null;
}
