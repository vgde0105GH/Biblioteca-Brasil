import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Exemplar } from "./exemplar.entity";
@Injectable()
export class DisponibilidadeAcervoService {
  constructor(
    @InjectRepository(Exemplar)
    private readonly exemplares: Repository<Exemplar>,
  ) {}
  // Conto os exemplares em bom estado de cada unidade.
  async consultar(livroIds?: number[]) {
    if (livroIds && !livroIds.length) return [];
    const registros = await this.exemplares
      .createQueryBuilder("exemplar")
      .innerJoin("exemplar.acervoLivro", "acervo")
      .innerJoin("acervo.biblioteca", "biblioteca")
      .select("acervo.livroId", "livroId")
      .addSelect("biblioteca.id", "bibliotecaId")
      .addSelect("biblioteca.nome", "nome")
      .addSelect("COUNT(exemplar.id)", "quantidade")
      .where("acervo.ativo = :ativo AND biblioteca.ativa = :ativa", {
        ativo: true,
        ativa: true,
      })
      .andWhere(
        "exemplar.situacao <> :manutencao AND exemplar.estadoConservacao <> :danificado",
        { manutencao: "manutencao", danificado: "danificado" },
      )
      .groupBy("acervo.livroId")
      .addGroupBy("biblioteca.id")
      .addGroupBy("biblioteca.nome")
      .getRawMany<{
        livroId: string;
        bibliotecaId: string;
        nome: string;
        quantidade: string;
      }>();
    return registros.map((registro) => ({
      livroId: Number(registro.livroId),
      bibliotecaId: Number(registro.bibliotecaId),
      nome: registro.nome,
      quantidade: Number(registro.quantidade),
    }));
  }
}
