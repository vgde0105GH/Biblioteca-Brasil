<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { RouterLink } from "vue-router";

import Sidebar from "../../components/Sidebar.vue";
import Header from "../../components/Header.vue";
import Icone from "../components/Icone.vue";

interface LivroAgendado {
  codigo: string;
  titulo: string;
  autor: string;
  descricao: string;
  capa?: string;
  dataAgendada: string;
  prazoLeitura: string;
}

const livros = ref<LivroAgendado[]>([]);

onMounted(() => {
  const dados = localStorage.getItem("livrosAgendados");
  livros.value = dados ? JSON.parse(dados) : [];
});

const quantidadeLivros = computed(() => livros.value.length);

function removerLivro(codigo: string) {
  const confirmar = window.confirm(
    "Tem certeza que deseja remover este livro da agenda?",
  );

  if (!confirmar) return;

  livros.value = livros.value.filter(
    (livro: LivroAgendado) => livro.codigo !== codigo,
  );

  localStorage.setItem("livrosAgendados", JSON.stringify(livros.value));
}

function verDetalhes(livro: LivroAgendado) {
  alert(
    `Livro: ${livro.titulo}\nAutor: ${livro.autor}\nDescrição: ${livro.descricao || "Sem descrição."}`,
  );
}
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <Header titulo="Livros agendados" />

      <section class="secao">
        <div class="titulo-secao">
          <div>
            <h2>Minha agenda de leitura</h2>
            <p>Organize os livros que você pretende ler.</p>
          </div>

          <div class="contador">
            <span>{{ quantidadeLivros }}</span>
            <p>Livros agendados</p>
          </div>
        </div>

        <!-- LISTA DE LIVROS -->
        <div v-if="livros.length > 0" class="lista-livros">
          <article
            v-for="livro in livros"
            :key="livro.codigo"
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
                <p class="descricao">
                  {{ livro.descricao || "Livro agendado para leitura." }}
                </p>
              </div>
            </div>

            <div class="datas">
              <div class="data-item">
                <Icone name="lucide:calendar" color="#176b43" />
                <div>
                  <p>Data agendada</p>
                  <strong>{{ livro.dataAgendada }}</strong>
                </div>
              </div>

              <div class="data-item">
                <Icone name="lucide:clock" color="#176b43" />
                <div>
                  <p>Prazo de leitura</p>
                  <strong>{{ livro.prazoLeitura }}</strong>
                </div>
              </div>
            </div>

            <div class="acoes">
              <button class="botao-detalhes" @click="verDetalhes(livro)">
                <Icone name="lucide:book-open" color="#ffffff" />
                <span>Ver detalhes</span>
              </button>

              <button class="botao-remover" @click="removerLivro(livro.codigo)">
                Remover da agenda
              </button>
            </div>
          </article>
        </div>

        <!-- LISTA VAZIA -->
        <div v-else class="vazio">
          <Icone name="lucide:calendar" color="#176b43" />
          <h2>Nenhum livro agendado</h2>
          <p>Você ainda não possui livros programados para leitura.</p>
          <RouterLink to="/feed" class="botao-cadastrar">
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
  display: grid;
  grid-template-columns: minmax(0, 1fr) 250px 180px;
  align-items: center;
  gap: 25px;
  padding: 20px;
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
  gap: 20px;
  min-width: 0;
}

.capa {
  width: 105px;
  height: 135px;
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
  font-size: 19px;
  margin: 0 0 8px;
}

.descricao-livro p {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 1.5;
}

.autor {
  color: #176b43;
  font-weight: 600;
}

.descricao {
  color: #68756c;
}

.datas {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-left: 20px;
  border-left: 1px solid #e1e9e2;
}

.data-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.data-item p {
  margin: 0 0 5px;
  color: #68756c;
  font-size: 13px;
}

.data-item strong {
  color: #123b2a;
  font-size: 14px;
}

.acoes {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.acoes button {
  width: 100%;
  padding: 11px 8px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s;
}

.botao-detalhes {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #176b43;
  color: white;
  border: 1px solid #176b43;
}

.botao-detalhes:hover {
  background: #105333;
}

.botao-remover {
  background: white;
  color: #176b43;
  border: 1px solid #176b43;
}

.botao-remover:hover {
  background: #edf5ef;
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

.botao-cadastrar {
  display: inline-block;
  background: #176b43;
  color: white;
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 8px;
}

.botao-cadastrar:hover {
  background: #105333;
}

@media (max-width: 1100px) {
  .cartao-livro {
    grid-template-columns: 1fr;
  }

  .datas {
    border-left: none;
    border-top: 1px solid #e1e9e2;
    padding: 15px 0 0;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .acoes {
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
    align-items: flex-start;
    flex-direction: column;
  }

  .informacoes-livro {
    align-items: flex-start;
    gap: 12px;
  }

  .capa {
    width: 80px;
    min-width: 80px;
    height: 110px;
  }

  .datas,
  .acoes {
    flex-direction: column;
  }
}
</style>
