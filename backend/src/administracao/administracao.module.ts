import { AdministracaoService } from "./administracao.service";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Usuario } from "../usuarios/usuario.entity";
import { Livro } from "../acervo/livro.entity";
import { Exemplar } from "../acervo/exemplar.entity";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Emprestimo } from "../emprestimos/emprestimo.entity";
import { AdministracaoController } from "./administracao.controller";
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Usuario,
      Livro,
      Exemplar,
      Biblioteca,
      Emprestimo,
    ]),
    UsuariosModule,
  ],
  controllers: [AdministracaoController],
  providers: [AdministracaoService],
})
export class AdministracaoModule {}
