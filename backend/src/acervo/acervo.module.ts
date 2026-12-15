import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AcervoLivro } from "./acervo-livro.entity";
import { Exemplar } from "./exemplar.entity";

@Module({
  imports: [TypeOrmModule.forFeature([AcervoLivro, Exemplar])],
  exports: [TypeOrmModule],
})
export class AcervoModule {}
