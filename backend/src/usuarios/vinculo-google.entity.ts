import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from "typeorm";
import { Usuario } from "./usuario.entity";

@Entity("vinculos_google")
export class VinculoGoogle {
  @PrimaryColumn({ name: "google_id", length: 255, collation: "utf8mb4_bin" })
  googleId!: string;

  @Column({ name: "usuario_id", unsigned: true, unique: true })
  usuarioId!: number;

  @OneToOne(() => Usuario, { onDelete: "CASCADE" })
  @JoinColumn({ name: "usuario_id" })
  usuario!: Usuario;
}
