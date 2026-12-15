import { ApiProperty } from "@nestjs/swagger";
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Livro } from "../livros/livro.entity";

@Entity("acervo_livros")
@Unique(["biblioteca", "livro"])
export class AcervoLivro {
  @ApiProperty()
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @ApiProperty({ type: () => Biblioteca })
  @ManyToOne(() => Biblioteca, { nullable: false })
  @JoinColumn({ name: "biblioteca_id" })
  biblioteca!: Biblioteca;

  @ApiProperty({ type: () => Livro })
  @ManyToOne(() => Livro, { nullable: false })
  @JoinColumn({ name: "livro_id" })
  livro!: Livro;

  @ApiProperty({ default: true })
  @Column({ default: true })
  ativo!: boolean;
}
