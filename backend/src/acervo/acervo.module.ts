import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Livro } from "./livro.entity";
import { AcervoController } from "./acervo.controller";
import { AcervoService } from "./acervo.service";
@Module({
  imports: [TypeOrmModule.forFeature([Livro]), UsuariosModule],
  controllers: [AcervoController],
  providers: [AcervoService],
})
export class AcervoModule {}
