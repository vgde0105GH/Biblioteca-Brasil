import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Biblioteca } from "./biblioteca.entity";

@Module({
  imports: [TypeOrmModule.forFeature([Biblioteca])],
  exports: [TypeOrmModule],
})
export class BibliotecasModule {}
