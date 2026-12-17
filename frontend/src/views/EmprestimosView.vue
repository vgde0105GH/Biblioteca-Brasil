<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { RouterLink } from "vue-router";

import Sidebar from "../../components/Sidebar.vue";
import Header from "../../components/Header.vue";
import Icone from "../components/Icone.vue";


interface LivroEmprestado {
  id: number;
  titulo: string;
  autor: string;
  capa?: string;
  dataRetirada: string;
  dataDevolucao: string;
}

const emprestimos = ref<LivroEmprestado[]>([]);

onMounted(() => {
  const salvos = localStorage.getItem("biblioteca_emprestimos");
  emprestimos.value = salvos ? JSON.parse(salvos) : [];
});

const quantidadeAtivos = computed(() => emprestimos.value.length);

function salvarNoNavegador() {
  localStorage.setItem("biblioteca_emprestimos", JSON.stringify(emprestimos.value));
}

function calcularDiasRestantes(dataDevolucaoIso: string): number {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const fim = new Date(dataDevolucaoIso + "T00:00:00");
  const diff = fim.getTime() - hoje.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatarData(dataIso: string): string {
  if (!dataIso) return "";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function renovarEmprestimo(id: number) {
  const item = emprestimos.value.find((l: LivroEmprestado) => l.id === id);
  if (item) {
    const dataAtual = new Date(item.dataDevolucao + "T00:00:00");
    dataAtual.setDate(dataAtual.getDate() + 7);
    item.dataDevolucao = dataAtual.toISOString().split("T")[0];
    salvarNoNavegador();
  }
}

function confirmarDevolucao(id: number, titulo: string) {
  const confirmar = window.confirm(
    `Tem certeza que deseja registrar a devolução do livro "${titulo}"?`
  );
  if (!confirmar) return;

  emprestimos.value = emprestimos.value.filter(
    (item: LivroEmprestado) => item.id !== id
  );
  salvarNoNavegador();
}
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <Header titulo="Empréstimos" />

      <section class="secao">
        <div class="titulo-secao">
          <div>
            <h2>Meus empréstimos ativos</h2>
            <p>Acompanhe os livros que estão com você e os prazos de devolução.</p>
          </div>

          <div class="contador">
            <span>{{ quantidadeAtivos }}</span>
            <p>Empréstimos ativos</p>
          </div>
        </div>

        <!-- LISTA DE EMPRÉSTIMOS -->
        <div v-if="emprestimos.length > 0" class="lista-livros">
          <article
            v-for="livro in emprestimos"
            :key="livro.id"
            class="cartao-livro"
          >
            <div class="informacoes-livro">
              <div class="capa">
                <img v-if="livro.capa" :src="livro.capa" :alt="livro.titulo" />
                <Icone v-else name="lucide:book" color="#176b43" />
              </div>

              <div class="descricao-livro">
                <h3>{{ livro.titulo }}</h3>
                <p class="autor">{{ livro.autor }}</p>

                <span
                  v-if="calcularDiasRestantes(livro.dataDevolucao) <= 3"
                  class="badge-alerta"
                >
                  <Icone name="lucide:alert-triangle" color="#b4690e" />
                  Vence em breve
                </span>
                <span v-else class="badge-ativo">
                  <span class="ponto-status"></span>
                  Em andamento
                </span>

                <div class="datas-linha">
                  <div class="data-item">
                    <Icone name="lucide:calendar" color="#176b43" />
                    <div>
                      <p>Retirado em</p>
                      <strong>{{ livro.dataRetirada }}</strong>
                    </div>
                  </div>

                  <div class="data-item">
                    <Icone name="lucide:clock" color="#176b43" />
                    <div>
                      <p>Devolução até</p>
                      <strong>
                        {{ formatarData(livro.dataDevolucao) }}
                        ({{ calcularDiasRestantes(livro.dataDevolucao) }} dias restantes)
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="acoes">
              <button class="botao-renovar" @click="renovarEmprestimo(livro.id)">
                Renovar empréstimo
              </button>

              <button
                class="botao-devolver"
                @click="confirmarDevolucao(livro.id, livro.titulo)"
              >
                Registrar devolução
              </button>
            </div>
          </article>
        </div>

        <!-- LISTA VAZIA -->
        <div v-else class="vazio">
          <Icone name="lucide:book-open" color="#176b43" />
          <h2>Nenhum empréstimo ativo</h2>
          <p>Você não possui nenhum livro emprestado no momento.</p>
          <RouterLink to="/feed" class="botao-explorar">
            Explorar livros
          </RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.pagina {
  display: flex;
  min-height: 100vh;
  background: #f5f7f5;
  font-family: Arial, sans-serif;
}

.conteudo {
  flex: 1;
  min-width: 0;
  padding: 30px;
  overflow: hidden;
}

.secao {
  margin-top: 30px;
}

.titulo-secao {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
}

.titulo-secao h2 {
  color: #123b2a;
  font-size: 24px;
  margin: 0 0 8px;
}

.titulo-secao > div > p {
  color: #68756c;
  margin: 0;
  font-size: 15px;
}

.contador {
  background: white;
  border: 1px solid #e1e9e2;
  border-radius: 10px;
  padding: 12px 20px;
  min-width: 150px;
  text-align: center;
}

.contador span {
  display: block;
  font-size: 25px;
  font-weight: bold;
  color: #176b43;
}

.contador p {
  margin: 4px 0 0;
  color: #68756c;
  font-size: 13px;
}

.lista-livros {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cartao-livro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  padding: 22px;
  background: white;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  box-shadow: 0 3px 10px #00000008;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
}

.cartao-livro:hover {
  box-shadow: 0 5px 15px #00000012;
  transform: translateY(-2px);
}

.informacoes-livro {
  display: flex;
  align-items: center;
  gap: 22px;
  flex: 1;
  min-width: 0;
}

.capa {
  width: 105px;
  height: 145px;
  min-width: 105px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eaf2ec;
  border-radius: 8px;
  overflow: hidden;
}

.capa img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.descricao-livro {
  min-width: 0;
}

.descricao-livro h3 {
  color: #123b2a;
  font-size: 20px;
  margin: 0 0 6px;
}

.autor {
  color: #68756c;
  font-weight: 600;
  margin: 0 0 12px;
  font-size: 14px;
}

.badge-ativo {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  background: #e6f4ec;
  color: #176b43;
  border-radius: 6px;
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 14px;
}

.ponto-status {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #176b43;
}

.badge-alerta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  background: #fef5e6;
  color: #b4690e;
  border-radius: 6px;
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 14px;
}

.datas-linha {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.data-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.data-item p {
  margin: 0 0 3px;
  color: #68756c;
  font-size: 12px;
}

.data-item strong {
  color: #123b2a;
  font-size: 14px;
}

.acoes {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 190px;
}

.acoes button {
  width: 100%;
  padding: 11px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.botao-renovar {
  background: white;
  color: #176b43;
  border: 1px solid #176b43;
}

.botao-renovar:hover {
  background: #edf5ef;
}

.botao-devolver {
  background: #176b43;
  color: white;
  border: 1px solid #176b43;
}

.botao-devolver:hover {
  background: #105333;
}

.vazio {
  text-align: center;
  background: white;
  padding: 60px 20px;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  color: #68756c;
}

.vazio h2 {
  color: #123b2a;
  margin: 15px 0 8px;
}

.vazio p {
  margin-bottom: 20px;
}

.botao-explorar {
  display: inline-block;
  background: #176b43;
  color: white;
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 8px;
  font-weight: bold;
}

.botao-explorar:hover {
  background: #105333;
}

@media (max-width: 850px) {
  .cartao-livro {
    flex-direction: column;
    align-items: flex-start;
  }

  .acoes {
    width: 100%;
    flex-direction: row;
  }
}

@media (max-width: 700px) {
  .pagina {
    flex-direction: column;
  }

  .conteudo {
    padding: 15px;
  }

  .titulo-secao {
    flex-direction: column;
    align-items: flex-start;
  }

  .acoes {
    flex-direction: column;
  }
}
</style>
