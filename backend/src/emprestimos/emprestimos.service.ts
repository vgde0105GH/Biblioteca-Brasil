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
    if (!Number.isSafeInteger(pagina) || pagina < 1 || pagina > 100000)
      throw new BadRequestException("Página inválida.");
    const [itens, total] = await this.emprestimos.findAndCount({
      relations: {
        livro: true,
        exemplar: { acervoLivro: { biblioteca: true } },
      },
      order: { id: "DESC" },
      skip: (pagina - 1) * 40,
      take: 40,
    });
    return {
      itens: itens.map((registro) => this.apresentar(registro)),
      total,
      pagina,
      paginas: Math.max(1, Math.ceil(total / 40)),
    };
  }
  async solicitar(usuarioId: number, dados: SolicitarEmprestimoDto) {
    const validado = validarSolicitacao(dados);
    return this.emprestimos.manager.transaction(
      "READ COMMITTED",
      async (gerenciador) => {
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
        if (ativos.length >= 5)
          throw new ConflictException(
            "O limite é de cinco livros em solicitações ou empréstimos ativos.",
          );
        if (ativos.some((item) => item.livroId === livro.id))
          throw new ConflictException(
            "Você já possui uma solicitação ou empréstimo ativo deste livro.",
          );
        const exemplares = await gerenciador
          .getRepository(Exemplar)
          .createQueryBuilder("exemplar")
          .where("exemplar.acervoLivroId = :acervoId", { acervoId: acervo.id })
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
        const ocupacoes = await registros.find({
          where: {
            exemplarId: In(exemplares.map((item) => item.id)),
            situacao: In(["solicitado", "retirado"]),
          },
        });
        const exemplar = exemplares.find((item) =>
          temExemplarDisponivel(
            1,
            validado.retirada,
            validado.devolucao,
            ocupacoes.filter((ocupacao) => ocupacao.exemplarId === item.id),
          ),
        );
        if (!exemplar)
          throw new ConflictException(
            "Não há exemplares disponíveis nesse período. Escolha outra data ou unidade.",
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
