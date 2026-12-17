import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { PerfilUsuario } from "./perfil-usuario.entity";
import { Usuario } from "../usuario.entity";
import { AtualizarPerfilDto, PerfilUsuarioDto } from "./perfil-usuario.dto";

@Injectable()
export class PerfilUsuarioService {
  constructor(
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    @InjectRepository(PerfilUsuario)
    private readonly perfis: Repository<PerfilUsuario>,
  ) {}
  async consultar(usuarioId: number): Promise<PerfilUsuarioDto> {
    const usuario = await this.usuarios.findOne({
      where: { id: usuarioId },
      select: { id: true, nome: true, email: true, telefone: true },
    });
    if (!usuario) throw new UnauthorizedException();
    const perfil = await this.perfis.findOneBy({ usuarioId });
    return {
      nome: usuario.nome,
      email: usuario.email,
      telefone: usuario.telefone,
      bio: perfil?.bio ?? "",
      descricao: perfil?.descricao ?? "",
    };
  }
  async atualizar(usuarioId: number, dados: AtualizarPerfilDto) {
    const nome = typeof dados?.nome === "string" ? dados.nome.trim() : "";
    const bio = typeof dados?.bio === "string" ? dados.bio.trim() : "";
    const descricao =
      typeof dados?.descricao === "string" ? dados.descricao.trim() : "";
    if (
      !nome ||
      nome.length > 150 ||
      bio.length > 150 ||
      descricao.length > 2000
    )
      throw new BadRequestException(
        "Confira o nome (até 150), a bio (até 150) e a descrição (até 2.000 caracteres).",
      );
    await this.usuarios.manager.transaction(async (gerenciador) => {
      await gerenciador.update(Usuario, { id: usuarioId }, { nome });
      await gerenciador.upsert(PerfilUsuario, { usuarioId, bio, descricao }, [
        "usuarioId",
      ]);
    });
    return this.consultar(usuarioId);
  }
}
