import { BibliotecasService } from "./bibliotecas.service";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Biblioteca } from "./biblioteca.entity";
import { BibliotecasController } from "./bibliotecas.controller";
@Module({
  imports: [TypeOrmModule.forFeature([Biblioteca]), UsuariosModule],
  controllers: [BibliotecasController],
  providers: [BibliotecasService],
})
export class BibliotecasModule {}
