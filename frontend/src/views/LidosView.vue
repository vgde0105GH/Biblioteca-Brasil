
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

interface Livro {
  codigo: string
  titulo: string
  autor: string
  editora: string
  ano: string
  classificacao: string
  prateleira: string
  estante: string
  observacoes: string
  dataCadastro: string
}

const livros = ref<Livro[]>([])

onMounted(() => {
  const dados = localStorage.getItem('livrosBiblioteca')
  livros.value = dados ? JSON.parse(dados) : []
})
</script>

<template>
  <div class="pagina">

    <!-- MENU LATERAL -->
    <aside class="sidebar">
      <h2>
        📚 Biblioteca<br />
        Brasil
      </h2>

      <nav>
        <RouterLink to="/" class="opcao">
          ⌂ Página Inicial
        </RouterLink>

        <RouterLink to="/livros" class="opcao">
          ▣ Todos os Livros
        </RouterLink>

        <RouterLink to="/registro" class="opcao">
          ▤ Cadastrar Livros
        </RouterLink>

        <RouterLink to="/lidos" class="opcao ativo">
          ✓ Livros Lidos
        </RouterLink>
      </nav>
      <RouterLink to="/agendados" class="opcao">
  ▦ Livros Agendados
</RouterLink>

      <RouterLink to="/" class="sair">
        ⇥ Sair
      </RouterLink>
    </aside>

    <!-- CONTEÚDO -->
    <main class="area-principal">
      <section class="painel">

        <div class="cabecalho">
          <h1>LIVROS LIDOS</h1>
          <p>Acompanhe os livros que você já terminou de ler.</p>
        </div>

        <div v-if="livros.length === 0" class="vazio">
          <span>📚</span>
          <h2>Nenhum livro encontrado</h2>
          <p>Os livros cadastrados aparecerão aqui.</p>

          <RouterLink to="/registro" class="botao">
            Cadastrar Livro
          </RouterLink>
        </div>

        <div v-else class="lista-livros">
          <div
            v-for="livro in livros"
            :key="livro.codigo"
            class="livro"
          >
            <div class="capa">
              📕
            </div>

            <div class="informacoes">
              <h3>{{ livro.titulo }}</h3>
              <p><strong>Autor:</strong> {{ livro.autor }}</p>
              <p><strong>Editora:</strong> {{ livro.editora }}</p>
              <p><strong>Ano:</strong> {{ livro.ano }}</p>

              <span class="status">Cadastrado</span>
            </div>
          </div>
        </div>

      </section>
    </main>

  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.pagina {
  display: flex;
  min-height: 100vh;
  background: #075b36;
  font-family: Arial, sans-serif;
  padding: 0;
}

/* MENU LATERAL */
.sidebar {
  width: 262px;
  min-width: 262px;
  min-height: 100vh;
  background: #176b43;
  padding: 25px 27px;
  display: flex;
  flex-direction: column;
}

.sidebar h2 {
  color: white;
  font-size: 23px;
  line-height: 25px;
  margin: 0 0 37px 22px;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.opcao {
  display: block;
  width: 100%;
  padding: 13px 15px;
  border: 1px solid white;
  border-radius: 9px;
  color: white;
  text-decoration: none;
  font-size: 16px;
  transition: 0.2s;
}

.opcao:hover {
  background: #267d50;
}

.opcao.ativo {
  background: #ffcc3e;
  border-color: #e5ad19;
  color: #765514;
}

/* BOTÃO SAIR */
.sair {
  display: block;
  text-align: center;
  margin-top: auto;
  padding: 12px;
  background: #df2929;
  border: 1px solid white;
  border-radius: 8px;
  color: white;
  text-decoration: none;
  font-size: 16px;
}

/* ÁREA PRINCIPAL */
.area-principal {
  flex: 1;
  padding: 10px 20px 20px;
  min-width: 0;
}

.painel {
  min-height: calc(100vh - 30px);
  background: #e1f4e2;
  border-radius: 12px;
  padding: 35px 30px;
}

/* CABEÇALHO */
.cabecalho {
  max-width: 900px;
  margin: 0 auto 25px;
}

.cabecalho h1 {
  color: #174d32;
  font-size: 21px;
  margin: 0 0 12px;
}

.cabecalho p {
  color: #526b59;
  font-size: 15px;
  margin: 0;
}

/* LISTA */
.lista-livros {
  max-width: 900px;
  margin: 0 auto;
}

.livro {
  display: flex;
  align-items: center;
  gap: 20px;
  background: #d0ead5;
  padding: 18px;
  margin-bottom: 15px;
  border-radius: 10px;
  box-shadow: 0 3px 8px #00000012;
}

.capa {
  width: 75px;
  height: 100px;
  min-width: 75px;
  background: #b9dfc2;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 38px;
  border-radius: 6px;
}

.informacoes h3 {
  color: #174d32;
  font-size: 18px;
  margin: 0 0 8px;
}

.informacoes p {
  color: #526b59;
  font-size: 14px;
  margin: 5px 0;
}

.status {
  display: inline-block;
  margin-top: 7px;
  padding: 5px 12px;
  background: #b5d9bc;
  color: #174d32;
  border-radius: 15px;
  font-size: 12px;
}

/* TELA VAZIA */
.vazio {
  max-width: 530px;
  margin: 40px auto;
  padding: 40px;
  text-align: center;
  background: #d0ead5;
  border-radius: 12px;
  color: #526b59;
}

.vazio span {
  font-size: 45px;
}

.vazio h2 {
  color: #174d32;
}

.botao {
  display: inline-block;
  margin-top: 15px;
  padding: 12px 20px;
  background: #159653;
  color: white;
  text-decoration: none;
  border-radius: 8px;
}

/* RESPONSIVIDADE */
@media (max-width: 700px) {
  .sidebar {
    width: 190px;
    min-width: 190px;
    padding: 20px 12px;
  }

  .area-principal {
    padding: 10px;
  }

  .painel {
    padding: 25px 15px;
  }

  .livro {
    gap: 12px;
  }
}
</style>
