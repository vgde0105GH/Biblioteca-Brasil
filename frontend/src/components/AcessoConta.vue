<script setup lang="ts">
import { ArrowRight, CircleCheck } from "@lucide/vue";
import LayoutConta from "@/components/LayoutConta.vue";
import CampoTexto from "@/components/input/CampoTexto.vue";
import CampoSenha from "@/components/input/CampoSenha.vue";
import { usarAcessoConta } from "@/composables/usarAcessoConta";
import { nomesPerfis } from "@/interfaces/conta-autenticada.interface";

const propriedades = withDefaults(defineProps<{ somenteDev?: boolean }>(), {
  somenteDev: false,
});
const { email, senha, conta, enviando, consultando, mensagem, entrar, sair } =
  usarAcessoConta(propriedades.somenteDev);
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
        <p v-if="!conta" class="subtitulo-formulario">
          {{
            somenteDev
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
          <div class="acoes-login">
            <RouterLink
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
      <footer v-if="!somenteDev && !conta" class="acesso-existente">
        <RouterLink class="botao-login" :to="{ name: 'login-dev' }"
          >Área de desenvolvedores</RouterLink
        >
      </footer>
    </section>
  </LayoutConta>
</template>
