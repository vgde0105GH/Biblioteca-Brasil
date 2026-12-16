import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { AcervoLivro } from "./acervo-livro.entity";
import { Exemplar } from "./exemplar.entity";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Livro } from "../livros/livro.entity";

import { AdicionarLivroAcervoDto } from "./dto/adicionar-livro-acervo.dto";
import { CadastrarExemplarDto } from "./dto/cadastrar-exemplar.dto";
import { AtualizarExemplarDto } from "./dto/atualizar-exemplar.dto";

@Injectable()
export class AcervoService {
  constructor(
    @InjectRepository(AcervoLivro)
    private readonly acervoRepository: Repository<AcervoLivro>,

    @InjectRepository(Exemplar)
    private readonly exemplaresRepository: Repository<Exemplar>,

    @InjectRepository(Biblioteca)
    private readonly bibliotecasRepository: Repository<Biblioteca>,

    @InjectRepository(Livro)
    private readonly livrosRepository: Repository<Livro>,
  ) {}

  // Adicionar livro ao acervo de uma biblioteca
  async adicionarLivro(dados: AdicionarLivroAcervoDto) {
    const biblioteca = await this.bibliotecasRepository.findOne({
      where: { id: dados.bibliotecaId },
    });

    if (!biblioteca) {
      throw new NotFoundException("Biblioteca não encontrada.");
    }

    const livro = await this.livrosRepository.findOne({
      where: { id: dados.livroId },
    });

    if (!livro) {
      throw new NotFoundException("Livro não encontrado no catálogo.");
    }

    const vinculoExistente = await this.acervoRepository.findOne({
      where: {
        biblioteca: { id: biblioteca.id },
        livro: { id: livro.id },
      },
    });

    if (vinculoExistente) {
      throw new ConflictException(
        "Este livro já está cadastrado no acervo desta biblioteca.",
      );
    }

    const novoVinculo = this.acervoRepository.create({
      biblioteca,
      livro,
      ativo: true,
    });

    return this.acervoRepository.save(novoVinculo);
  }

  // Listar livros do acervo de uma biblioteca
  async listarPorBiblioteca(bibliotecaId: number) {
    const biblioteca = await this.bibliotecasRepository.findOne({
      where: { id: bibliotecaId },
    });

    if (!biblioteca) {
      throw new NotFoundException("Biblioteca não encontrada.");
    }

    return this.acervoRepository.find({
      where: {
        biblioteca: { id: bibliotecaId },
        ativo: true,
      },
      relations: {
        livro: true,
      },
      order: {
        id: "DESC",
      },
    });
  }

  // Cadastrar exemplar físico de um livro
  async cadastrarExemplar(acervoLivroId: number, dados: CadastrarExemplarDto) {
    const acervoLivro = await this.acervoRepository.findOne({
      where: { id: acervoLivroId },
    });

    if (!acervoLivro) {
      throw new NotFoundException(
        "Livro não encontrado no acervo da biblioteca.",
      );
    }

    if (!acervoLivro.ativo) {
      throw new ConflictException(
        "Não é possível cadastrar exemplares em um vínculo inativo.",
      );
    }

    const codigoPatrimonio = dados.codigoPatrimonio.trim();

    const codigoExistente = await this.exemplaresRepository.findOne({
      where: { codigoPatrimonio },
    });

    if (codigoExistente) {
      throw new ConflictException(
        "Já existe um exemplar com este código de patrimônio.",
      );
    }

    const novoExemplar = this.exemplaresRepository.create({
      acervoLivro,
      codigoPatrimonio,
      andar: dados.andar,
      estante: dados.estante,
      prateleira: dados.prateleira,
      estadoConservacao: dados.estadoConservacao ?? "bom",
      status: dados.status ?? "disponivel",
      observacao: dados.observacao ?? null,
    });

    return this.exemplaresRepository.save(novoExemplar);
  }

  // Listar exemplares físicos de um livro do acervo
  async listarExemplares(acervoLivroId: number) {
    const acervoLivro = await this.acervoRepository.findOne({
      where: { id: acervoLivroId },
    });

    if (!acervoLivro) {
      throw new NotFoundException(
        "Livro não encontrado no acervo da biblioteca.",
      );
    }

    return this.exemplaresRepository.find({
      where: {
        acervoLivro: { id: acervoLivroId },
      },
      order: {
        id: "ASC",
      },
    });
  }

  // Atualizar informações de um exemplar físico
  async atualizarExemplar(exemplarId: number, dados: AtualizarExemplarDto) {
    const exemplar = await this.exemplaresRepository.findOne({
      where: { id: exemplarId },
    });

    if (!exemplar) {
      throw new NotFoundException("Exemplar não encontrado.");
    }

    const atualizacoes: Partial<Exemplar> = {};

    // Validar localização física
    const camposNumericos = [
      { nome: "andar", valor: dados.andar },
      { nome: "estante", valor: dados.estante },
      { nome: "prateleira", valor: dados.prateleira },
    ];

    for (const campo of camposNumericos) {
      if (campo.valor !== undefined) {
        if (
          !Number.isInteger(campo.valor) ||
          campo.valor < 0 ||
          campo.valor > 65535
        ) {
          throw new BadRequestException(
            `O campo ${campo.nome} deve ser um número inteiro válido.`,
          );
        }
      }
    }

    // Validar estado de conservação
    const estadosValidos = ["novo", "bom", "regular", "danificado"];

    if (
      dados.estadoConservacao !== undefined &&
      !estadosValidos.includes(dados.estadoConservacao)
    ) {
      throw new BadRequestException("Estado de conservação inválido.");
    }

    // Validar status
    const statusValidos = [
      "disponivel",
      "emprestado",
      "reservado",
      "manutencao",
    ];

    if (dados.status !== undefined && !statusValidos.includes(dados.status)) {
      throw new BadRequestException("Status do exemplar inválido.");
    }

    // Validar observação
    if (
      dados.observacao !== undefined &&
      dados.observacao !== null &&
      typeof dados.observacao !== "string"
    ) {
      throw new BadRequestException("A observação deve ser um texto ou nula.");
    }

    if (dados.andar !== undefined) {
      atualizacoes.andar = dados.andar;
    }

    if (dados.estante !== undefined) {
      atualizacoes.estante = dados.estante;
    }

    if (dados.prateleira !== undefined) {
      atualizacoes.prateleira = dados.prateleira;
    }

    if (dados.estadoConservacao !== undefined) {
      atualizacoes.estadoConservacao = dados.estadoConservacao;
    }

    if (dados.status !== undefined) {
      atualizacoes.status = dados.status;
    }

    if (dados.observacao !== undefined) {
      atualizacoes.observacao = dados.observacao;
    }

    if (Object.keys(atualizacoes).length === 0) {
      throw new BadRequestException(
        "Informe pelo menos um campo para atualizar.",
      );
    }

    Object.assign(exemplar, atualizacoes);

    return this.exemplaresRepository.save(exemplar);
  }
}
