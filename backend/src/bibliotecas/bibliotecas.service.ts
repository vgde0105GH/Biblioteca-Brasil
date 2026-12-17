import {
  BadRequestException,
  ConflictException,
  Injectable,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QueryFailedError, Repository } from "typeorm";
import { Biblioteca } from "./biblioteca.entity";
import { CadastroBibliotecaDto } from "./biblioteca.dto";
@Injectable()
export class BibliotecasService {
  constructor(
    @InjectRepository(Biblioteca)
    private readonly bibliotecas: Repository<Biblioteca>,
  ) {}
  listar() {
    return this.bibliotecas.find({
      where: { ativa: true },
      order: { nome: "ASC" },
    });
  }
  async cadastrar(dados: CadastroBibliotecaDto) {
    const identificador =
      typeof dados?.identificador === "string"
        ? dados.identificador.trim()
        : "";
    const nome = typeof dados?.nome === "string" ? dados.nome.trim() : "";
    if (!/^[a-z0-9-]{1,50}$/i.test(identificador) || !nome || nome.length > 150)
      throw new BadRequestException(
        "Confira o nome e o identificador da biblioteca.",
      );
    try {
      return await this.bibliotecas.save({ identificador, nome, ativa: true });
    } catch (erro) {
      if (
        erro instanceof QueryFailedError &&
        erro.driverError.code === "ER_DUP_ENTRY"
      )
        throw new ConflictException(
          "Esse identificador de biblioteca já existe.",
        );
      throw erro;
    }
  }
}
