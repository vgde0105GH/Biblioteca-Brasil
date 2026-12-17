<!-- Visual das telas da administração. -->
<template></template>

<style>
.acoes-administracao {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}
.formulario-inventario {
  box-shadow: var(--sombra-cartao);
  display: grid;
  gap: 20px;
  padding: clamp(20px, 4vw, 32px);
  margin: 24px 0;
  background: var(--superficie);
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
}
.formulario-inventario h2 {
  font-size: 22px;
}
.formulario-inventario p {
  font-size: 14px;
  line-height: 1.8;
  color: var(--suave);
}
.formulario-inventario button {
  justify-self: start;
}
.formulario-inventario .erro-inventario {
  color: var(--erro);
}
.campos-inventario {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
.campos-inventario .campo-largo {
  grid-column: 1/-1;
}
.filtros-administracao {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
  margin: 24px 0;
  padding: var(--espaco-m);
  background: white;
  box-shadow: var(--sombra-cartao);
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
}
.filtros-administracao .campo-conta {
  flex: 1;
  min-width: min(100%, 220px);
}
.filtros-administracao button {
  min-height: 52px;
  flex-shrink: 0;
}
.lista-inventario {
  display: grid;
  gap: 16px;
}
.item-inventario {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  padding: 24px;
  background: var(--superficie);
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
}
.item-inventario > div {
  flex: 1;
  min-width: min(100%, 200px);
  overflow-wrap: anywhere;
}
.item-inventario h2 {
  font-size: 18px;
}
.item-inventario p {
  margin-top: 8px;
  font-size: 14px;
  color: var(--suave);
}
.rotulo-pagina {
  font-size: 11px;
  letter-spacing: 0.8px;
  color: var(--verde);
}
.quantidade-inventario,
.mensagem-inventario {
  margin: 20px 0;
  color: var(--suave);
  font-size: 14px;
}
.area-biblioteca .quantidade-inventario {
  margin-bottom: 16px;
}
.etiquetas-exemplar {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.etiqueta-exemplar {
  padding: 4px 12px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
}
.etiqueta-exemplar[data-situacao="disponivel"] {
  background: var(--verde-suave);
  color: var(--verde);
}
.etiqueta-exemplar[data-situacao="reservado"] {
  background: #fff7df;
  color: #884600;
}
.etiqueta-exemplar[data-situacao="emprestado"] {
  background: #eff6ff;
  color: #1d4ed8;
}
.etiqueta-exemplar[data-situacao="manutencao"] {
  background: #fff1f2;
  color: var(--erro);
}
.resumo-administracao ~ h2 {
  margin-bottom: var(--espaco-g);
}
.resumo-administracao {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 28px;
}
.resumo-administracao > div {
  container-type: inline-size;
  padding: clamp(16px, 2vw, 24px);
  position: relative;
  overflow: hidden;
}
.resumo-administracao > div::after {
  content: "";
  position: absolute;
  width: 112px;
  height: 112px;
  right: -42px;
  top: -36px;
  border-radius: 50%;
  background: radial-gradient(#22a76516, transparent 70%);
  transition: transform var(--fluidez);
  pointer-events: none;
}
.resumo-administracao > div:hover::after {
  transform: scale(2);
}
.resumo-administracao > div:hover dt svg {
  transform: translateY(-2px) rotate(-5deg);
}
.resumo-administracao dt svg {
  transition: transform var(--fluidez);
  color: var(--verde);
  background: var(--verde-suave);
  padding: 10px;
  width: 40px;
  height: 40px;
  border-radius: 12px;
}
.resumo-administracao .metrica-alerta svg {
  color: var(--erro);
  background: #fff1f2;
}
.resumo-administracao dt {
  display: grid;
  gap: 12px;
  overflow-wrap: anywhere;
  font-size: 14px;
  color: var(--suave);
}
.resumo-administracao dd {
  margin: 8px 0 0;
  font-size: clamp(26px, 2.2vw, 34px);
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -0.04em;
  font-weight: 600;
  color: var(--verde-escuro);
}
@media (max-width: 1100px) {
  .resumo-administracao {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 480px) {
  .resumo-administracao {
    gap: 10px;
  }
  .resumo-administracao dt {
    font-size: 12px;
    min-height: 88px;
  }
  .resumo-administracao > div {
    padding: 14px;
  }
}
@media (max-width: 600px) {
  .campos-inventario {
    grid-template-columns: 1fr;
  }
  .filtros-administracao {
    align-items: stretch;
  }
  .filtros-administracao button,
  .item-inventario > button {
    width: 100%;
  }
  .acoes-administracao > a,
  .acoes-administracao > button {
    flex: 1 1 100%;
  }
}
@container (min-width: 185px) {
  .resumo-administracao dt {
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    align-items: center;
    font-weight: 550;
  }
  .resumo-administracao dt svg {
    flex: none;
  }
}
.resumo-administracao .metrica-alerta dd {
  color: var(--erro);
}
</style>
