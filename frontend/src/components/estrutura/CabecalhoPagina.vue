<script setup lang="ts">
import { ref } from "vue";
import { Bell, UserRound } from "@lucide/vue";
defineProps<{ titulo: string; descricao?: string }>();
const notificacoes = ref<HTMLDetailsElement | null>(null);
function fecharNotificacoes() {
  if (!notificacoes.value) return;
  notificacoes.value.open = false;
  notificacoes.value.querySelector("summary")?.focus();
}
</script>

<template>
  <header class="cabecalho-pagina">
    <div>
      <span class="rotulo-pagina">Biblioteca Brasil</span>
      <h1>{{ titulo }}</h1>
      <p v-if="descricao">{{ descricao }}</p>
    </div>
    <div class="atalhos-cabecalho">
      <details
        ref="notificacoes"
        class="notificacoes"
        @keydown.esc="fecharNotificacoes"
      >
        <summary aria-label="Notificações">
          <Bell :size="20" :stroke-width="1.7" aria-hidden="true" />
        </summary>
        <div class="painel-notificacoes">
          <strong>Notificações</strong>
          <p>Acompanhe as datas de retirada e devolução na sua conta.</p>
          <RouterLink to="/emprestimos">Ver meus empréstimos</RouterLink>
        </div>
      </details>
      <RouterLink to="/perfil" class="atalho-perfil"
        ><UserRound :size="19" aria-hidden="true" /><span
          >Minha conta</span
        ></RouterLink
      >
    </div>
  </header>
</template>

<style scoped>
.cabecalho-pagina {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  position: relative;
  z-index: 2;
  animation: revelar-pagina 360ms ease-out backwards;
  padding-bottom: 24px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--borda);
}
.rotulo-pagina {
  display: block;
  margin-bottom: 7px;
  color: var(--verde);
  font-size: 11px;
  letter-spacing: 1.5px;
  font-weight: 650;
  text-transform: uppercase;
}
.cabecalho-pagina h1 {
  font-size: var(--titulo-pagina);
  color: var(--tinta);
  font-weight: 720;
  letter-spacing: -1.1px;
  line-height: 1.2;
}
.cabecalho-pagina p {
  margin-top: 10px;
  max-width: 620px;
  font-size: 14px;
}
.atalhos-cabecalho {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 12px;
}
.atalho-perfil,
summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  min-width: 44px;
  border: 1px solid var(--borda);
  border-radius: 12px;
  background: #ffffffdb;
  box-shadow: var(--sombra-cartao);
  backdrop-filter: blur(12px);
  color: var(--verde-escuro);
  text-decoration: none;
  cursor: pointer;
  transition: background-color 180ms;
}
.atalho-perfil {
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 550;
}
.atalho-perfil:hover,
summary:hover {
  background: var(--verde-suave);
  box-shadow: var(--sombra-botao);
  border-color: var(--esmeralda);
}
summary {
  list-style: none;
}
summary::-webkit-details-marker {
  display: none;
}
.notificacoes {
  position: relative;
}
.painel-notificacoes {
  position: absolute;
  z-index: 5;
  top: calc(100% + 12px);
  right: 0;
  width: min(280px, calc(100vw - 36px));
  padding: 20px;
  border: 1px solid var(--borda);
  border-radius: 16px;
  background: white;
  box-shadow: var(--sombra-elevada);
  font-size: 13px;
}
.painel-notificacoes p {
  font-size: 12px;
}
@media (max-width: 600px) {
  .atalhos-cabecalho {
    position: absolute;
    top: 0;
    right: 0;
    gap: 8px;
  }
  .atalho-perfil {
    padding: 0;
  }
  .atalho-perfil span {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .rotulo-pagina {
    display: flex;
    align-items: center;
    min-height: 44px;
    margin: 0 104px 14px 0;
    letter-spacing: 1px;
  }
  .painel-notificacoes {
    right: -52px;
  }
  .cabecalho-pagina {
    padding-bottom: 18px;
    margin-bottom: 18px;
  }
}
</style>
