import { AcessoDevController } from "./acesso-dev.controller";
import { AcessoDevGuard } from "./acesso-dev.guard";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SessaoUsuario } from "./sessao-usuario.entity";
import { Usuario } from "./usuario.entity";
import { UsuariosController } from "./usuarios.controller";
import { UsuariosService } from "./usuarios.service";

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, SessaoUsuario])],
  controllers: [UsuariosController, AcessoDevController],
  providers: [UsuariosService, AcessoDevGuard],
})
export class UsuariosModule {}
