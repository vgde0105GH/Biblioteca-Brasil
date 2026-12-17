import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from "typeorm";
import { Usuario } from "../usuarios/usuario.entity";
import { Livro } from "../acervo/livro.entity";
export type TipoLeitura = "favorito" | "lido";
@Entity("leituras")
@Unique(["usuarioId", "livroId", "tipo"])
export class Leitura {
  @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @Column({ name: "usuario_id", unsigned: true }) usuarioId!: number;
  @Column({ name: "livro_id", unsigned: true }) livroId!: number;
  @Column({ type: "enum", enum: ["favorito", "lido"] }) tipo!: TipoLeitura;
  @ManyToOne(() => Usuario, { onDelete: "CASCADE" })
  @JoinColumn({ name: "usuario_id" })
  usuario!: Usuario;
  @ManyToOne(() => Livro, { onDelete: "CASCADE" })
  @JoinColumn({ name: "livro_id" })
  livro!: Livro;
}
