import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { ApiProperty } from "@nestjs/swagger";
@Entity("livros")
export class Livro {
  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 20, nullable: true, unique: true })
  isbn!: string | null;
  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 255, nullable: true })
  subtitulo!: string | null;
  @ApiProperty({ type: [String], nullable: true })
  @Column({ type: "json", nullable: true })
  autores!: string[] | null;
  @ApiProperty({ nullable: true })
  @Column({ type: "varchar", length: 10, nullable: true })
  idioma!: string | null;
  @ApiProperty({ nullable: true })
  @Column({
    name: "quantidade_paginas",
    type: "smallint",
    unsigned: true,
    nullable: true,
  })
  quantidadePaginas!: number | null;
  @ApiProperty() @PrimaryGeneratedColumn({ unsigned: true }) id!: number;
  @ApiProperty() @Column({ length: 50, unique: true }) codigo!: string;
  @ApiProperty() @Column({ length: 255 }) titulo!: string;
  @ApiProperty() @Column({ length: 150 }) autor!: string;
  @ApiProperty() @Column({ length: 100 }) genero!: string;
  @ApiProperty() @Column({ length: 150 }) editora!: string;
  @ApiProperty() @Column({ unsigned: true }) ano!: number;
  @ApiProperty() @Column({ unsigned: true, default: 1 }) exemplares!: number;
  @ApiProperty() @Column({ length: 1000, default: "" }) capa!: string;
  @ApiProperty() @Column({ type: "text" }) descricao!: string;
}
