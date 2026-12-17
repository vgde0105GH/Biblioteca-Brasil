import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Livro } from "./livro.entity";
// Liga um livro a uma biblioteca.
@Entity("acervo_livros")
@Unique(["bibliotecaId", "livroId"])
export class AcervoLivro {
  @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @Column({ name: "biblioteca_id", unsigned: true }) bibliotecaId!: number;
  @Column({ name: "livro_id", unsigned: true }) livroId!: number;
  @Column({ default: true }) ativo!: boolean;
  @ManyToOne(() => Biblioteca, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "biblioteca_id" })
  biblioteca!: Biblioteca;
  @ManyToOne(() => Livro, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "livro_id" })
  livro!: Livro;
}
