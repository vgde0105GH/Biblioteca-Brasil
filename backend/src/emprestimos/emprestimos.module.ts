import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Livro } from "../acervo/livro.entity";
import { Usuario } from "../usuarios/usuario.entity";
import { Emprestimo } from "./emprestimo.entity";
import { EmprestimosController } from "./emprestimos.controller";
import { EmprestimosService } from "./emprestimos.service";
@Module({
  imports: [
    TypeOrmModule.forFeature([Emprestimo, Livro, Usuario]),
    UsuariosModule,
  ],
  controllers: [EmprestimosController],
  providers: [EmprestimosService],
})
export class EmprestimosModule {}
