import { DisponibilidadeAcervoService } from "./disponibilidade-acervo.service";
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Livro } from "./livro.entity";
import { CadastroLivroDto } from "./livro.dto";
import { registroDuplicado } from "../comum/registro-duplicado";
import { validarLivro } from "./livro.validacao";
@Injectable()
export class AcervoService {
  constructor(
    @InjectRepository(Livro) private readonly livros: Repository<Livro>,
    private readonly disponibilidade: DisponibilidadeAcervoService,
  ) {}
  // Junto cada livro com a quantidade de exemplares por unidade.
  async apresentar(livros: Livro[]) {
    const disponibilidades = await this.disponibilidade.consultar();
    return livros.map((livro) => {
      const unidades = disponibilidades.filter(
        (item) => item.livroId === livro.id,
      );
      return {
        ...livro,
        exemplares: unidades.reduce((soma, item) => soma + item.quantidade, 0),
        unidades,
      };
    });
  }
  async listar() {
    return this.apresentar(
      await this.livros.find({ order: { titulo: "ASC" } }),
    );
  }
  async consultar(id: number) {
    const livro = await this.livros.findOneBy({ id });
    if (!livro) throw new NotFoundException("Livro não encontrado.");
    return (await this.apresentar([livro]))[0];
  }
  async cadastrar(dados: CadastroLivroDto) {
    const livro = validarLivro(dados);
    try {
      return await this.livros.save(livro);
    } catch (erro) {
      if (registroDuplicado(erro))
        throw new ConflictException(
          "Já existe um livro com esse código ou ISBN.",
        );
      throw erro;
    }
  }
}
