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
        <span>Biblioteca <strong class="cores-brasil">Brasil</strong></span>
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

<style scoped src="@/assets/menu-lateral.css"></style>
