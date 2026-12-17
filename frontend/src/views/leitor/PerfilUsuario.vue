<script setup lang="ts">
import { ref, watch } from "vue";
import { UserRound, Check, History, BookCheck } from "@lucide/vue";
import LayoutBiblioteca from "@/components/estrutura/LayoutBiblioteca.vue";
import EstadoConsulta from "@/components/estrutura/EstadoConsulta.vue";
import { usarConsultaApi } from "@/composables/usarConsultaApi";
import { consultarPerfil, atualizarPerfil, ErroApi } from "@/services/api";
const {
  dados: perfil,
  carregando,
  erro,
  carregar,
} = usarConsultaApi(consultarPerfil, null);
const nome = ref("");
const bio = ref("");
const descricao = ref("");
const salvando = ref(false);
const mensagem = ref("");
const falha = ref("");
watch(perfil, (valor) => {
  if (valor) {
    nome.value = valor.nome;
    bio.value = valor.bio;
    descricao.value = valor.descricao;
  }
});
async function salvar() {
  if (salvando.value) return;
  salvando.value = true;
  mensagem.value = "";
  falha.value = "";
  try {
    perfil.value = await atualizarPerfil({
      nome: nome.value,
      bio: bio.value,
      descricao: descricao.value,
    });
    mensagem.value = "Perfil salvo na sua conta.";
  } catch (erro) {
    falha.value =
      erro instanceof ErroApi
        ? erro.message
        : "Não foi possível salvar seu perfil.";
  } finally {
    salvando.value = false;
  }
}
</script>
<template>
  <LayoutBiblioteca
    titulo="Conta e perfil"
    descricao="Seu jeito de fazer parte da Biblioteca Brasil."
  >
    <EstadoConsulta :carregando="carregando" :erro="erro" @tentar="carregar" />
    <template v-if="perfil && !carregando && !erro">
      <div class="grade-perfil">
        <div class="resumo-perfil">
          <section
            class="cartao-perfil cartao-interativo"
            aria-label="Seu perfil"
          >
            <div class="area-avatar">
              <span class="foto-perfil"
                ><UserRound :size="42" :stroke-width="1.3" aria-hidden="true"
              /></span>
            </div>
            <div class="apresentacao-perfil">
              <span class="rotulo-perfil">Seu perfil de leitor</span>
              <h2>{{ perfil.nome }}</h2>
              <p class="bio-perfil">
                {{ perfil.bio || "Leitor da Biblioteca Brasil" }}
              </p>
              <p>{{ perfil.email }}</p>
            </div>
          </section>
          <nav class="historico-perfil" aria-label="Histórico de leitura">
            <RouterLink class="botao-padrao secundario" to="/emprestimos"
              ><History aria-hidden="true" />Histórico de
              empréstimos</RouterLink
            ><RouterLink class="botao-padrao secundario" to="/lidos"
              ><BookCheck aria-hidden="true" />Livros lidos</RouterLink
            >
          </nav>
        </div>
        <form class="formulario-perfil painel-base" @submit.prevent="salvar">
          <h2>Sobre você</h2>
          <p class="mensagem-perfil" v-if="mensagem" role="status">
            <Check :size="18" aria-hidden="true" /> {{ mensagem }}
          </p>
          <p v-if="falha" class="erro-formulario" role="alert">{{ falha }}</p>
          <div class="campo-conta">
            <label for="perfil-nome">Nome completo</label
            ><input
              id="perfil-nome"
              v-model="nome"
              autocomplete="name"
              required
              maxlength="150"
            />
          </div>
          <div class="campo-conta">
            <label for="perfil-bio">Bio (opcional)</label
            ><input
              id="perfil-bio"
              v-model="bio"
              maxlength="150"
              placeholder="Seu jeito de ler, em poucas palavras"
            />
          </div>
          <div class="campo-conta">
            <label for="perfil-descricao">Descrição (opcional)</label
            ><textarea
              id="perfil-descricao"
              v-model="descricao"
              rows="5"
              maxlength="2000"
              placeholder="Conte sobre seus autores e leituras favoritas"
            ></textarea
            ><small class="contador-perfil"
              >{{ descricao.length.toLocaleString("pt-BR") }} / 2.000</small
            >
          </div>
          <button class="botao-padrao" :disabled="salvando">
            {{ salvando ? "Salvando…" : "Salvar alterações" }}
          </button>
        </form>
      </div>
    </template>
  </LayoutBiblioteca>
</template>
<style scoped>
.cartao-perfil {
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 32px;
  margin-bottom: 28px;
  border: var(--linha-cartao);
  border-radius: var(--raio-cartao);
  max-width: 960px;
  background: linear-gradient(145deg, #eefbf4, white 58%);
  box-shadow: var(--sombra-cartao);
}
.area-avatar {
  display: grid;
  flex-shrink: 0;
  justify-items: center;
  gap: 12px;
}
.area-avatar > .foto-perfil {
  font-size: 11px;
  color: var(--verde);
  box-shadow:
    0 0 0 5px #fff,
    var(--sombra-elevada);
}
.foto-perfil {
  position: relative;
  display: grid;
  place-items: center;
  width: 96px;
  height: 96px;
  padding: 0;
  border: 1px solid #cfded6;
  border-radius: 50%;
  background: var(--verde-suave);
  color: var(--verde);
}
.foto-perfil > img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}
.apresentacao-perfil {
  max-width: 100%;
  flex: 1;
  min-width: 0;
}
.rotulo-perfil {
  color: var(--suave);
  font-size: 14px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}
.apresentacao-perfil h2 {
  margin-top: 8px;
  font-size: clamp(22px, 2.5vw, 28px);
  overflow-wrap: anywhere;
}
.apresentacao-perfil p {
  max-width: 700px;
  margin-top: 10px;
  font-size: 14px;
}
.apresentacao-perfil .bio-perfil {
  color: var(--verde);
  font-size: 12px;
}

@media (max-width: 600px) {
  .cartao-perfil {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }
  .foto-perfil {
    width: 64px;
    height: 64px;
  }
  .apresentacao-perfil {
    min-width: 0;
  }
}
</style>
<style scoped>
.historico-perfil {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.contador-perfil {
  display: block;
  text-align: right;
  color: var(--suave);
  font-variant-numeric: tabular-nums;
}
.formulario-perfil .mensagem-perfil {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 16px;
  background: var(--verde-suave);
  color: var(--verde);
  animation: revelar-pagina var(--fluidez);
}

.grade-perfil {
  display: grid;
  align-items: start;
  gap: var(--espaco-g);
  grid-template-columns: minmax(0, 1fr);
}
.resumo-perfil {
  animation: aparecer-item 380ms backwards;
}
@media (min-width: 1150px) {
  .grade-perfil {
    grid-template-columns: minmax(285px, 0.8fr) minmax(0, 1.45fr);
  }
  .grade-perfil .cartao-perfil {
    flex-direction: column;
    align-items: flex-start;
  }
  .historico-perfil a {
    width: 100%;
    justify-content: flex-start;
  }
}
.formulario-perfil {
  animation: aparecer-item 420ms 80ms backwards;
  max-width: 960px;
  padding: clamp(20px, 4vw, 32px);
  margin-top: 0;
  background: white;
  border: 1px solid var(--borda);
  border-radius: var(--raio-cartao);
}
.formulario-perfil h2 {
  margin-bottom: 20px;
}
.campo-conta {
  margin-bottom: 20px;
}
.erro-formulario {
  color: var(--erro);
  margin-bottom: 20px;
}
.apresentacao-perfil p {
  overflow-wrap: anywhere;
}
</style>
