import type { Request } from "express";

// Endereço do site. Se ele mudar, é só trocar aqui.
export const ORIGEM_SITE = "http://localhost:3000";

// Só leituras (GET) podem vir de outro site; cadastros e alterações, não.
export function origemBloqueada(requisicao: Request) {
  const origem = requisicao.headers.origin;
  return (
    !["GET", "HEAD", "OPTIONS"].includes(requisicao.method) &&
    !!origem &&
    origem !== ORIGEM_SITE
  );
}
