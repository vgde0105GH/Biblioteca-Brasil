import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from "typeorm";
import { Usuario } from "../usuario.entity";

@Entity("perfis_usuarios")
export class PerfilUsuario {
  @PrimaryColumn({ name: "usuario_id", unsigned: true }) usuarioId!: number;
  @OneToOne(() => Usuario, { onDelete: "CASCADE" })
  @JoinColumn({ name: "usuario_id" })
  usuario!: Usuario;
  @Column({ length: 150, default: "" }) bio!: string;
  @Column({ type: "text" }) descricao!: string;
}
