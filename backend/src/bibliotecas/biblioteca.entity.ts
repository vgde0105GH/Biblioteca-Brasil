import { ApiProperty } from "@nestjs/swagger";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("bibliotecas")
export class Biblioteca {
  @ApiProperty()
  @PrimaryGeneratedColumn({ unsigned: true })
  id!: number;

  @ApiProperty()
  @Column({
    length: 50,
    unique: true,
  })
  identificador!: string;

  @ApiProperty()
  @Column({ length: 150 })
  nome!: string;

  @ApiProperty()
  @Column({ default: true })
  ativa!: boolean;
}
