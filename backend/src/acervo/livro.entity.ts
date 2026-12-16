import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
@Entity("livros")
export class Livro {
  @ApiProperty() @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @ApiProperty() @Column({ length: 50, unique: true }) codigo!: string;
  @ApiProperty() @Column({ length: 200 }) titulo!: string;
  @ApiProperty() @Column({ length: 150 }) autor!: string;
  @ApiProperty() @Column({ length: 100 }) genero!: string;
  @ApiProperty() @Column({ length: 150 }) editora!: string;
  @ApiProperty() @Column({ unsigned: true }) ano!: number;
  @ApiProperty() @Column({ unsigned: true, default: 1 }) exemplares!: number;
  @ApiProperty() @Column({ length: 1000, default: "" }) capa!: string;
  @ApiProperty() @Column({ type: "text" }) descricao!: string;
}
