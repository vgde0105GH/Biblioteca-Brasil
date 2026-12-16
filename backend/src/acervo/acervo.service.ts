import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { QueryFailedError, Repository } from "typeorm";
import { Livro } from "./livro.entity";
import { CadastroLivroDto } from "./livro.dto";
import { validarLivro } from "./livro.validacao";
@Injectable()
export class AcervoService {
  constructor(
    @InjectRepository(Livro) private readonly livros: Repository<Livro>,
  ) {}
  listar() {
    return this.livros.find({ order: { titulo: "ASC" }, take: 500 });
  }
  async consultar(id: number) {
    const livro = await this.livros.findOneBy({ id });
    if (!livro) throw new NotFoundException("Livro não encontrado.");
    return livro;
  }
  async cadastrar(dados: CadastroLivroDto) {
    const livro = validarLivro(dados);
    try {
      return await this.livros.save(livro);
    } catch (erro) {
      if (
        erro instanceof QueryFailedError &&
        erro.driverError.code === "ER_DUP_ENTRY"
      )
        throw new ConflictException("Já existe um livro com esse código.");
      throw erro;
    }
  }
}
