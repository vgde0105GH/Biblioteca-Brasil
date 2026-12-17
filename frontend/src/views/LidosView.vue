<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { RouterLink } from "vue-router";

import Sidebar from "../../components/Sidebar.vue";
import Header from "../../components/Header.vue";
import Icone from "../components/Icone.vue";

interface Livro {
  codigo: string;
  titulo: string;
  autor: string;
  editora: string;
  ano: string;
  classificacao: string;
  prateleira: string;
  estante: string;
  observacoes: string;
  dataCadastro: string;
}

const livros = ref<Livro[]>([]);

onMounted(() => {
  const dados = localStorage.getItem("livrosBiblioteca");
  livros.value = dados ? JSON.parse(dados) : [];
});

const quantidadeLivros = computed(() => livros.value.length);
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <Header titulo="Livros lidos" />

      <section class="secao">
        <div class="titulo-secao">
          <div>
            <h2>Meus livros lidos</h2>
            <p>Acompanhe os livros que você já concluiu a leitura.</p>
          </div>

          <div class="contador">
            <span>{{ quantidadeLivros }}</span>
            <p>Livros lidos</p>
          </div>
        </div>

        <!-- LISTA DE LIVROS -->
        <div v-if="livros.length > 0" class="lista-livros">
          <article
            v-for="livro in livros"
            :key="livro.codigo"
            class="cartao-livro"
          >
            <div class="capa">
              <Icone name="lucide:book" color="#176b43" />
            </div>

            <div class="informacoes">
              <h3>{{ livro.titulo }}</h3>

              <p>
                <strong>Autor:</strong>
                {{ livro.autor }}
              </p>

              <p>
                <strong>Editora:</strong>
                {{ livro.editora || "Não informada" }}
              </p>

              <p>
                <strong>Ano:</strong>
                {{ livro.ano || "Não informado" }}
              </p>

              <span class="status">
                <span class="ponto"></span>
                Concluído
              </span>
            </div>
          </article>
        </div>

        <!-- LISTA VAZIA -->
        <div v-else class="vazio">
          <Icone name="lucide:book-open" color="#176b43" />

          <h2>Nenhum livro lido</h2>

          <p>Você ainda não concluiu a leitura de nenhum livro.</p>

          <RouterLink to="/feed" class="botao"> Explorar livros </RouterLink>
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
  font-size: 15px;
  margin: 0;
}

.contador {
  min-width: 150px;
  padding: 12px 20px;
  text-align: center;
  background: white;
  border: 1px solid #e1e9e2;
  border-radius: 10px;
}

.contador span {
  display: block;
  color: #176b43;
  font-size: 25px;
  font-weight: bold;
}

.contador p {
  margin-top: 4px;
  color: #68756c;
  font-size: 13px;
}

.lista-livros {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.cartao-livro {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 20px;
  background: white;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  box-shadow: 0 3px 10px #00000008;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.cartao-livro:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px #00000012;
}

.capa {
  width: 85px;
  height: 115px;
  min-width: 85px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eaf2ec;
  border-radius: 8px;
}

.informacoes {
  min-width: 0;
}

.informacoes h3 {
  color: #123b2a;
  font-size: 18px;
  margin: 0 0 12px;
}

.informacoes p {
  color: #68756c;
  font-size: 14px;
  margin: 6px 0;
  line-height: 1.4;
}

.informacoes strong {
  color: #344d3b;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 9px;
  padding: 6px 11px;
  background: #eaf4ec;
  color: #176b43;
  border-radius: 20px;
  font-size: 12px;
  font-weight: bold;
}

.ponto {
  width: 7px;
  height: 7px;
  background: #176b43;
  border-radius: 50%;
}

.vazio {
  max-width: 530px;
  margin: 40px auto;
  padding: 50px 25px;
  text-align: center;
  background: white;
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
  font-size: 14px;
}

.botao {
  display: inline-block;
  padding: 12px 20px;
  background: #176b43;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s;
}

.botao:hover {
  background: #105333;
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

  .lista-livros {
    grid-template-columns: 1fr;
  }

  .cartao-livro {
    padding: 15px;
    gap: 12px;
  }

  .capa {
    width: 70px;
    min-width: 70px;
    height: 100px;
  }
}
</style>
