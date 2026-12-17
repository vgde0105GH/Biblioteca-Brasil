import { QueryFailedError } from "typeorm";

// O banco recusou porque já existe um registro com o mesmo valor único.
export function registroDuplicado(erro: unknown) {
  return (
    erro instanceof QueryFailedError && erro.driverError.code === "ER_DUP_ENTRY"
  );
}
