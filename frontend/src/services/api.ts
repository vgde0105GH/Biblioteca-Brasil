import type {
  Biblioteca,
  Exemplar,
  CadastroExemplares,
  ConservacaoExemplarDados,
  ResumoAdministracao,
  LeitorAdministracao,
  PaginaResultados,
} from "@/interfaces/inventario.interface";
import type { Livro } from "@/interfaces/livro.interface";
import type { PerfilUsuario } from "@/interfaces/perfil-usuario.interface";
import type {
  Emprestimo,
  SolicitacaoEmprestimo,
  SituacaoEmprestimo,
} from "@/interfaces/emprestimo.interface";
import type { ContaAutenticada } from "@/interfaces/conta-autenticada.interface";
import axios, { type AxiosRequestConfig } from "axios";
import type { CadastroUsuario } from "@/interfaces/cadastro-usuario.interface";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
});

// Guarda o status e a mensagem que o backend mandou.
export class ErroApi extends Error {
  constructor(
    public status: number,
    public mensagem: string,
  ) {
    super(mensagem || `A API respondeu com erro ${status}`);
  }
}

export interface EnderecoCep {
  cep: string;
  state: string;
  city: string;
  neighborhood: string;
  street: string;
}

// As chamadas à API da biblioteca passam por esta função.
async function pedir<T>(
  caminho: string,
  opcoes: AxiosRequestConfig = {},
): Promise<T | null> {
  try {
    const resposta = await api.request<T>({
      url: caminho,
      // Envia o cookie só para a nossa API, não para sites externos.
      withCredentials: !caminho.startsWith("https://"),
      ...opcoes,
    });
    return resposta.status === 204 ? null : resposta.data;
  } catch (erro) {
    if (axios.isAxiosError<{ message?: unknown }>(erro) && erro.response) {
      const mensagem = erro.response.data?.message;
      throw new ErroApi(
        erro.response.status,
        typeof mensagem === "string" ? mensagem : "",
      );
    }
    throw erro;
  }
}

export async function consultarCep(cep: string): Promise<EnderecoCep> {
  const cepNumerico = cep.replace(/\D/g, "");
  try {
    const resposta = await pedir<EnderecoCep>(
      `https://brasilapi.com.br/api/cep/v2/${cepNumerico}`,
      { timeout: 8000 },
    );
    if (!resposta)
      throw new ErroApi(502, "A consulta do CEP não retornou um endereço.");
    return resposta;
  } catch (erro) {
    if (erro instanceof ErroApi) {
      if (erro.status === 404)
        throw new ErroApi(
          404,
          "CEP não encontrado. Confira os números e tente novamente.",
        );
      throw new ErroApi(
        erro.status,
        "A consulta do CEP está indisponível. Tente novamente.",
      );
    }
    if (axios.isAxiosError(erro)) {
      throw new ErroApi(
        0,
        "Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.",
      );
    }
    throw erro;
  }
}

// Igual ao pedir, mas exige que venha uma resposta.
async function obter<T>(
  caminho: string,
  opcoes: AxiosRequestConfig = {},
): Promise<T> {
  const resposta = await pedir<T>(caminho, opcoes);
  if (resposta === null)
    throw new ErroApi(502, "A API não retornou os dados esperados.");
  return resposta;
}
export function cadastrarUsuario(cadastro: CadastroUsuario) {
  return obter<{ id: number; categoria: "individual" }>("/api/usuarios", {
    method: "POST",
    data: cadastro,
  });
}
export function entrarNaConta(
  dados: { email: string; senha: string },
  somenteAdmin = false,
) {
  return obter<ContaAutenticada>("/api/usuarios/sessao", {
    params: somenteAdmin ? { acesso: "admin" } : undefined,
    method: "POST",
    data: dados,
  });
}
export function consultarSessao() {
  return obter<ContaAutenticada>("/api/usuarios/sessao");
}
export function sairDaConta() {
  return pedir("/api/usuarios/sessao", { method: "DELETE" });
}
export function entrarComoDev(dados: { email: string; senha: string }) {
  return obter<ContaAutenticada>("/api/desenvolvedores/sessao", {
    method: "POST",
    data: dados,
  });
}
export function consultarSessaoDev() {
  return obter<ContaAutenticada>("/api/desenvolvedores/sessao");
}
export function listarLivros() {
  return obter<Livro[]>("/api/livros");
}
export function cadastrarLivro(
  dados: Omit<Livro, "id" | "nota" | "exemplares" | "unidades">,
) {
  return obter<Livro>("/api/livros", { method: "POST", data: dados });
}
export function consultarPerfil() {
  return obter<PerfilUsuario>("/api/perfil");
}
export function atualizarPerfil(
  dados: Pick<PerfilUsuario, "nome" | "bio" | "descricao">,
) {
  return obter<PerfilUsuario>("/api/perfil", { method: "PATCH", data: dados });
}
export function listarFavoritos() {
  return obter<Livro[]>("/api/leituras/favorito");
}
export function listarLidos() {
  return obter<Livro[]>("/api/leituras/lido");
}
export function guardarLeitura(tipo: "favorito" | "lido", id: number) {
  return pedir("/api/leituras/" + tipo + "/" + id, { method: "PUT" });
}
export function removerLeitura(tipo: "favorito" | "lido", id: number) {
  return pedir("/api/leituras/" + tipo + "/" + id, { method: "DELETE" });
}
export function listarEmprestimos() {
  return obter<Emprestimo[]>("/api/emprestimos");
}
export function listarTodosEmprestimos(pagina = 1) {
  return obter<PaginaResultados<Emprestimo>>(
    "/api/emprestimos/administracao/todos",
    { params: { pagina } },
  );
}
export function solicitarEmprestimo(dados: SolicitacaoEmprestimo) {
  return obter<Emprestimo>("/api/emprestimos", { method: "POST", data: dados });
}
export function cancelarEmprestimo(id: number) {
  return pedir("/api/emprestimos/" + id, { method: "DELETE" });
}
export function atualizarSituacaoEmprestimo(
  id: number,
  situacao: SituacaoEmprestimo,
) {
  return pedir("/api/emprestimos/" + id + "/situacao", {
    method: "PATCH",
    data: { situacao },
  });
}

export function listarBibliotecas() {
  return obter<Biblioteca[]>("/api/bibliotecas");
}
export function listarExemplares(params: {
  pagina: number;
  pesquisa: string;
  bibliotecaId?: number;
}) {
  return obter<PaginaResultados<Exemplar>>("/api/exemplares", { params });
}
export function cadastrarExemplares(dados: CadastroExemplares) {
  return obter<Exemplar[]>("/api/exemplares", { method: "POST", data: dados });
}
export function atualizarExemplar(id: number, dados: ConservacaoExemplarDados) {
  return pedir("/api/exemplares/" + id, { method: "PATCH", data: dados });
}
export function consultarResumoAdministracao() {
  return obter<ResumoAdministracao>("/api/administracao/resumo");
}
export function alterarAcessoAdministrativo(
  id: number,
  administrador: boolean,
) {
  return pedir(`/api/administracao/usuarios/${id}/acesso`, {
    method: "PATCH",
    data: { administrador },
  });
}
export function listarLeitoresAdministracao(pagina: number, pesquisa: string) {
  return obter<PaginaResultados<LeitorAdministracao>>(
    "/api/administracao/usuarios",
    { params: { pagina, pesquisa } },
  );
}
