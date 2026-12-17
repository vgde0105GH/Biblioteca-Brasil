import { AcervoModule } from "../acervo/acervo.module";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosModule } from "../usuarios/usuarios.module";
import { Livro } from "../acervo/livro.entity";
import { Leitura } from "./leitura.entity";
import { LeiturasService } from "./leituras.service";
import { LeiturasController } from "./leituras.controller";
@Module({
  imports: [
    TypeOrmModule.forFeature([Leitura, Livro]),
    UsuariosModule,
    AcervoModule,
  ],
  controllers: [LeiturasController],
  providers: [LeiturasService],
})
export class LeiturasModule {}
