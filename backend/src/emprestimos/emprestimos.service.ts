import { temExemplarDisponivel } from "./disponibilidade-emprestimo";
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, LessThan, Repository } from "typeorm";
import { Livro } from "../acervo/livro.entity";
import { Usuario } from "../usuarios/usuario.entity";
import { Emprestimo } from "./emprestimo.entity";
import {
  SolicitarEmprestimoDto,
  AtualizarEmprestimoDto,
} from "./emprestimo.dto";
import { dataHoje, validarSolicitacao } from "./emprestimo.validacao";

@Injectable()
export class EmprestimosService {
  constructor(
    @InjectRepository(Emprestimo)
    private readonly emprestimos: Repository<Emprestimo>,
  ) {}
  listar(usuarioId?: number) {
    return this.emprestimos.find({
      where: usuarioId ? { usuarioId } : {},
      relations: { livro: true },
      order: { id: "DESC" },
      take: 500,
    });
  }
  async solicitar(usuarioId: number, dados: SolicitarEmprestimoDto) {
    const validado = validarSolicitacao(dados);
    return this.emprestimos.manager.transaction(async (gerenciador) => {
      // Serializa solicitações da mesma pessoa e do mesmo título.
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
      const ativos = await registros.find({
        where: { usuarioId, situacao: In(["solicitado", "retirado"]) },
      });
      if (ativos.length >= 5)
        throw new ConflictException(
          "O limite é de cinco livros em solicitações ou empréstimos ativos.",
        );
      if (ativos.some((item) => item.livroId === livro.id))
        throw new ConflictException(
          "Você já possui uma solicitação ou empréstimo ativo deste livro.",
        );
      const ocupacoes = await registros
        .createQueryBuilder("emprestimo")
        .where("emprestimo.livroId = :livroId", { livroId: livro.id })
        .andWhere("emprestimo.situacao IN (:...situacoes)", {
          situacoes: ["solicitado", "retirado"],
        })
        .andWhere(
          "((emprestimo.retirada <= :fim AND emprestimo.devolucao >= :inicio) OR (emprestimo.situacao = :retirado AND emprestimo.devolucao < :hoje))",
          {
            fim: validado.devolucao,
            inicio: validado.retirada,
            retirado: "retirado",
            hoje: dataHoje(),
          },
        )
        .select([
          "emprestimo.retirada",
          "emprestimo.devolucao",
          "emprestimo.situacao",
        ])
        .getMany();
      if (
        !temExemplarDisponivel(
          livro.exemplares,
          validado.retirada,
          validado.devolucao,
          ocupacoes,
        )
      )
        throw new ConflictException(
          "Não há exemplares disponíveis nesse período. Escolha outra data.",
        );
      const registro = await registros.save({
        ...validado,
        usuarioId,
        situacao: "solicitado" as const,
      });
      return { ...registro, livro };
    });
  }
  async cancelar(usuarioId: number, id: number) {
    const resultado = await this.emprestimos.update(
      { id, usuarioId, situacao: "solicitado" },
      { situacao: "cancelado" },
    );
    if (!resultado.affected)
      throw new ConflictException(
        "Solicitação não encontrada ou já retirada. Consulte a biblioteca.",
      );
  }
  async atualizar(id: number, dados: AtualizarEmprestimoDto) {
    return this.emprestimos.manager.transaction(async (gerenciador) => {
      const registro = await gerenciador.findOne(Emprestimo, {
        where: { id },
        lock: { mode: "pessimistic_write" },
      });
      if (!registro) throw new NotFoundException("Empréstimo não encontrado.");
      const situacao = dados?.situacao;
      const retiradaValida =
        situacao === "retirado" &&
        registro.situacao === "solicitado" &&
        registro.retirada <= dataHoje() &&
        registro.devolucao >= dataHoje();
      const devolucaoValida =
        situacao === "devolvido" && registro.situacao === "retirado";
      const cancelamentoValido =
        situacao === "cancelado" && registro.situacao === "solicitado";
      if (!retiradaValida && !devolucaoValida && !cancelamentoValido)
        throw new ConflictException(
          "Transição ou data inválida. Atualize a lista e confira a situação do empréstimo.",
        );
      await gerenciador.update(Emprestimo, { id }, { situacao });
    });
  }
}
