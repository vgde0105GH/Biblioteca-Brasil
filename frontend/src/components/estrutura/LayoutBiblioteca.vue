<script setup lang="ts">
import MenuLateral from "./MenuLateral.vue";
import CabecalhoPagina from "./CabecalhoPagina.vue";
defineProps<{ titulo: string; descricao?: string }>();
</script>

<template>
  <div class="area-biblioteca">
    <a class="pular-area" href="#conteudo-biblioteca">Ir para o conteúdo</a>
    <MenuLateral />
    <div class="coluna-biblioteca">
      <main id="conteudo-biblioteca" class="conteudo-biblioteca" tabindex="-1">
        <CabecalhoPagina :titulo="titulo" :descricao="descricao" />
        <div class="corpo-biblioteca"><slot /></div>
      </main>
      <footer class="rodape-area">
        <span>Biblioteca Brasil</span>
        <RouterLink to="/termos-de-uso">Termos de uso e privacidade</RouterLink>
      </footer>
    </div>
  </div>
</template>

<style>
.area-biblioteca {
  display: flex;
  min-height: 100dvh;
  background: var(--superficie-suave);
  color: var(--tinta);
}
.area-biblioteca .coluna-biblioteca {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}
.conteudo-biblioteca {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: var(--espaco-gg) clamp(24px, 3.2vw, 56px);
  flex: 1;
}
.corpo-biblioteca {
  animation: revelar-pagina 300ms ease-out backwards;
}
.area-biblioteca :is(h1, h2, h3, p) {
  margin: 0;
}
.area-biblioteca h2 {
  color: var(--tinta);
  font-size: clamp(20px, 2vw, 24px);
  line-height: 1.3;
  letter-spacing: -0.6px;
  font-weight: 650;
}
.area-biblioteca h3 {
  line-height: 1.45;
  font-weight: 600;
}
.area-biblioteca p {
  color: var(--suave);
}
.rodape-area {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px clamp(24px, 3.2vw, 56px);
  border-top: 1px solid var(--borda);
  color: var(--suave);
  font-size: 12px;
}
.rodape-area a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--suave);
  text-underline-offset: 4px;
}
.rodape-area a:hover {
  color: var(--verde);
}
.pular-area {
  position: fixed;
  top: -100px;
  left: 12px;
  z-index: 30;
  padding: 12px 18px;
  border-radius: 8px;
  background: white;
  color: var(--verde);
}
.pular-area:focus {
  top: 12px;
}
@media (max-width: 900px) {
  .area-biblioteca {
    flex-direction: column;
  }
  .conteudo-biblioteca {
    padding: 28px 24px;
  }
}
@media (max-width: 480px) {
  .conteudo-biblioteca {
    padding: 24px 18px;
  }
  .rodape-area {
    padding: 20px 18px;
    flex-wrap: wrap;
    gap: 4px 20px;
  }
}
.area-biblioteca .titulo-secao h2,
.area-biblioteca .resumo-administracao ~ h2 {
  padding-left: 14px;
  position: relative;
}
.area-biblioteca .titulo-secao h2::before,
.area-biblioteca .resumo-administracao ~ h2::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.15em;
  height: 1em;
  width: 4px;
  background: var(--esmeralda);
  border-radius: 6px;
}
.area-biblioteca .mensagem-inventario,
.area-biblioteca .mensagem-perfil {
  padding: 18px 20px;
  margin: 18px 0;
  border: var(--linha-cartao);
  background: var(--superficie);
  box-shadow: var(--sombra-cartao);
  border-radius: var(--raio-cartao);
}
.area-biblioteca [role="alert"] {
  color: var(--erro);
}
</style>
<style>
.titulo-secao {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}
.titulo-secao p {
  margin-top: 8px;
  font-size: 14px;
}
.quantidade-acervo {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border: var(--linha-cartao);
  border-radius: 999px;
  color: var(--verde);
  background: var(--verde-suave);
  font-size: 12px;
}
.grade-acervo {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 188px), 1fr));
  gap: var(--espaco-g);
}
.filtros-acervo {
  box-shadow: var(--sombra-cartao);
  padding: 24px;
  margin-bottom: 32px;
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
  background: #fff;
}
.filtros-acervo .titulo-secao {
  margin-bottom: 18px;
}
.filtros-acervo h2 {
  font-size: 17px;
  letter-spacing: -0.3px;
}
.lista-generos {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.filtro-genero {
  max-width: 100%;
  overflow-wrap: anywhere;
  font-weight: 600;
  transition:
    color var(--resposta),
    background-color var(--resposta),
    box-shadow var(--fluidez),
    scale var(--resposta),
    border-color var(--resposta);
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 9px 16px;
  border: var(--linha-cartao);
  border-radius: 999px;
  background: #fff;
  color: var(--suave);
  font-size: 12px;
}
.filtro-genero:hover {
  background: var(--superficie-suave);
  border-color: var(--esmeralda);
}
.filtro-genero[aria-pressed="true"] {
  background: var(--verde);
  box-shadow: var(--sombra-botao);
  border-color: var(--verde);
  color: white;
  font-weight: 600;
}
.limpar-filtros {
  min-height: 44px;
  padding: 6px 0;
  border: 0;
  background: transparent;
  color: var(--verde);
  font-size: 12px;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.lista-leituras {
  display: grid;
  gap: 16px;
}
.item-leitura {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  padding: 24px;
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
  background: var(--superficie);
  box-shadow: var(--sombra-cartao);
}

.dados-leitura {
  flex: 1;
  min-width: min(100%, 180px);
}
.dados-leitura h3 {
  margin-bottom: 8px;
  font-size: 17px;
}
.dados-leitura p {
  font-size: 13px;
  margin-bottom: 8px;
}
.dados-leitura small {
  font-size: 12px;
  color: var(--suave);
}
@media (max-width: 480px) {
  .titulo-secao {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 12px;
  }
  .filtros-acervo,
  .item-leitura {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .item-leitura > .capa-compacta {
    margin-inline: auto;
  }
  .item-leitura .dados-leitura {
    flex-basis: 100%;
    min-width: 0;
  }
}

.grade-acervo .catalogo-move {
  transition: transform var(--fluidez);
}
.grade-acervo .catalogo-leave-active {
  transition: opacity 140ms;
}
.catalogo-leave-to {
  opacity: 0;
}

@media (min-width: 360px) and (max-width: 540px) {
  .grade-acervo {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}
.filtro-genero svg {
  flex: none;
  width: 0;
  opacity: 0;
  transform: scale(0.6);
  transition:
    width var(--resposta),
    margin var(--resposta),
    opacity var(--resposta),
    transform var(--fluidez);
}
.filtro-genero[aria-pressed="true"] svg {
  width: 14px;
  margin-left: 8px;
  opacity: 1;
  transform: scale(1);
}
</style>
