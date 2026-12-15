import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Livro } from "./livro.entity";
import { GoogleBooksController } from "./google-books.controller";
import { GoogleBooksService } from "./google-books.service";

@Module({
  imports: [TypeOrmModule.forFeature([Livro])],
  controllers: [GoogleBooksController],
  providers: [GoogleBooksService],
  exports: [TypeOrmModule],
})
export class LivrosModule {}
