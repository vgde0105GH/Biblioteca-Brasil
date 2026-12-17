import { Injectable, BadRequestException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { LessThan, Repository } from "typeorm";
import { Usuario } from "../usuarios/usuario.entity";
import { obterNivelAcesso } from "../usuarios/perfil-conta";
import { Livro } from "../acervo/livro.entity";
import { Exemplar } from "../acervo/exemplar.entity";
import { Biblioteca } from "../bibliotecas/biblioteca.entity";
import { Emprestimo } from "../emprestimos/emprestimo.entity";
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
  async listarUsuarios(pagina = "1", pesquisa = "") {
    const numero = Number(pagina);
    if (
      !Number.isSafeInteger(numero) ||
      numero < 1 ||
      numero > 100000 ||
      pesquisa.length > 100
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
      .skip((numero - 1) * 40)
      .take(40);
    if (pesquisa.trim())
      consulta.where(
        "(usuario.nome LIKE :pesquisa OR usuario.email LIKE :pesquisa)",
        { pesquisa: `%${pesquisa.trim()}%` },
      );
    const [itens, total] = await consulta.getManyAndCount();
    return {
      itens: itens.map((conta) => ({
        id: conta.id,
        nome: conta.nome,
        email: conta.email,
        nivelAcesso: obterNivelAcesso(conta.categoria),
      })),
      total,
      pagina: numero,
      paginas: Math.max(1, Math.ceil(total / 40)),
    };
  }
}
