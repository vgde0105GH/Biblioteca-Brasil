import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
  HttpException,
} from "@nestjs/common";

interface GoogleBooksResponse {
  totalItems: number;
  items?: GoogleBook[];
}

interface GoogleBook {
  id: string;
  volumeInfo: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    language?: string;
    industryIdentifiers?: {
      type: string;
      identifier: string;
    }[];
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
}

@Injectable()
export class GoogleBooksService {
  async pesquisar(termo: string) {
    const consulta = termo.trim();

    if (!consulta || consulta.length < 2 || consulta.length > 150) {
      return {
        total: 0,
        resultados: [],
      };
    }

    const parametros = new URLSearchParams({
      q: consulta,
      maxResults: "10",
      printType: "books",
      orderBy: "relevance",
    });

    const chaveApi = process.env.GOOGLE_BOOKS_API_KEY;

    if (!chaveApi) {
      throw new BadGatewayException(
        "A chave da API Google Books não foi configurada.",
      );
    }

    parametros.append("key", chaveApi);

    const url = `https://www.googleapis.com/books/v1/volumes?${parametros}`;
    try {
      const resposta = await fetch(url, {
        signal: AbortSignal.timeout(10000),
      });

      if (resposta.status === 429) {
        throw new ServiceUnavailableException(
          "A cota de consultas do Google Books foi atingida. Tente novamente mais tarde.",
        );
      }

      if (!resposta.ok) {
        throw new BadGatewayException(
          `O Google Books retornou o status ${resposta.status}.`,
        );
      }

      const dados = (await resposta.json()) as GoogleBooksResponse;

      const resultados = (dados.items ?? []).map((livro) => {
        const info = livro.volumeInfo;

        const isbn =
          info.industryIdentifiers?.find((item) => item.type === "ISBN_13")
            ?.identifier ??
          info.industryIdentifiers?.find((item) => item.type === "ISBN_10")
            ?.identifier ??
          null;

        const ano = info.publishedDate
          ? Number(info.publishedDate.slice(0, 4))
          : null;

        const capa =
          info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail ?? null;

        return {
          googleBooksId: livro.id,
          isbn,
          titulo: info.title ?? "Título não informado",
          subtitulo: info.subtitle ?? null,
          autores: info.authors ?? null,
          editora: info.publisher ?? null,
          anoPublicacao: ano && Number.isInteger(ano) ? ano : null,
          descricao: info.description ?? null,
          idioma: info.language ?? null,
          quantidadePaginas: info.pageCount ?? null,
          capaUrl: capa?.replace("http://", "https://") ?? null,
        };
      });

      return {
        total: dados.totalItems ?? 0,
        resultados,
      };
    } catch (erro) {
      if (erro instanceof HttpException) {
        throw erro;
      }

      console.error("Erro ao consultar Google Books:", erro);

      throw new BadGatewayException(
        "Não foi possível consultar o Google Books.",
      );
    }
  }
}
