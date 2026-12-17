import type { Request, Response } from "express";

export const DURACAO_SESSAO_MS = 24 * 60 * 60 * 1000;
const nomeCookieSessao = "biblioteca_sessao";
// Pego o token no cookie e só aceito o formato certo.
export function lerTokenSessao(requisicao: Request): string {
  const cookie = (requisicao.headers.cookie?.split(";") ?? [])
    .map((valor) => valor.trim())
    .find((valor) => valor.startsWith(nomeCookieSessao + "="));
  const token = cookie?.slice(nomeCookieSessao.length + 1) ?? "";
  return /^[a-f0-9]{64}$/.test(token) ? token : "";
}

// httpOnly: o JavaScript da página não consegue ler o cookie.
const opcoesCookie = {
  httpOnly: true,
  sameSite: "strict",
  path: "/api",
} as const;

// Com HTTPS, o cookie só viaja pela conexão segura.
function usarCookieSeguro(requisicao: Request) {
  return process.env.COOKIE_SEGURO === "true" || requisicao.secure;
}

export function gravarCookieSessao(
  requisicao: Request,
  resposta: Response,
  token: string,
) {
  resposta.cookie(nomeCookieSessao, token, {
    ...opcoesCookie,
    secure: usarCookieSeguro(requisicao),
    maxAge: DURACAO_SESSAO_MS,
  });
}

export function apagarCookieSessao(requisicao: Request, resposta: Response) {
  resposta.clearCookie(nomeCookieSessao, {
    ...opcoesCookie,
    secure: usarCookieSeguro(requisicao),
  });
}
