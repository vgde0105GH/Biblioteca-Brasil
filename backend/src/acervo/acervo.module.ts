import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { AcervoLivro } from "./acervo-livro.entity";
import { Exemplar } from "./exemplar.entity";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Livro } from "../livros/livro.entity";

import { AcervoController } from "./acervo.controller";
import { AcervoService } from "./acervo.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([AcervoLivro, Exemplar, Biblioteca, Livro]),
  ],
  controllers: [AcervoController],
  providers: [AcervoService],
  exports: [TypeOrmModule, AcervoService],
})
export class AcervoModule {}
