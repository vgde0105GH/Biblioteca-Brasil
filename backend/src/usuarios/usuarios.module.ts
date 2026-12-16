import { AcessoAdminGuard } from "./acesso-admin.guard";
import { AcessoSessaoGuard } from "./acesso-sessao.guard";
import { PerfilUsuario } from "./perfil-usuario.entity";
import { PerfilUsuarioService } from "./perfil-usuario.service";
import { PerfilUsuarioController } from "./perfil-usuario.controller";
import { AcessoDevController } from "./acesso-dev.controller";
import { AcessoDevGuard } from "./acesso-dev.guard";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SessaoUsuario } from "./sessao-usuario.entity";
import { Usuario } from "./usuario.entity";
import { UsuariosController } from "./usuarios.controller";
import { UsuariosService } from "./usuarios.service";

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, SessaoUsuario, PerfilUsuario])],
  controllers: [
    UsuariosController,
    AcessoDevController,
    PerfilUsuarioController,
  ],
  exports: [UsuariosService, AcessoSessaoGuard, AcessoAdminGuard],
  providers: [
    UsuariosService,
    AcessoDevGuard,
    AcessoSessaoGuard,
    AcessoAdminGuard,
    PerfilUsuarioService,
  ],
})
export class UsuariosModule {}
