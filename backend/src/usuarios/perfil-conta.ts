import { CategoriaConta } from "./usuario.entity";

export enum PerfilConta {
  Dev = "dev",
  Admin = "admin",
  Funcionario = "funcionario",
  Usuario = "usuario",
}

export function obterPerfil(categoria: CategoriaConta): PerfilConta {
  switch (categoria) {
    case CategoriaConta.Dev:
      return PerfilConta.Dev;
    case CategoriaConta.Admin:
      return PerfilConta.Admin;
    case CategoriaConta.Funcionario:
      return PerfilConta.Funcionario;
    default:
      return PerfilConta.Usuario;
  }
}
