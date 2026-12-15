<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { Heart, Star } from "@lucide/vue";
import JanelaDialogo from "@/components/layout/JanelaDialogo.vue";
import CapaLivro from "./CapaLivro.vue";
import { usarFavoritos } from "@/composables/usarFavoritos";
import type { Livro } from "@/interfaces/livro.interface";
const propriedades = defineProps<{ livro: Livro }>();
const emitir = defineEmits<{ fechar: [] }>();
const roteador = useRouter();
const { estaNosFavoritos, alternarFavorito } = usarFavoritos();
const favorito = computed(() => estaNosFavoritos(propriedades.livro.id));
const emprestimoSolicitado = ref(false);
const retiradaAgendada = ref(false);
const mensagemAgendamento = ref("");
interface LeituraAgendada {
  codigo: string;
  titulo: string;
  autor: string;
  descricao: string;
  capa: string;
  dataAgendada: string;
  prazoLeitura: string;
}
function agendarRetirada() {
  mensagemAgendamento.value = "";
  try {
    const salvos: LeituraAgendada[] = JSON.parse(
      localStorage.getItem("livrosAgendados") ?? "[]",
    );
    if (!Array.isArray(salvos)) throw new Error("Agenda local inválida.");
    const livro = propriedades.livro;
    const codigo = String(livro.id);
    if (!salvos.some((item) => item.codigo === codigo)) {
      const hoje = new Date();
      const prazo = new Date();
      prazo.setDate(hoje.getDate() + 14);
      salvos.push({
        codigo,
        titulo: livro.titulo,
        autor: livro.autor,
        descricao: "Leitura selecionada no acervo da Biblioteca Brasil.",
        capa: livro.capa,
        dataAgendada: hoje.toLocaleDateString("pt-BR"),
        prazoLeitura: prazo.toLocaleDateString("pt-BR"),
      });
      localStorage.setItem("livrosAgendados", JSON.stringify(salvos));
    }
    retiradaAgendada.value = true;
    emitir("fechar");
    void roteador.push("/agendados");
  } catch {
    mensagemAgendamento.value =
      "Não foi possível salvar na agenda deste navegador. Tente novamente.";
  }
}
</script>
<template>
  <JanelaDialogo titulo-id="titulo-detalhes" @fechar="$emit('fechar')">
    <div class="detalhes-livro">
      <div class="abertura-detalhes">
        <CapaLivro
          :capa="livro.capa"
          :titulo="livro.titulo"
          :autor="livro.autor"
        />
        <div>
          <span class="genero-detalhes">{{ livro.genero }}</span>
          <h2 id="titulo-detalhes">{{ livro.titulo }}</h2>
          <p class="autor-detalhes">{{ livro.autor }}</p>
          <p v-if="livro.nota" class="nota-detalhes">
            <Star :size="16" aria-hidden="true" />{{
              livro.nota.toLocaleString("pt-BR")
            }}
            <span>de 5</span>
          </p>
          <button
            class="botao-padrao secundario botao-favorito"
            :aria-pressed="favorito"
            @click="alternarFavorito(livro)"
          >
            <Heart
              :fill="favorito ? 'currentColor' : 'none'"
              :size="18"
              aria-hidden="true"
            />{{
              favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"
            }}
          </button>
        </div>
      </div>
      <section class="secao-detalhes">
        <h3>Sobre esta leitura</h3>
        <p>
          Explore {{ livro.titulo }}, de {{ livro.autor }}, e descubra uma nova
          história no gênero {{ livro.genero.toLocaleLowerCase("pt-BR") }}.
        </p>
      </section>
      <section class="secao-detalhes">
        <h3>Informações do livro</h3>
        <dl class="informacoes-detalhes">
          <div>
            <dt>Autor</dt>
            <dd>{{ livro.autor }}</dd>
          </div>
          <div>
            <dt>Gênero</dt>
            <dd>{{ livro.genero }}</dd>
          </div>
        </dl>
      </section>
      <section class="secao-detalhes">
        <h3>Empréstimo e retirada</h3>
        <p>
          A agenda é salva neste navegador. A retirada depende de confirmação na
          biblioteca.
        </p>
        <p v-if="mensagemAgendamento" role="alert">{{ mensagemAgendamento }}</p>
        <div class="acoes-detalhes">
          <button
            class="botao-padrao"
            :disabled="emprestimoSolicitado"
            @click="emprestimoSolicitado = true"
          >
            {{
              emprestimoSolicitado
                ? "Solicitação selecionada"
                : "Solicitar empréstimo"
            }}</button><button
            class="botao-padrao secundario"
            :disabled="retiradaAgendada"
            @click="agendarRetirada"
          >
            {{ retiradaAgendada ? "Retirada selecionada" : "Agendar retirada" }}
          </button>
        </div>
        <p
          v-if="emprestimoSolicitado || retiradaAgendada"
          class="aviso-previa"
          role="status"
        >
          Opção selecionada nesta prévia. Nenhum empréstimo foi confirmado.
        </p>
      </section>
    </div>
  </JanelaDialogo>
</template>
<style scoped>
.detalhes-livro {
  padding-top: 20px;
}
.abertura-detalhes {
  display: grid;
  grid-template-columns: minmax(0, 190px) minmax(0, 1fr);
  align-items: center;
  gap: 30px;
}
.genero-detalhes {
  display: inline-block;
  font-size: 12px;
  color: var(--verde);
  background: #eff5ef;
  padding: 5px 10px;
  border-radius: 6px;
}
h2 {
  margin: 14px 0 10px;
  color: var(--verde-escuro);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.8px;
}
.autor-detalhes {
  margin: 0 0 18px;
  color: var(--suave);
  font-size: 14px;
}
.nota-detalhes {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 20px;
  font-size: 13px;
  color: #87671c;
}
.nota-detalhes span {
  color: var(--suave);
}
.secao-detalhes {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--borda);
}
.secao-detalhes h3 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 600;
}
.secao-detalhes p {
  margin: 0;
  color: var(--suave);
  font-size: 14px;
  line-height: 1.8;
}
.informacoes-detalhes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 0;
}
dt {
  color: var(--suave);
  font-size: 12px;
}
dd {
  margin: 6px 0 0;
  font-size: 14px;
}
.acoes-detalhes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}
.secao-detalhes .aviso-previa {
  margin-top: 16px;
  color: var(--verde);
}
@media (max-width: 540px) {
  .abertura-detalhes {
    grid-template-columns: 1fr;
  }
  .abertura-detalhes > :first-child {
    width: 180px;
    margin-inline: auto;
  }
  .acoes-detalhes > button {
    width: 100%;
  }
}
</style>
