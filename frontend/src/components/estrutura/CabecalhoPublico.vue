<script setup lang="ts">
import { UserRound } from "@lucide/vue";
import MarcaBiblioteca from "@/components/estrutura/MarcaBiblioteca.vue";
</script>
<template>
  <header class="cabecalho-inicio cabecalho-biblioteca">
    <MarcaBiblioteca />
    <nav class="navegacao-biblioteca" aria-label="Navegação principal">
      <RouterLink :to="{ name: 'inicio', hash: '#sobre' }">Sobre</RouterLink>
      <RouterLink :to="{ name: 'inicio', hash: '#bibliotecas' }"
        >Unidades</RouterLink
      >
      <RouterLink class="entrada-cabecalho" :to="{ name: 'login' }"
        ><UserRound :size="17" aria-hidden="true" /> Entrar</RouterLink
      >
    </nav>
  </header>
</template>
<style>
.largura-institucional {
  width: min(1280px, calc(100% - 64px));
  margin-inline: auto;
}
.cabecalho-biblioteca {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  color: #fff;
}
.navegacao-biblioteca {
  display: flex;
  gap: 32px;
  align-items: center;
  font-size: 14px;
}
.navegacao-biblioteca a {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.navegacao-biblioteca .entrada-cabecalho {
  justify-content: center;
  padding: 8px 18px;
  border: 1px solid #ffffff24;
  border-radius: var(--raio-controle);
  background: var(--vidro);
  backdrop-filter: blur(12px);
  transition: background-color 180ms;
}
.navegacao-biblioteca .entrada-cabecalho:hover {
  background: #ffffff18;
}
.navegacao-biblioteca .entrada-cabecalho::after {
  display: none;
}
.navegacao-biblioteca a::after {
  content: "";
  position: absolute;
  bottom: 5px;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--menta);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 220ms;
}
.navegacao-biblioteca a:hover::after {
  transform: scaleX(1);
}
.pagina-inicio :is(section[id], h2[id]),
.pagina-documento h2[id] {
  scroll-margin-top: 28px;
}
.botao-institucional {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 54px;
  padding: 14px 26px;
  border: 1px solid #fff;
  border-radius: 10px;
  background: #fff;
  color: #0c3b24 !important;
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    transform 220ms,
    box-shadow 220ms;
}
.botao-institucional svg {
  transition: transform 220ms;
}
@media (hover: hover) and (pointer: fine) {
  .botao-institucional:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px #061b1140;
  }
  .botao-institucional:hover svg {
    transform: translateX(5px);
  }
}
.botao-institucional:active {
  transform: scale(0.98);
}
.rodape-publico .marca-biblioteca {
  gap: 12px;
}
.rodape-publico .marca-biblioteca > svg {
  width: 30px;
}
.rodape-publico .marca-biblioteca > span {
  padding-left: 12px;
  border-left-width: 1px;
  font-size: 21px;
}
.rodape-publico .marca-biblioteca strong {
  font-size: inherit;
}

@media (max-width: 700px) {
  .largura-institucional {
    width: calc(100% - 40px);
  }
  .cabecalho-biblioteca {
    flex-wrap: wrap;
    gap: 14px;
  }
  .navegacao-biblioteca {
    width: 100%;
    justify-content: space-between;
    gap: 16px;
    border-top: 1px solid #ffffff24;
    padding-top: 6px;
  }
}
@media (min-width: 560px) and (max-width: 950px) and (max-height: 500px) {
  .cabecalho-biblioteca {
    flex-wrap: nowrap;
  }
  .navegacao-biblioteca {
    width: auto;
    border: 0;
    padding-top: 0;
    gap: 24px;
  }
  .cabecalho-biblioteca .marca-biblioteca > span {
    font-size: 22px;
  }
}
</style>
