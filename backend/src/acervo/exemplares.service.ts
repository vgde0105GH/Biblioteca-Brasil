import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Emprestimo } from "../emprestimos/emprestimo.entity";
import { Livro } from "./livro.entity";
import { AcervoLivro } from "./acervo-livro.entity";
import { Exemplar } from "./exemplar.entity";
import { CadastroExemplaresDto, ManutencaoExemplarDto } from "./exemplar.dto";
import {
  ITENS_POR_PAGINA,
  itensAnteriores,
  montarPagina,
  paginaValida,
} from "../comum/paginacao";
import { registroDuplicado } from "../comum/registro-duplicado";
import { validarConservacao, validarExemplares } from "./exemplar.validacao";
@Injectable()
export class ExemplaresService {
  constructor(
    @InjectRepository(Exemplar)
    private readonly exemplares: Repository<Exemplar>,
  ) {}
  async listar(pagina: number, pesquisa: string, bibliotecaId?: number) {
    if (
      !paginaValida(pagina) ||
      pesquisa.length > 100 ||
      (bibliotecaId !== undefined &&
        (!Number.isSafeInteger(bibliotecaId) || bibliotecaId < 1))
    )
      throw new BadRequestException("Filtro de inventário inválido.");
    const consulta = this.exemplares
      .createQueryBuilder("exemplar")
      .innerJoinAndSelect("exemplar.acervoLivro", "acervo")
      .innerJoinAndSelect("acervo.livro", "livro")
      .innerJoinAndSelect("acervo.biblioteca", "biblioteca")
      .orderBy("exemplar.id", "DESC")
      .skip(itensAnteriores(pagina))
      .take(ITENS_POR_PAGINA);
    if (pesquisa.trim())
      consulta.andWhere(
        "(exemplar.codigoPatrimonio LIKE :pesquisa OR livro.titulo LIKE :pesquisa)",
        { pesquisa: `%${pesquisa.trim()}%` },
      );
    if (bibliotecaId)
      consulta.andWhere("biblioteca.id = :bibliotecaId", { bibliotecaId });
    const [itens, total] = await consulta.getManyAndCount();
    return montarPagina(itens, total, pagina);
  }
  async cadastrar(dados: CadastroExemplaresDto) {
    const validado = validarExemplares(dados);
    try {
      // Transação: ou salva todos os exemplares, ou nenhum.
      return await this.exemplares.manager.transaction(
        "READ COMMITTED",
        async (gerenciador) => {
          // Travo o livro para ninguém mexer no estoque ao mesmo tempo.
          const livro = await gerenciador.findOne(Livro, {
            where: { id: validado.livroId },
            lock: { mode: "pessimistic_write" },
          });
          const biblioteca = await gerenciador.findOneBy(Biblioteca, {
            id: validado.bibliotecaId,
            ativa: true,
          });
          if (!livro || !biblioteca)
            throw new NotFoundException(
              "Livro ou biblioteca ativa não encontrado.",
            );
          let acervo = await gerenciador.findOneBy(AcervoLivro, {
            livroId: livro.id,
            bibliotecaId: biblioteca.id,
          });
          if (!acervo)
            acervo = await gerenciador.save(AcervoLivro, {
              livroId: livro.id,
              bibliotecaId: biblioteca.id,
              ativo: true,
            });
          if (!acervo.ativo)
            throw new ConflictException("Esse vínculo de acervo está inativo.");
          return gerenciador.save(
            Exemplar,
            validado.codigos.map((codigoPatrimonio) => ({
              acervoLivroId: acervo.id,
              codigoPatrimonio,
              andar: validado.andar,
              estante: validado.estante,
              prateleira: validado.prateleira,
              estadoConservacao: validado.estadoConservacao,
              observacao: validado.observacao,
              situacao:
                validado.estadoConservacao === "danificado"
                  ? ("manutencao" as const)
                  : ("disponivel" as const),
            })),
          );
        },
      );
    } catch (erro) {
      if (registroDuplicado(erro))
        throw new ConflictException(
          "Um código de patrimônio já está cadastrado. Nenhum exemplar deste envio foi adicionado.",
        );
      throw erro;
    }
  }
  async atualizar(id: number, dados: ManutencaoExemplarDto) {
    const conservacao = validarConservacao(dados);
    if (dados?.situacao !== "disponivel" && dados?.situacao !== "manutencao")
      throw new BadRequestException("Situação de manutenção inválida.");
    if (
      dados.situacao === "disponivel" &&
      conservacao.estadoConservacao === "danificado"
    )
      throw new BadRequestException(
        "Um exemplar danificado precisa ficar em manutenção.",
      );
    await this.exemplares.manager.transaction(
      "READ COMMITTED",
      async (gerenciador) => {
        const referencia = await gerenciador.findOne(Exemplar, {
          where: { id },
          relations: { acervoLivro: true },
        });
        if (!referencia)
          throw new NotFoundException("Exemplar não encontrado.");
        // Travo primeiro o livro e depois o exemplar, sempre nessa ordem.
        await gerenciador.findOne(Livro, {
          where: { id: referencia.acervoLivro.livroId },
          lock: { mode: "pessimistic_write" },
        });
        const exemplar = await gerenciador.findOne(Exemplar, {
          where: { id },
          lock: { mode: "pessimistic_write" },
        });
        if (
          await gerenciador.exists(Emprestimo, {
            where: { exemplarId: id, situacao: In(["solicitado", "retirado"]) },
          })
        )
          throw new ConflictException(
            "O exemplar tem uma solicitação ou empréstimo ativo. Resolva essa movimentação antes da manutenção.",
          );
        await gerenciador.update(
          Exemplar,
          { id: exemplar!.id },
          { ...conservacao, situacao: dados.situacao },
        );
      },
    );
  }
}
