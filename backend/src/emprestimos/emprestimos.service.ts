import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { EntityManager, In, LessThan, Repository } from "typeorm";
import { Livro } from "../acervo/livro.entity";
import { AcervoLivro } from "../acervo/acervo-livro.entity";
import { Exemplar } from "../acervo/exemplar.entity";
import { Usuario } from "../usuarios/usuario.entity";
import { Emprestimo } from "./emprestimo.entity";
import {
  SolicitarEmprestimoDto,
  AtualizarEmprestimoDto,
} from "./emprestimo.dto";
import {
  contaNoLimite,
  dataHoje,
  validarSolicitacao,
} from "./emprestimo.validacao";
import { temExemplarDisponivel } from "./disponibilidade-emprestimo";
import { LIMITE_LIVROS_ATIVOS } from "./regras-emprestimo";
import {
  ITENS_POR_PAGINA,
  itensAnteriores,
  montarPagina,
  paginaValida,
} from "../comum/paginacao";

@Injectable()
export class EmprestimosService {
  constructor(
    @InjectRepository(Emprestimo)
    private readonly emprestimos: Repository<Emprestimo>,
  ) {}
  private apresentar(registro: Emprestimo) {
    return {
      id: registro.id,
      usuarioId: registro.usuarioId,
      livro: registro.livro,
      retirada: registro.retirada,
      devolucao: registro.devolucao,
      situacao: registro.situacao,
      nomeContato: registro.nomeContato,
      telefoneContato: registro.telefoneContato,
      unidade: registro.exemplar?.acervoLivro?.biblioteca?.nome ?? null,
      codigoPatrimonio: registro.exemplar?.codigoPatrimonio ?? null,
    };
  }
  async listar(usuarioId?: number) {
    const registros = await this.emprestimos.find({
      where: usuarioId ? { usuarioId } : {},
      relations: {
        livro: true,
        exemplar: { acervoLivro: { biblioteca: true } },
      },
      order: { id: "DESC" },
      take: 500,
    });
    return registros.map((registro) => this.apresentar(registro));
  }
  async listarAdministracao(pagina: number) {
    if (!paginaValida(pagina))
      throw new BadRequestException("Página inválida.");
    const [itens, total] = await this.emprestimos.findAndCount({
      relations: {
        livro: true,
        exemplar: { acervoLivro: { biblioteca: true } },
      },
      order: { id: "DESC" },
      skip: itensAnteriores(pagina),
      take: ITENS_POR_PAGINA,
    });
    return montarPagina(
      itens.map((registro) => this.apresentar(registro)),
      total,
      pagina,
    );
  }
  // Confiro todas as regras e reservo um exemplar.
  async solicitar(usuarioId: number, dados: SolicitarEmprestimoDto) {
    const validado = validarSolicitacao(dados);
    return this.emprestimos.manager.transaction(
      "READ COMMITTED",
      async (gerenciador) => {
        // Travo a conta e o livro para dois pedidos não passarem juntos.
        const usuario = await gerenciador.findOne(Usuario, {
          where: { id: usuarioId },
          lock: { mode: "pessimistic_write" },
          select: { id: true },
        });
        if (!usuario) throw new NotFoundException("Conta não encontrada.");
        const livro = await gerenciador.findOne(Livro, {
          where: { id: validado.livroId },
          lock: { mode: "pessimistic_write" },
        });
        if (!livro) throw new NotFoundException("Livro não encontrado.");
        const acervo = await gerenciador.findOne(AcervoLivro, {
          where: {
            livroId: livro.id,
            bibliotecaId: dados.bibliotecaId,
            ativo: true,
            biblioteca: { ativa: true },
          },
          relations: { biblioteca: true },
        });
        if (!acervo)
          throw new NotFoundException(
            "O livro não pertence ao acervo ativo dessa biblioteca.",
          );
        const registros = gerenciador.getRepository(Emprestimo);
        await this.conferirLimites(registros, usuarioId, livro.id);
        const exemplar = await this.escolherExemplar(
          gerenciador,
          acervo.id,
          validado,
        );
        const registro = await registros.save({
          ...validado,
          usuarioId,
          exemplarId: exemplar.id,
          situacao: "solicitado" as const,
        });
        // Uma reserva futura não altera o estado físico de um livro ainda em leitura.
        if (exemplar.situacao !== "emprestado")
          await gerenciador.update(
            Exemplar,
            { id: exemplar.id },
            { situacao: "reservado" },
          );
        return this.apresentar({
          ...registro,
          livro,
          exemplar: { ...exemplar, acervoLivro: acervo },
        } as Emprestimo);
      },
    );
  }
  // Recusa quem está com atraso, no limite ou já tem este livro.
  private async conferirLimites(
    registros: Repository<Emprestimo>,
    usuarioId: number,
    livroId: number,
  ) {
    if (
      await registros.existsBy({
        usuarioId,
        situacao: "retirado",
        devolucao: LessThan(dataHoje()),
      })
    )
      throw new ConflictException(
        "Regularize seus empréstimos atrasados antes de solicitar outro livro.",
      );
    const pendentes = await registros.find({
      where: { usuarioId, situacao: In(["solicitado", "retirado"]) },
    });
    const hoje = dataHoje();
    const ativos = pendentes.filter((item) => contaNoLimite(item, hoje));
    if (ativos.length >= LIMITE_LIVROS_ATIVOS)
      throw new ConflictException(
        `O limite é de ${LIMITE_LIVROS_ATIVOS} livros em solicitações ou empréstimos ativos.`,
      );
    if (ativos.some((item) => item.livroId === livroId))
      throw new ConflictException(
        "Você já possui uma solicitação ou empréstimo ativo deste livro.",
      );
  }
  private async escolherExemplar(
    gerenciador: EntityManager,
    acervoId: number,
    periodo: { retirada: string; devolucao: string },
  ) {
    const exemplares = await gerenciador
      .getRepository(Exemplar)
      .createQueryBuilder("exemplar")
      .where("exemplar.acervoLivroId = :acervoId", { acervoId })
      .andWhere(
        "exemplar.situacao <> :manutencao AND exemplar.estadoConservacao <> :danificado",
        { manutencao: "manutencao", danificado: "danificado" },
      )
      .orderBy("exemplar.id", "ASC")
      .setLock("pessimistic_write")
      .getMany();
    if (!exemplares.length)
      throw new ConflictException(
        "Não há exemplar apto para empréstimo nessa biblioteca.",
      );
    // Procuro um exemplar livre no período inteiro.
    const ocupacoes = await gerenciador.getRepository(Emprestimo).find({
      where: {
        exemplarId: In(exemplares.map((item) => item.id)),
        situacao: In(["solicitado", "retirado"]),
      },
    });
    const exemplar = exemplares.find((item) =>
      temExemplarDisponivel(
        1,
        periodo.retirada,
        periodo.devolucao,
        ocupacoes.filter((ocupacao) => ocupacao.exemplarId === item.id),
      ),
    );
    if (!exemplar)
      throw new ConflictException(
        "Não há exemplares disponíveis nesse período. Escolha outra data ou unidade.",
      );
    return exemplar;
  }
  // A situação do exemplar depende dos empréstimos dele.
  private async atualizarEstadoExemplar(
    gerenciador: EntityManager,
    exemplarId: number | null,
  ) {
    if (!exemplarId) return;
    const retirado = await gerenciador.exists(Emprestimo, {
      where: { exemplarId, situacao: "retirado" },
    });
    const reservado = await gerenciador.exists(Emprestimo, {
      where: { exemplarId, situacao: "solicitado" },
    });
    await gerenciador.update(
      Exemplar,
      { id: exemplarId },
      {
        situacao: retirado
          ? "emprestado"
          : reservado
            ? "reservado"
            : "disponivel",
      },
    );
  }
  // O leitor só cancela o próprio pedido, antes da retirada.
  async cancelar(usuarioId: number, id: number) {
    await this.emprestimos.manager.transaction(
      "READ COMMITTED",
      async (gerenciador) => {
        const referencia = await gerenciador.findOneBy(Emprestimo, {
          id,
          usuarioId,
        });
        if (!referencia)
          throw new ConflictException(
            "Solicitação não encontrada ou sem permissão para cancelamento.",
          );
        await gerenciador.findOne(Livro, {
          where: { id: referencia.livroId },
          lock: { mode: "pessimistic_write" },
        });
        const registro = await gerenciador.findOne(Emprestimo, {
          where: { id, usuarioId },
          lock: { mode: "pessimistic_write" },
        });
        if (registro?.situacao !== "solicitado")
          throw new ConflictException(
            "O livro já foi retirado ou a solicitação foi encerrada.",
          );
        await gerenciador.update(Emprestimo, { id }, { situacao: "cancelado" });
        await this.atualizarEstadoExemplar(gerenciador, registro.exemplarId);
      },
    );
  }
  async atualizar(id: number, dados: AtualizarEmprestimoDto) {
    await this.emprestimos.manager.transaction(
      "READ COMMITTED",
      async (gerenciador) => {
        const referencia = await gerenciador.findOneBy(Emprestimo, { id });
        if (!referencia)
          throw new NotFoundException("Empréstimo não encontrado.");
        await gerenciador.findOne(Livro, {
          where: { id: referencia.livroId },
          lock: { mode: "pessimistic_write" },
        });
        const registro = await gerenciador.findOne(Emprestimo, {
          where: { id },
          lock: { mode: "pessimistic_write" },
        });
        if (!registro)
          throw new NotFoundException("Empréstimo não encontrado.");
        const situacao = dados?.situacao;
        // Só aceito: solicitado > retirado > devolvido, ou solicitado > cancelado.
        const retiradaValida =
          situacao === "retirado" &&
          registro.situacao === "solicitado" &&
          registro.retirada <= dataHoje() &&
          registro.devolucao >= dataHoje();
        if (
          !retiradaValida &&
          !(situacao === "devolvido" && registro.situacao === "retirado") &&
          !(situacao === "cancelado" && registro.situacao === "solicitado")
        )
          throw new ConflictException(
            "Transição ou data inválida. Confira a situação do empréstimo.",
          );
        if (retiradaValida && !registro.exemplarId)
          throw new ConflictException(
            "Solicitação antiga sem exemplar vinculado. Cancele e registre novamente com a unidade correta.",
          );
        if (retiradaValida && registro.exemplarId) {
          if (
            await gerenciador.exists(Emprestimo, {
              where: { exemplarId: registro.exemplarId, situacao: "retirado" },
            })
          )
            throw new ConflictException(
              "O exemplar ainda não foi devolvido pela retirada anterior.",
            );
          const exemplar = await gerenciador.findOneBy(Exemplar, {
            id: registro.exemplarId,
          });
          if (
            !exemplar ||
            exemplar.situacao === "manutencao" ||
            exemplar.estadoConservacao === "danificado"
          )
            throw new ConflictException(
              "O exemplar está indisponível para retirada.",
            );
        }
        await gerenciador.update(Emprestimo, { id }, { situacao });
        await this.atualizarEstadoExemplar(gerenciador, registro.exemplarId);
      },
    );
  }
}
