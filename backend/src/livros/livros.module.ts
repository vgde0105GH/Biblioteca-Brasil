import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Livro } from "./livro.entity";
import { GoogleBooksService } from "./google-books.service";
import { GoogleBooksController } from "./google-books.controller";
import { LivrosService } from "./livros.service";
import { LivrosController } from "./livros.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Livro])],
  controllers: [GoogleBooksController, LivrosController],
  providers: [GoogleBooksService, LivrosService],
  exports: [TypeOrmModule, LivrosService],
})
export class LivrosModule {}
