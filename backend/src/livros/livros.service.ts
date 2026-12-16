import { ConflictException, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Repository } from "typeorm";
import { Livro } from "./livro.entity";

export class CadastrarLivroDto {
  @ApiPropertyOptional()
  googleBooksId?: string | null;

  @ApiPropertyOptional()
  isbn?: string | null;

  @ApiProperty()
  titulo!: string;

  @ApiPropertyOptional()
  subtitulo?: string | null;

  @ApiPropertyOptional({ type: [String] })
  autores?: string[] | null;

  @ApiPropertyOptional()
  editora?: string | null;

  @ApiPropertyOptional()
  anoPublicacao?: number | null;

  @ApiPropertyOptional()
  descricao?: string | null;

  @ApiPropertyOptional()
  idioma?: string | null;

  @ApiPropertyOptional()
  quantidadePaginas?: number | null;

  @ApiPropertyOptional()
  capaUrl?: string | null;
}

@Injectable()
export class LivrosService {
  constructor(
    @InjectRepository(Livro)
    private readonly livrosRepository: Repository<Livro>,
  ) {}

  async cadastrar(dados: CadastrarLivroDto) {
    const titulo = dados.titulo?.trim();

    if (!titulo) {
      throw new ConflictException("O título do livro é obrigatório.");
    }

    const isbn = dados.isbn?.trim() || null;
    const googleBooksId = dados.googleBooksId?.trim() || null;

    if (!isbn && !googleBooksId) {
      throw new ConflictException(
        "O livro precisa possuir ISBN ou identificador do Google Books.",
      );
    }

    if (isbn) {
      const existente = await this.livrosRepository.findOne({
        where: { isbn },
      });

      if (existente) {
        throw new ConflictException(
          "Este livro já está cadastrado no catálogo.",
        );
      }
    }

    if (googleBooksId) {
      const existente = await this.livrosRepository.findOne({
        where: { googleBooksId },
      });

      if (existente) {
        throw new ConflictException(
          "Este livro já está cadastrado no catálogo.",
        );
      }
    }

    const livro = this.livrosRepository.create({
      ...dados,
      titulo,
      isbn,
      googleBooksId,
    });

    return this.livrosRepository.save(livro);
  }
}
