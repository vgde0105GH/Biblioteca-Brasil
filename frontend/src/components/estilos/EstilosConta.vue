<!-- Visual das páginas públicas: início, login, cadastro e termos. -->
<template></template>

<style>
.pagina-conta {
  box-sizing: border-box;
  min-height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(430px, 600px);
  align-items: center;
  gap: clamp(40px, 5vw, 90px);
  padding: 40px max(48px, calc((100vw - 1240px) / 2));
  background: var(--fundo-escuro);
  color: var(--tinta);
  font:
    400 16px/1.5 "Inter",
    Arial,
    sans-serif;
  font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
}
.pagina-conta *,
.pagina-conta *::before,
.pagina-conta *::after {
  box-sizing: border-box;
}
.pagina-conta a {
  color: inherit;
  text-decoration: none;
}
.pagina-conta button,
.pagina-conta input {
  font-family: inherit;
}
.pagina-conta :focus-visible {
  outline: 3px solid #6bad8c;
  outline-offset: 4px;
}
.pagina-formulario {
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  background: var(--fundo-escuro);
}
.pagina-formulario::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse at 100% 100%, #061a10f5 18%, transparent 66%),
    linear-gradient(100deg, #061a10b3, #061a1066 60%, #061a1099),
    url("@/assets/imagens/fundo-biblioteca-brasil.webp") left center / cover
      no-repeat;
  pointer-events: none;
}
.apresentacao-biblioteca {
  position: relative;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 110px 0 64px;
  color: #fff;
}
.apresentacao-biblioteca > .marca-biblioteca {
  position: absolute;
  top: 16px;
  left: 0;
}
.marca-biblioteca {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  width: fit-content;
}
.marca-biblioteca > svg {
  flex-shrink: 0;
  color: var(--menta);
  width: 44px;
  height: auto;
}
.marca-biblioteca > span {
  display: block;
  padding-left: 16px;
  border-left: 1px solid #ffffff38;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.8px;
}
.marca-biblioteca strong {
  font-size: inherit;
  font-weight: 700;
  letter-spacing: inherit;
}

.convite-biblioteca {
  margin: 0;
  max-width: 620px;
}
.convite-biblioteca h2 {
  margin: 0;
  font-size: clamp(38px, 3.8vw, 62px);
  line-height: 1.16;
  font-weight: 400;
  letter-spacing: -0.05em;
}
.convite-biblioteca h2 strong {
  display: block;
  color: var(--menta);
  font-weight: 650;
}
.convite-biblioteca p {
  margin: 18px 0 0;
  color: #f0f6f3;
  font-size: 18px;
  line-height: 1.55;
  max-width: 480px;
}
.conteudo-cadastro:has(.cartao-login) {
  max-width: 560px;
  justify-self: end;
}
.conteudo-cadastro {
  min-width: 0;
  width: 100%;
}
.cabecalho-acesso {
  display: none;
}
.area-formulario {
  width: 100%;
}
.pular-cadastro {
  position: fixed;
  top: -100px;
  left: 12px;
  z-index: 5;
  background: #fff;
  color: var(--verde);
  padding: 12px;
  border-radius: 6px;
}
.pular-cadastro:focus {
  top: 12px;
}
@media (max-width: 1250px) {
  .pagina-conta {
    grid-template-columns: minmax(0, 1fr) minmax(420px, 540px);
    gap: 35px;
    padding: 38px;
  }
  .apresentacao-biblioteca {
    padding-block: 100px 52px;
  }
  .marca-biblioteca {
    gap: 12px;
  }
  .marca-biblioteca > span {
    padding-left: 12px;
    font-size: 24px;
  }
}
@media (max-width: 1100px) {
  .pagina-conta {
    display: grid;
    grid-template-columns: 1fr;
    align-items: center;
    justify-items: center;
    gap: 0;
    padding: 28px 24px;
    background-position: left top;
  }
  .apresentacao-biblioteca {
    display: none;
  }
  .conteudo-cadastro {
    width: min(100%, 620px);
    margin: 0 auto;
  }
  .conteudo-cadastro:has(.cartao-login) {
    max-width: 560px;
  }
  .cabecalho-acesso {
    display: flex;
    justify-content: center;
    padding: 0 0 18px;
    color: #fff;
  }
  .cabecalho-acesso .marca-biblioteca {
    gap: 11px;
  }
  .cabecalho-acesso .marca-biblioteca > svg {
    width: 34px;
  }
  .cabecalho-acesso .marca-biblioteca > span {
    display: block;
    padding-left: 0;
    border: 0;
    font-size: 23px;
    font-weight: 400;
    letter-spacing: -0.6px;
  }
  .cabecalho-acesso .marca-biblioteca strong {
    font-size: inherit;
    letter-spacing: inherit;
    font-weight: 700;
  }
}
@media (max-width: 480px) {
  .pagina-conta {
    padding: 22px 14px 30px;
  }
  .cabecalho-acesso {
    padding-bottom: 18px;
  }
  .cabecalho-acesso .marca-biblioteca > span {
    font-size: 21px;
  }
}

.pagina-conta .voltar-inicio {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  min-height: 44px;
  padding: 6px 0;
  color: #f1f7f4;
  font-size: 13px;
  line-height: 1.5;
  font-weight: 500;
  transition: color 180ms;
}
.voltar-inicio svg {
  flex-shrink: 0;
  transition: transform 180ms;
}
.pagina-conta .voltar-inicio:hover {
  color: #fff;
}
.voltar-inicio:hover svg {
  transform: translateX(-3px);
}
/* Navegadores recentes aplicam justify-items também a blocos, estreitando o rodapé. */
.pagina-conta:is(.pagina-inicio, .pagina-documento) {
  justify-items: normal;
}
.campo-conta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.campo-conta label {
  font-size: 14px;
  line-height: 1.4;
  font-weight: 550;
  margin-bottom: 9px;
  color: var(--tinta);
}
.campo-conta input {
  width: 100%;
  height: 52px;
  padding: 13px 15px;
  border: 1px solid var(--borda);
  border-radius: var(--raio-controle);
  background: var(--superficie-suave);
  color: var(--tinta);
  font-size: 16px;
  line-height: 1.5;
  font-weight: 400;
  transition:
    border-color 220ms,
    box-shadow 220ms,
    background-color 220ms;
}
.campo-conta input::placeholder {
  color: var(--suave);
  opacity: 1;
}
.campo-conta input:hover {
  border-color: #65b58d;
}
.campo-conta input:focus {
  background: var(--superficie);
  border-color: var(--verde);
  outline: 2px solid #22a76525;
  outline-offset: 1px;
  box-shadow: var(--sombra-foco);
}
.campo-conta input[aria-invalid="true"] {
  background: #fff8f8;
  border-color: #b64754;
}
.campo-conta input[aria-invalid="true"]:focus {
  outline-color: #b6475428;
}
.campo-conta:focus-within label {
  color: var(--verde);
}
.campo-conta:has(input[aria-invalid="true"]) > label {
  color: var(--erro);
}
.campo-conta small {
  color: var(--suave);
  font-size: 12px;
  margin-top: 4px;
  line-height: 1.45;
}
.campo-conta .erro-campo {
  color: var(--erro);
}
.controle-senha,
.campo-com-icone {
  position: relative;
}
.campo-com-icone > svg {
  position: absolute;
  left: 17px;
  top: 16px;
  width: 20px;
  height: 20px;
  color: var(--suave);
  pointer-events: none;
}
.campo-com-icone input {
  padding-left: 49px;
}
.controle-senha input {
  padding-right: 52px;
}
.alternar-senha {
  position: absolute;
  right: 3px;
  top: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--suave);
  cursor: pointer;
}
.alternar-senha svg {
  width: 20px;
  height: 20px;
}
.alternar-senha:hover {
  background: #edf4f0;
}
.cartao-registro .campo-conta input {
  height: 52px;
  padding-block: 11px;
}
.cartao-registro .campo-conta label {
  font-size: 14px;
  margin-bottom: 8px;
}
.cartao-registro .campo-com-icone > svg {
  top: 16px;
}
.cartao-registro .alternar-senha {
  top: 4px;
}

.campo-conta:focus-within .campo-com-icone > svg {
  color: var(--verde);
}
.campo-conta:has(input[aria-invalid="true"]) .campo-com-icone > svg {
  color: var(--erro);
}
/* Mantém a aparência do campo quando o navegador preenche e-mail e senha. */
.campo-conta input:is(:autofill, :-webkit-autofill) {
  -webkit-text-fill-color: var(--tinta);
  caret-color: var(--tinta);
  box-shadow: 0 0 0 1000px var(--superficie) inset;
}
.campo-conta input:is(:autofill, :-webkit-autofill):focus {
  box-shadow:
    0 0 0 1000px var(--superficie) inset,
    0 0 0 3px #10503014;
}
.campo-conta input:is(:autofill, :-webkit-autofill)[aria-invalid="true"]:focus {
  box-shadow:
    0 0 0 1000px var(--superficie) inset,
    0 0 0 3px #ac293e14;
}
.acao-conta,
.acao-secundaria,
.acao-cep,
.botao-voltar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--raio-controle);
  line-height: 1.5;
  font-weight: 600;
  cursor: pointer;
}
.pagina-conta .acao-conta {
  position: relative;
  overflow: hidden;
  min-height: 52px;
  padding: 12px 20px;
  border: 1px solid #0f472b;
  background: var(--fundo-botao);
  color: var(--superficie);
  font-size: 16px;
  box-shadow: var(--sombra-botao);
}
.acoes-etapa .acao-conta,
.rodape-formulario .acao-conta {
  width: 100%;
}
.pagina-conta .acao-conta:hover:not(:disabled) {
  background: #0b3822;
  border-color: #0b3822;
}
.acao-conta:disabled {
  opacity: 0.65;
  cursor: wait;
}
.acao-secundaria {
  min-height: 52px;
  padding: 12px 18px;
  border: 1px solid var(--verde);
  background: var(--superficie);
  color: var(--verde) !important;
  font-size: 16px;
  transition:
    background-color 180ms,
    border-color 180ms,
    transform 180ms;
}
.acao-secundaria:hover {
  background: var(--superficie-suave);
  border-color: var(--verde-escuro);
}
.acao-cep,
.botao-voltar {
  border: 1px solid var(--borda);
  background: var(--superficie-suave);
  color: var(--verde);
  font-size: 14px;
  gap: 7px;
}
.acao-cep {
  min-height: 52px;
  padding: 11px 14px;
}
.botao-voltar {
  min-height: 44px;
  padding: 9px 16px;
}
.botao-voltar svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  transition: transform 220ms;
}
.acao-cep:hover:not(:disabled),
.botao-voltar:hover {
  background: #e7f0ec;
  border-color: #9db9ab;
}
.acao-cep:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.botao-login {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 2px 0;
  border-bottom: 1px solid transparent;
  color: var(--verde) !important;
  font-size: inherit;
  font-weight: 600;
  transition:
    border-color 180ms,
    color 180ms;
}
.botao-login:hover {
  color: var(--verde-escuro) !important;
  border-bottom-color: var(--verde);
}
.cartao-registro .acao-conta {
  min-height: 52px;
  font-size: 15px;
}
@media (max-width: 480px) {
  .acao-cep {
    padding-inline: 12px;
  }
}
.pagina-formulario::before {
  animation: aproximar-acesso 5s cubic-bezier(0.2, 0.7, 0.3, 1) both;
}
.apresentacao-biblioteca {
  animation: revelar-painel 450ms ease-out both;
}
.convite-biblioteca {
  animation: entrada-conta 450ms 180ms both;
}
.cartao-cadastro {
  animation: abrir-formulario 420ms 20ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
.cabecalho-formulario {
  animation: entrada-conta 360ms 60ms both;
}
.conteudo-etapa > * {
  animation: entrada-conta 320ms 80ms both;
}
.conteudo-etapa > :nth-child(2) {
  animation-delay: 125ms;
}
.conteudo-etapa > :nth-child(3) {
  animation-delay: 170ms;
}
.conteudo-etapa > :nth-child(n + 4) {
  animation-delay: 215ms;
}
.etapa-avancar-enter-active,
.etapa-voltar-enter-active {
  transition:
    opacity 220ms,
    transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.etapa-avancar-leave-active,
.etapa-voltar-leave-active {
  transition:
    opacity 140ms,
    transform 180ms;
}
.etapa-avancar-enter-from,
.etapa-voltar-leave-to {
  opacity: 0;
  transform: translateX(18px);
}
.etapa-voltar-enter-from,
.etapa-avancar-leave-to {
  opacity: 0;
  transform: translateX(-18px);
}
.acao-conta,
.acao-secundaria,
.acao-cep,
.botao-voltar {
  transition:
    background-color 220ms,
    border-color 220ms,
    box-shadow 220ms,
    transform 220ms;
}
.acao-conta:not(:disabled):active,
.acao-secundaria:active,
.acao-cep:not(:disabled):active,
.botao-voltar:active {
  transform: translateY(1px) scale(1);
}
.erro-campo,
.aviso-conta {
  animation: entrada-conta 250ms both;
}
@media (hover: hover) and (pointer: fine) {
  .acao-conta:hover:not(:disabled),
  .acao-secundaria:hover {
    transform: translateY(-3px);
    box-shadow: 0 9px 22px #0e432926;
  }
  .acao-cep:hover:not(:disabled),
  .botao-voltar:hover {
    transform: translateY(-2px);
  }
  .acao-conta:hover .icone-acao {
    transform: translateX(5px);
  }
  .botao-voltar:hover svg {
    transform: translateX(-3px);
  }
}
@keyframes entrada-conta {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes abrir-formulario {
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes revelar-painel {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes aproximar-acesso {
  from {
    transform: scale(1.035);
  }
  to {
    transform: scale(1);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pagina-formulario::before,
  .pagina-conta *,
  .pagina-conta *::before,
  .pagina-conta *::after {
    animation: none !important;
    transition: none !important;
  }
}

.cartao-cadastro {
  width: 100%;
  min-width: 0;
  padding: 38px 44px;
  background: var(--superficie);
  border: 1px solid #ffffffa8;
  border-radius: var(--raio-cartao);
  box-shadow:
    0 24px 70px #061f1338,
    0 3px 12px #08251714;
}
.cartao-cadastro::before {
  content: "";
  display: block;
  width: 64px;
  height: 4px;
  margin-bottom: var(--espaco-m);
  border-radius: 4px;
  background: linear-gradient(90deg, var(--verde), var(--esmeralda));
}
.cartao-registro {
  padding: 32px 40px;
}
.cabecalho-formulario {
  margin-bottom: 24px;
  text-align: left;
}
.cabecalho-formulario h1 {
  margin: 0;
  font-size: var(--titulo-pagina);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.04em;
  color: var(--tinta);
}
.cartao-registro .cabecalho-formulario h1 {
  font-size: 32px;
  letter-spacing: -0.8px;
}
.subtitulo-formulario {
  color: var(--suave);
  margin: 10px 0 0;
  font-size: 16px;
  line-height: 1.6;
}
.passo-cadastro {
  display: block;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--suave);
  margin-bottom: 9px;
}
.progresso-cadastro {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--espaco-p);
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
}
.progresso-cadastro li {
  position: relative;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px clamp(5px, 1vw, 12px);
  border: 1px solid var(--borda);
  border-radius: 12px;
  background: var(--superficie);
  font-size: 13px;
  transition:
    border-color 240ms,
    background-color 240ms,
    color 240ms;
  line-height: 1.5;
  color: var(--suave);
}
.progresso-cadastro li.etapa-ativa,
.progresso-cadastro li.etapa-concluida {
  border-color: var(--verde);
  color: var(--verde);
  background: var(--verde-suave);
}
.progresso-cadastro li.etapa-ativa {
  box-shadow: 0 2px 8px #22a76512;
  font-weight: 650;
}
.formulario-conta {
  scroll-margin-top: 20px;
}
.campos-cadastro {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;
}
.conteudo-etapa {
  display: grid;
  gap: 22px;
}
.cartao-registro .conteudo-etapa {
  gap: 16px;
}
.linha-conta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
}
.acoes-etapa {
  display: flex;
}
.rodape-formulario {
  margin-top: 18px;
}
.campo-cep {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 10px;
  align-items: end;
}
.dica-cep {
  color: var(--suave);
  font-size: 12px;
  line-height: 1.5;
  margin: -6px 0 0;
}
.aviso-conta {
  color: var(--erro);
  background: #fff3f4;
  border: 1px solid #f0d7dc;
  border-radius: 8px;
  font-size: 13px;
  padding: 12px 14px;
  margin: 0;
  line-height: 1.6;
}
.acesso-existente {
  margin-top: 20px;
  text-align: center;
  color: var(--suave);
  font-size: 14px;
  line-height: 1.5;
}
.acesso-existente p {
  margin: 0;
}
.acesso-existente .botao-login {
  margin-left: 5px;
}
.acoes-login {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 18px;
  margin-top: 4px;
}
.sucesso-cadastro {
  text-align: center;
}
.sucesso-cadastro h1 {
  font-size: 32px;
  letter-spacing: -0.8px;
  margin: 20px 0 14px;
  line-height: 1.2;
}
.sucesso-cadastro p {
  color: var(--suave);
  margin-bottom: 28px;
}
.sucesso-cadastro .acao-conta {
  display: flex;
  margin-bottom: 14px;
}
.sucesso-cadastro .botao-voltar {
  width: 100%;
}
.estado-login {
  color: var(--suave);
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
}
.cartao-login > .aviso-conta {
  margin-bottom: 20px;
}
.conta-conectada {
  display: grid;
  gap: 22px;
}
.icone-sucesso {
  display: block;
  margin: 0 auto;
  color: var(--verde);
}
.acao-conta .icone-acao {
  width: 20px;
  height: 20px;
  margin-left: 12px;
  transition: transform 220ms;
}
@media (max-width: 1250px) {
  .cartao-cadastro {
    padding: 36px;
  }
  .cartao-registro {
    padding: 30px;
  }
}
@media (max-width: 480px) {
  .cartao-cadastro,
  .cartao-registro {
    padding: 26px 20px;
    border-radius: 16px;
  }
  .cabecalho-formulario {
    margin-bottom: 24px;
  }
  .cabecalho-formulario h1 {
    font-size: clamp(25px, 7.5vw, 32px);
  }
  .cartao-registro .cabecalho-formulario h1 {
    font-size: 28px;
  }
  .subtitulo-formulario {
    font-size: 15px;
  }
  .linha-conta {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .campo-cep {
    gap: 8px;
  }
  .acoes-login {
    gap: 12px;
  }
  .acoes-login .acao-conta,
  .acoes-login .acao-secundaria {
    padding-inline: 12px;
    font-size: 15px;
  }
  .acoes-login .icone-acao {
    flex-shrink: 0;
    margin-left: 8px;
    width: 18px;
    height: 18px;
  }
}

.progresso-cadastro li > span:first-child {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 23px;
  height: 23px;
  border: 1px solid var(--borda);
  border-radius: 50%;
  background: var(--superficie-suave);
  color: var(--suave);
  font-size: 11px;
  font-weight: 600;
  transition:
    color 240ms,
    border-color 240ms,
    background-color 240ms;
}
.progresso-cadastro li:is(.etapa-ativa, .etapa-concluida) > span:first-child {
  border-color: var(--verde);
  background: var(--verde);
  color: var(--superficie);
}
.cartao-registro .erro-campo {
  color: var(--erro);
  font-size: 13px;
  line-height: 1.45;
}
.cartao-registro .campo-conta:has([aria-invalid="true"]) label {
  color: var(--erro);
}
@media (max-width: 400px) {
  .progresso-cadastro li {
    flex-direction: column;
    padding: 6px 3px;
    gap: 4px;
  }
}
</style>
