<script setup lang="ts">
import { computed } from "vue";
import { ArrowRight, CircleCheck, UserRound, ShieldCheck } from "@lucide/vue";
import LayoutConta from "@/components/conta/LayoutConta.vue";
import CampoTexto from "@/components/campos/CampoTexto.vue";
import CampoSenha from "@/components/campos/CampoSenha.vue";
import { usarAcessoConta } from "@/composables/usarAcessoConta";
import { usarUnidade } from "@/composables/usarUnidade";
import { bibliotecas } from "@/dados/bibliotecas";
import { nomesPerfis } from "@/interfaces/conta-autenticada.interface";

const propriedades = withDefaults(defineProps<{ somenteDev?: boolean }>(), {
  somenteDev: false,
});
const {
  email,
  senha,
  conta,
  enviando,
  consultando,
  mensagem,
  entrar,
  sair,
  somenteAdmin,
} = usarAcessoConta(propriedades.somenteDev);
// Antes do login a API não lista unidades; os identificadores são os mesmos.
const { escolhida, escolherUnidade } = usarUnidade();
const unidade = computed({
  get: () =>
    bibliotecas.some((item) => item.identificador === escolhida.value)
      ? escolhida.value
      : "",
  set: escolherUnidade,
});
</script>

<template>
  <LayoutConta>
    <section
      class="cartao-cadastro cartao-login"
      aria-labelledby="titulo-login"
    >
      <header class="cabecalho-formulario">
        <h1 id="titulo-login">
          {{
            somenteDev
              ? "Acesso Dev"
              : conta
                ? "Bem-vindo de volta"
                : "Entre na sua conta"
          }}
        </h1>
        <p
          v-if="!conta"
          class="subtitulo-formulario"
          aria-live="polite"
          :key="String(somenteAdmin)"
        >
          {{
            somenteAdmin
              ? "Acesse o painel de administração."
              : somenteDev
                ? "Entre com sua conta de desenvolvedor."
                : "Acesse sua conta e continue sua leitura."
          }}
        </p>
      </header>
      <p v-if="mensagem" class="aviso-conta" role="alert">{{ mensagem }}</p>
      <p v-if="consultando" class="estado-login" role="status">
        Verificando sua sessão…
      </p>
      <div v-else-if="conta" class="conta-conectada">
        <CircleCheck
          class="icone-sucesso"
          :size="48"
          :stroke-width="1.4"
          aria-hidden="true"
        />
        <p class="estado-login" role="status">
          Olá, {{ conta.nome }}. Você está conectado à Biblioteca Brasil.
        </p>
        <p class="estado-login">Perfil: {{ nomesPerfis[conta.perfil] }}</p>
        <button class="acao-conta" :disabled="enviando" @click="sair">
          Sair da conta
        </button>
      </div>
      <form
        v-else
        id="formulario-cadastro"
        class="formulario-conta"
        :aria-busy="enviando"
        @submit.prevent="entrar"
      >
        <fieldset class="campos-cadastro conteudo-etapa" :disabled="enviando">
          <div
            v-if="!somenteDev"
            class="tipo-acesso"
            role="group"
            aria-label="Tipo de acesso"
          >
            <button
              type="button"
              :aria-pressed="!somenteAdmin"
              @click="
                somenteAdmin = false;
                mensagem = '';
              "
            >
              <UserRound :size="18" aria-hidden="true" />User
            </button>
            <button
              type="button"
              :aria-pressed="somenteAdmin"
              @click="
                somenteAdmin = true;
                mensagem = '';
              "
            >
              <ShieldCheck :size="18" aria-hidden="true" />Admin
            </button>
          </div>
          <CampoTexto
            id="login-email"
            v-model="email"
            rotulo="E-mail"
            tipo="email"
            autocomplete="username"
            placeholder="Digite seu e-mail"
            :maxlength="254"
          />
          <CampoSenha
            id="login-senha"
            v-model="senha"
            rotulo="Senha"
            autocomplete="current-password"
            placeholder="Digite sua senha"
          />
          <div v-if="!somenteDev && !somenteAdmin" class="campo-conta">
            <label for="login-unidade">Sua unidade</label>
            <select id="login-unidade" v-model="unidade">
              <option value="">Todas as unidades</option>
              <option
                v-for="biblioteca in bibliotecas"
                :key="biblioteca.identificador"
                :value="biblioteca.identificador"
              >
                {{ biblioteca.nome }}
              </option>
            </select>
          </div>
          <div class="acoes-login" :class="{ 'acoes-admin': somenteAdmin }">
            <RouterLink
              v-if="!somenteAdmin"
              class="acao-secundaria"
              :to="{ name: somenteDev ? 'login' : 'cadastro' }"
              >{{ somenteDev ? "Login comum" : "Cadastrar" }}</RouterLink
            >
            <button class="acao-conta" type="submit" :disabled="enviando">
              {{ enviando ? "Entrando…" : "Acessar" }}
              <ArrowRight class="icone-acao" :size="20" aria-hidden="true" />
            </button>
          </div>
        </fieldset>
      </form>
      <footer
        v-if="!somenteDev && !conta"
        class="acesso-existente acessos-restritos"
      >
        <RouterLink class="botao-login" :to="{ name: 'login-dev' }"
          >Área de desenvolvedores</RouterLink
        >
      </footer>
    </section>
  </LayoutConta>
</template>
<style scoped>
.tipo-acesso {
  position: relative;
  isolation: isolate;
  box-shadow: inset 0 0 0 1px var(--borda);
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border-radius: 14px;
  background: var(--superficie-suave);
  grid-column: 1 / -1;
}
.tipo-acesso::before {
  content: "";
  position: absolute;
  inset: 4px auto 4px 4px;
  width: calc(50% - 4px);
  border-radius: 10px;
  z-index: -1;
  background: linear-gradient(125deg, var(--verde), var(--verde-escuro));
  box-shadow: 0 3px 8px #15673e33;
  transition: transform var(--fluidez);
}
.tipo-acesso:has(button:last-child[aria-pressed="true"])::before {
  transform: translateX(100%);
}
.tipo-acesso button {
  transition: color var(--fluidez);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--verde);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
.tipo-acesso button[aria-pressed="true"] {
  color: white;
}
.tipo-acesso button:focus-visible {
  outline: 2px solid var(--verde);
  outline-offset: 2px;
}
.subtitulo-formulario {
  animation: revelar-pagina var(--fluidez);
}
.acoes-login.acoes-admin {
  grid-template-columns: 1fr;
}
.acessos-restritos {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  column-gap: 20px;
}
.acessos-restritos .botao-login {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin: 0;
}
</style>
