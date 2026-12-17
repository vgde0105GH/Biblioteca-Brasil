<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  BookOpen,
  LayoutDashboard,
  Library,
  Handshake,
  Shapes,
  BookCheck,
  CalendarDays,
  Heart,
  UserRound,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
} from "@lucide/vue";
import { atualizarSessao, usarSessao } from "@/composables/usarSessao";
import { sairDaConta } from "@/services/api";
const { conta } = usarSessao();
const rota = useRoute();
const roteador = useRouter();
const aberto = ref(false);
const botaoMenu = ref<HTMLButtonElement | null>(null);
function fecharMenu() {
  if (!aberto.value) return;
  aberto.value = false;
  botaoMenu.value?.focus();
}
const saindo = ref(false);
const erro = ref("");
const atalhos = [
  { caminho: "/feed", nome: "Explorar livros", icone: Library },
  { caminho: "/generos", nome: "Gêneros literários", icone: Shapes },
  { caminho: "/emprestimos", nome: "Empréstimos", icone: Handshake },
  { caminho: "/lidos", nome: "Livros lidos", icone: BookCheck },
  { caminho: "/agendados", nome: "Agendados", icone: CalendarDays },
  { caminho: "/favoritos", nome: "Favoritos", icone: Heart },
];
watch(
  () => rota.path,
  () => {
    aberto.value = false;
  },
);
async function sair() {
  saindo.value = true;
  erro.value = "";
  try {
    await sairDaConta();
    atualizarSessao(null);
    await roteador.push("/login");
  } catch {
    erro.value = "Não foi possível sair. Tente novamente.";
  } finally {
    saindo.value = false;
  }
}
</script>

<template>
  <aside class="menu-lateral" @keydown.esc="fecharMenu">
    <div class="marca-menu">
      <RouterLink to="/" aria-label="Biblioteca Brasil — início">
        <BookOpen :size="30" :stroke-width="1.6" aria-hidden="true" />
        <span>Biblioteca <strong>Brasil</strong></span>
      </RouterLink>
      <button
        ref="botaoMenu"
        class="alternar-menu"
        :aria-expanded="aberto"
        aria-controls="navegacao-leitor"
        :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
        @click="aberto = !aberto"
      >
        <X v-if="aberto" :size="22" aria-hidden="true" /><Menu
          v-else
          :size="22"
          aria-hidden="true"
        />
      </button>
    </div>
    <div
      id="navegacao-leitor"
      class="conteudo-menu"
      :class="{ 'menu-aberto': aberto }"
    >
      <div class="interior-menu">
        <span class="rotulo-menu">Seu espaço de leitura</span>
        <nav aria-label="Navegação do leitor">
          <RouterLink
            v-if="conta?.nivelAcesso === 'admin'"
            to="/administracao"
            :class="{ 'secao-admin': rota.path.startsWith('/administracao/') }"
            class="link-menu"
            ><LayoutDashboard
              :size="19"
              aria-hidden="true"
            />Administração</RouterLink
          >
          <RouterLink
            v-for="atalho in atalhos"
            :key="atalho.caminho"
            :to="atalho.caminho"
            class="link-menu"
          >
            <component
              :is="atalho.icone"
              :size="19"
              :stroke-width="1.7"
              aria-hidden="true"
            />{{ atalho.nome }}
          </RouterLink>
        </nav>
        <div class="base-menu">
          <RouterLink to="/#bibliotecas" class="convite-menu"
            >Nossas bibliotecas <ArrowUpRight :size="17" aria-hidden="true"
          /></RouterLink>
          <RouterLink to="/perfil" class="link-menu"
            ><UserRound :size="19" aria-hidden="true" />Conta e
            perfil</RouterLink
          >
          <button class="link-menu sair-menu" :disabled="saindo" @click="sair">
            <LogOut :size="19" aria-hidden="true" />{{
              saindo ? "Saindo…" : "Sair da conta"
            }}
          </button>
          <p v-if="erro" class="erro-menu" role="alert">{{ erro }}</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.menu-lateral {
  backdrop-filter: blur(12px);
  border-right: 1px solid var(--vidro);
  position: sticky;
  top: 0;
  flex: 0 0 244px;
  display: flex;
  flex-direction: column;
  height: 100dvh;
  padding: 32px 18px 20px;
  background:
    radial-gradient(ellipse at top right, #22a76529, transparent 40%),
    radial-gradient(ellipse at bottom left, #22a76518, transparent 48%),
    #061a10fa;
  color: #f4f8f6;
  overflow-y: auto;
}
.marca-menu {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--vidro);
}
.marca-menu a {
  display: flex;
  align-items: center;
  gap: 11px;
  color: white;
  text-decoration: none;
}
.marca-menu span {
  max-width: 140px;
  font-size: 19px;
  line-height: 1.2;
  letter-spacing: -0.6px;
}
.marca-menu strong {
  display: block;
  width: fit-content;
  font-weight: 650;
}
.marca-menu svg {
  flex-shrink: 0;
  color: var(--menta);
}
.conteudo-menu,
.interior-menu {
  display: flex;
  flex: 1;
  flex-direction: column;
}
.rotulo-menu {
  margin: 0 12px 14px;
  color: #a4c4b4;
  font-size: 10px;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  font-weight: 600;
}
nav {
  display: grid;
  gap: 5px;
}
.link-menu {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  padding: 12px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: #dcebe3;
  font-size: 14px;
  font-weight: 450;
  text-decoration: none;
  line-height: 1.5;
  position: relative;
  transition:
    scale var(--resposta),
    background-color 180ms,
    color 180ms,
    transform var(--fluidez),
    border-color var(--fluidez),
    box-shadow var(--fluidez);
}
.link-menu svg {
  flex-shrink: 0;
}
.link-menu:hover {
  background: #ffffff0c;
  color: white;
}
.link-menu:active {
  background: #22a76544;
}
.link-menu:is(.router-link-active, .secao-admin) svg {
  color: var(--menta);
}
.link-menu:is(.router-link-active, .secao-admin) {
  color: #fff;
  background: linear-gradient(95deg, #22a76540, #22a76514);
  border-color: #22a76545;
  box-shadow:
    inset 0 0 18px #22a76512,
    0 3px 20px #22a76518;
  font-weight: 600;
}
.link-menu:is(.router-link-active, .secao-admin)::before {
  content: "";
  position: absolute;
  left: -1px;
  width: 3px;
  height: 58%;
  border-radius: 4px;
  background: var(--menta);
  box-shadow: 0 0 13px var(--esmeralda);
  view-transition-name: marcador-menu;
  animation: marcar-menu 340ms ease-out;
}
@keyframes marcar-menu {
  from {
    opacity: 0;
    transform: scaleY(0.05);
  }
  to {
    opacity: 1;
    transform: scaleY(1);
  }
}
.base-menu {
  display: grid;
  gap: 4px;
  margin-top: auto;
  padding-top: 40px;
}
.convite-menu {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 8px 18px;
  padding: 18px 4px;
  border-top: 1px solid #ffffff1c;
  border-bottom: 1px solid #ffffff1c;
  color: #d7e8e0;
  font-size: 12px;
  text-decoration: none;
}
.convite-menu:hover {
  color: var(--menta);
}
.sair-menu {
  width: 100%;
  background: transparent;
  text-align: left;
}
.sair-menu:disabled {
  opacity: 0.6;
}
.erro-menu {
  margin: 8px 12px !important;
  font-size: 12px;
  color: #ffd5d5 !important;
}
.alternar-menu {
  display: none;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  border: 1px solid #ffffff32;
  border-radius: 10px;
  background: #ffffff0a;
  color: white;
}
@media (max-width: 900px) {
  .menu-lateral {
    border-bottom: 1px solid var(--vidro);
    position: relative;
    flex: none;
    width: 100%;
    height: auto;
    padding: 16px 22px;
    overflow: visible;
  }
  .marca-menu {
    padding: 0;
    margin: 0;
    border: 0;
  }
  .marca-menu span {
    max-width: none;
    font-size: 18px;
  }
  .marca-menu strong {
    display: inline;
  }
  .alternar-menu {
    display: flex;
  }
  .conteudo-menu {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    opacity: 0;
    transition:
      grid-template-rows var(--fluidez),
      opacity 220ms,
      visibility var(--fluidez);
  }
  .interior-menu {
    overflow: hidden;
    min-height: 0;
  }
  .rotulo-menu {
    padding-top: 22px;
  }
  .conteudo-menu.menu-aberto {
    grid-template-rows: 1fr;
    opacity: 1;
    visibility: visible;
  }
  nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .base-menu {
    padding-top: 16px;
  }
  .convite-menu {
    margin-bottom: 8px;
  }
}
@media (max-width: 480px) {
  .menu-lateral {
    padding-inline: 18px;
  }
  nav {
    grid-template-columns: 1fr;
  }
}
</style>
