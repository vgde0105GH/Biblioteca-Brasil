import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { AcervoLivro } from "./acervo-livro.entity";
import { Exemplar } from "./exemplar.entity";
import { ExemplaresController } from "./exemplares.controller";
import { ExemplaresService } from "./exemplares.service";
import { DisponibilidadeAcervoService } from "./disponibilidade-acervo.service";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Livro } from "./livro.entity";
import { AcervoController } from "./acervo.controller";
import { AcervoService } from "./acervo.service";
@Module({
  imports: [
    TypeOrmModule.forFeature([Livro, Biblioteca, AcervoLivro, Exemplar]),
    UsuariosModule,
  ],
  exports: [AcervoService],
  controllers: [AcervoController, ExemplaresController],
  providers: [AcervoService, ExemplaresService, DisponibilidadeAcervoService],
})
export class AcervoModule {}
