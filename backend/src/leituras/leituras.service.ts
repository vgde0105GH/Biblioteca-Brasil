import { AcervoService } from "../acervo/acervo.service";
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Livro } from "../acervo/livro.entity";
import { Leitura, type TipoLeitura } from "./leitura.entity";
@Injectable()
export class LeiturasService {
  constructor(
    @InjectRepository(Leitura) private readonly leituras: Repository<Leitura>,
    @InjectRepository(Livro) private readonly livros: Repository<Livro>,
    private readonly acervo: AcervoService,
  ) {}
  private validarTipo(tipo: string): TipoLeitura {
    if (tipo !== "favorito" && tipo !== "lido")
      throw new BadRequestException("Lista de leitura inválida.");
    return tipo;
  }
  async listar(usuarioId: number, tipo: string) {
    const registros = await this.leituras.find({
      where: { usuarioId, tipo: this.validarTipo(tipo) },
      relations: { livro: true },
      order: { id: "DESC" },
    });
    return this.acervo.apresentar(registros.map((registro) => registro.livro));
  }
  async guardar(usuarioId: number, livroId: number, tipo: string) {
    const tipoValido = this.validarTipo(tipo);
    if (!(await this.livros.existsBy({ id: livroId })))
      throw new NotFoundException("Livro não encontrado.");
    // Repetir a mesma solicitação não cria duplicatas.
    await this.leituras.upsert({ usuarioId, livroId, tipo: tipoValido }, [
      "usuarioId",
      "livroId",
      "tipo",
    ]);
  }
  async remover(usuarioId: number, livroId: number, tipo: string) {
    await this.leituras.delete({
      usuarioId,
      livroId,
      tipo: this.validarTipo(tipo),
    });
  }
}
