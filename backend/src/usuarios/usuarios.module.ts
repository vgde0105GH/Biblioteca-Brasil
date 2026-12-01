import { AcessoGoogleService } from "./acesso-google.service";
import { AcessoGoogleController } from "./acesso-google.controller";
import { VinculoGoogle } from "./vinculo-google.entity";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SessaoUsuario } from "./sessao-usuario.entity";
import { Usuario } from "./usuario.entity";
import { UsuariosController } from "./usuarios.controller";
import { UsuariosService } from "./usuarios.service";

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, SessaoUsuario, VinculoGoogle])],
  controllers: [UsuariosController, AcessoGoogleController],
  providers: [UsuariosService, AcessoGoogleService],
})
export class UsuariosModule {}
