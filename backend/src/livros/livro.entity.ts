import { ApiProperty } from "@nestjs/swagger";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("livros")
export class Livro {
  @ApiProperty()
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 20, unique: true, nullable: true })
  isbn!: string | null;

  @ApiProperty()
  @Column({ length: 255 })
  titulo!: string;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 255, nullable: true })
  subtitulo!: string | null;

  @ApiProperty({ nullable: true, type: [String] })
  @Column({ type: "json", nullable: true })
  autores!: string[] | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 150, nullable: true })
  editora!: string | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "smallint", unsigned: true, nullable: true })
  anoPublicacao!: number | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "text", nullable: true })
  descricao!: string | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 10, nullable: true })
  idioma!: string | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "smallint", unsigned: true, nullable: true })
  quantidadePaginas!: number | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 500, nullable: true })
  capaUrl!: string | null;

  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 100, unique: true, nullable: true })
  googleBooksId!: string | null;
}
