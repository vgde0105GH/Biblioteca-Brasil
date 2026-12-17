import { AcessoAdminGuard } from "./acesso/acesso-admin.guard";
import { AcessoSessaoGuard } from "./acesso/acesso-sessao.guard";
import { PerfilUsuario } from "./perfil/perfil-usuario.entity";
import { PerfilUsuarioService } from "./perfil/perfil-usuario.service";
import { PerfilUsuarioController } from "./perfil/perfil-usuario.controller";
import { AcessoDevController } from "./acesso/acesso-dev.controller";
import { AcessoDevGuard } from "./acesso/acesso-dev.guard";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SessaoUsuario } from "./acesso/sessao-usuario.entity";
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
