export type PerfilConta = "dev" | "admin" | "funcionario" | "usuario";

export interface ContaAutenticada {
  nome: string;
  perfil: PerfilConta;
}

export const nomesPerfis: Record<PerfilConta, string> = {
  dev: "Dev",
  admin: "Admin",
  funcionario: "Funcionário",
  usuario: "Usuário",
};
