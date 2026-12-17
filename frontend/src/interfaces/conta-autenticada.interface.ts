export type PerfilConta = "dev" | "admin" | "funcionario" | "usuario";

export interface ContaAutenticada {
  nivelAcesso: "admin" | "user";
  nome: string;
  perfil: PerfilConta;
}

export const nomesPerfis: Record<PerfilConta, string> = {
  dev: "Dev",
  admin: "Admin",
  funcionario: "Funcionário",
  usuario: "Usuário",
};
