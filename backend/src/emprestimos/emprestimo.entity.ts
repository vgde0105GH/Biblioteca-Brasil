import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
import { Usuario } from "../usuarios/usuario.entity";
import { Livro } from "../acervo/livro.entity";
export type SituacaoEmprestimo =
  "solicitado" | "retirado" | "devolvido" | "cancelado";
@Entity("emprestimos")
@Index(["livroId", "situacao", "retirada", "devolucao"])
@Index(["usuarioId", "situacao"])
export class Emprestimo {
  @ApiProperty() @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @Column({ name: "usuario_id", unsigned: true }) usuarioId!: number;
  @Column({ name: "livro_id", unsigned: true }) livroId!: number;
  @ApiProperty() @Column({ type: "date" }) retirada!: string;
  @ApiProperty() @Column({ type: "date" }) devolucao!: string;
  @ApiProperty({ enum: ["solicitado", "retirado", "devolvido", "cancelado"] })
  @Column({
    type: "enum",
    enum: ["solicitado", "retirado", "devolvido", "cancelado"],
    default: "solicitado",
  })
  situacao!: SituacaoEmprestimo;
  @ApiProperty()
  @Column({ name: "nome_contato", length: 150 })
  nomeContato!: string;
  @ApiProperty()
  @Column({ name: "telefone_contato", length: 11 })
  telefoneContato!: string;
  @ManyToOne(() => Usuario, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "usuario_id" })
  usuario!: Usuario;
  @ApiProperty({ type: () => Livro })
  @ManyToOne(() => Livro, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "livro_id" })
  livro!: Livro;
}
