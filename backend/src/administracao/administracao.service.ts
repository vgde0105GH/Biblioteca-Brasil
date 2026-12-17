import {
  Injectable,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThan, Repository } from "typeorm";
import { CategoriaConta, Usuario } from "../usuarios/usuario.entity";
import { SessaoUsuario } from "../usuarios/acesso/sessao-usuario.entity";
import { obterNivelAcesso } from "../usuarios/acesso/perfil-conta";
import { Livro } from "../acervo/livro.entity";
import { Exemplar } from "../acervo/exemplar.entity";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Emprestimo } from "../emprestimos/emprestimo.entity";
import {
  ITENS_POR_PAGINA,
  itensAnteriores,
  montarPagina,
  paginaValida,
} from "../comum/paginacao";
import { dataHoje } from "../emprestimos/emprestimo.validacao";
@Injectable()
export class AdministracaoService {
  constructor(
    @InjectRepository(Usuario) private readonly usuarios: Repository<Usuario>,
    @InjectRepository(Livro) private readonly livros: Repository<Livro>,
    @InjectRepository(Exemplar)
    private readonly exemplares: Repository<Exemplar>,
    @InjectRepository(Biblioteca)
    private readonly bibliotecas: Repository<Biblioteca>,
    @InjectRepository(Emprestimo)
    private readonly emprestimos: Repository<Emprestimo>,
  ) {}
  async resumir() {
    const [
      usuarios,
      livros,
      exemplares,
      bibliotecas,
      solicitacoes,
      retirados,
      atrasados,
      manutencao,
    ] = await Promise.all([
      this.usuarios.count(),
      this.livros.count(),
      this.exemplares.count(),
      this.bibliotecas.count(),
      this.emprestimos.countBy({ situacao: "solicitado" }),
      this.emprestimos.countBy({ situacao: "retirado" }),
      this.emprestimos.countBy({
        situacao: "retirado",
        devolucao: LessThan(dataHoje()),
      }),
      this.exemplares.countBy({ situacao: "manutencao" }),
    ]);
    return {
      usuarios,
      livros,
      exemplares,
      bibliotecas,
      solicitacoes,
      retirados,
      atrasados,
      manutencao,
    };
  }
  async alterarAcesso(autorId: number, id: number, administrador: boolean) {
    if (
      !Number.isSafeInteger(id) ||
      id < 1 ||
      typeof administrador !== "boolean"
    )
      throw new BadRequestException(
        "Informe uma conta e uma permissão válida.",
      );
    if (autorId === id)
      throw new ForbiddenException("Você não pode alterar o próprio acesso.");
    await this.usuarios.manager.transaction(async (gerenciador) => {
      // A mesma ordem de bloqueio evita que dois admins se removam simultaneamente.
      const contas = await gerenciador
        .createQueryBuilder(Usuario, "usuario")
        .select(["usuario.id", "usuario.categoria"])
        .where("usuario.id IN (:...ids)", { ids: [autorId, id] })
        .orderBy("usuario.id", "ASC")
        .setLock("pessimistic_write")
        .getMany();
      const autor = contas.find((conta) => conta.id === autorId);
      const alvo = contas.find((conta) => conta.id === id);
      if (!autor || obterNivelAcesso(autor.categoria) !== "admin")
        throw new ForbiddenException("Seu acesso administrativo foi retirado.");
      if (!alvo) throw new NotFoundException("Conta não encontrada.");
      const anterior = administrador
        ? CategoriaConta.Individual
        : CategoriaConta.Admin;
      if (alvo.categoria !== anterior)
        throw new ConflictException(
          "Esta conta não permite essa alteração. Atualize a lista.",
        );
      await gerenciador.update(Usuario, id, {
        categoria: administrador
          ? CategoriaConta.Admin
          : CategoriaConta.Individual,
      });
      // Encerro as sessões para o novo acesso valer na hora.
      await gerenciador.delete(SessaoUsuario, { usuario: { id } });
    });
  }
  async listarUsuarios(autorId: number, pagina = "1", pesquisa = "") {
    const numero = Number(pagina);
    if (
      !paginaValida(numero) ||
      typeof pesquisa !== "string" ||
      pesquisa.length > 254
    )
      throw new BadRequestException("Filtro de leitores inválido.");
    const consulta = this.usuarios
      .createQueryBuilder("usuario")
      .select([
        "usuario.id",
        "usuario.nome",
        "usuario.email",
        "usuario.categoria",
      ])
      .orderBy("usuario.nome", "ASC")
      .skip(itensAnteriores(numero))
      .take(ITENS_POR_PAGINA);
    if (pesquisa.trim())
      consulta.where(
        "(usuario.nome LIKE :pesquisa OR usuario.email LIKE :pesquisa)",
        { pesquisa: `%${pesquisa.trim()}%` },
      );
    const [itens, total] = await consulta.getManyAndCount();
    return montarPagina(
      itens.map((conta) => ({
        id: conta.id,
        nome: conta.nome,
        email: conta.email,
        podeAlterarAcesso:
          conta.id !== autorId &&
          [CategoriaConta.Admin, CategoriaConta.Individual].includes(
            conta.categoria,
          ),
        nivelAcesso: obterNivelAcesso(conta.categoria),
      })),
      total,
      numero,
    );
  }
}
