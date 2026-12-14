<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const livro = ref({
  codigo: '',
  prateleira: '',
  estante: '',
  titulo: '',
  ano: '',
  autor: '',
  editora: '',
  classificacao: '',
  observacoes: '',
  dataCadastro: ''
})

function cadastrarLivro() {
  if (
    !livro.value.codigo ||
    !livro.value.titulo ||
    !livro.value.ano ||
    !livro.value.autor ||
    !livro.value.editora ||
    !livro.value.classificacao
  ) {
    alert('Preencha todos os campos obrigatórios!')
    return
  }

  try {
    const livrosSalvos = JSON.parse(
      localStorage.getItem('livrosBiblioteca') || '[]'
    )

    livrosSalvos.push({ ...livro.value })

    localStorage.setItem(
      'livrosBiblioteca',
      JSON.stringify(livrosSalvos)
    )

    alert('Livro cadastrado com sucesso!')

    livro.value = {
      codigo: '',
      prateleira: '',
      estante: '',
      titulo: '',
      ano: '',
      autor: '',
      editora: '',
      classificacao: '',
      observacoes: '',
      dataCadastro: ''
    }
  } catch {
    alert('Não foi possível salvar o livro!')
  }
}
</script>

<template>
  <div class="pagina">

    <!-- MENU LATERAL DIMINUÍDO -->
    <aside class="menu">

      <div class="logo">
        <span class="icone-livro">📖</span>
        <h2>Biblioteca<br>Brasil</h2>
      </div>

      <nav>
        <RouterLink to="/" class="opcao">
          <span>⌂</span>
          Página Inicial
        </RouterLink>

        <RouterLink to="/livros" class="opcao">
          <span>▣</span>
          Todos os Livros
        </RouterLink>

        <RouterLink to="/registro" class="opcao ativo">
          <span>▤</span>
          Cadastrar Livros
        </RouterLink>

        <RouterLink to="/lidos" class="opcao">
          <span>✓</span>
          Livros Lidos
        </RouterLink>

        <RouterLink to="/agendados" class="opcao">
          <span>▦</span>
          Livros Agendados
        </RouterLink>
      </nav>

      <RouterLink to="/" class="sair">
        <span>⇥</span>
        Sair
      </RouterLink>

    </aside>

    <!-- ÁREA PRINCIPAL -->
    <main class="conteudo">

      <section class="formulario">

        <h2 class="titulo-formulario">
          CADASTRO DE LIVROS
        </h2>

        <div class="icone-grande">📚</div>

        <form @submit.prevent="cadastrarLivro">

          <div class="linha tres-colunas">

            <div class="campo">
              <label>*Código do livro</label>
              <input
                v-model="livro.codigo"
                type="text"
                placeholder="Nº cod."
                required
              >
            </div>

            <div class="campo">
              <label>Prateleira</label>
              <input
                v-model="livro.prateleira"
                type="text"
                placeholder="OPCIONAL"
              >
            </div>

            <div class="campo">
              <label>Estante</label>
              <input
                v-model="livro.estante"
                type="text"
                placeholder="OPCIONAL"
              >
            </div>

          </div>

          <div class="campo campo-titulo">
            <label>*Título do Livro</label>
            <input
              v-model="livro.titulo"
              type="text"
              required
            >
          </div>

          <div class="linha duas-colunas">

            <div class="campo">
              <label>*Ano</label>
              <input
                v-model="livro.ano"
                type="number"
                min="1000"
                max="9999"
                required
              >
            </div>

            <div class="campo">
              <label>*Autor</label>
              <input
                v-model="livro.autor"
                type="text"
                required
              >
            </div>

          </div>

          <div class="linha duas-colunas">

            <div class="campo">
              <label>*Editora</label>
              <input
                v-model="livro.editora"
                type="text"
                required
              >
            </div>

            <div class="campo">
              <label>*Classificação</label>
              <input
                v-model="livro.classificacao"
                type="text"
                required
              >
            </div>

          </div>

          <div class="campo observacoes">
            <label>Observações</label>
            <textarea
              v-model="livro.observacoes"
              rows="3"
            ></textarea>
          </div>

          <div class="linha final-formulario">

            <div class="campo data">
              <label>Data do Cadastro</label>
              <input
                v-model="livro.dataCadastro"
                type="date"
              >
            </div>

            <button type="submit" class="botao-cadastrar">
              Cadastrar <span>▣</span>
            </button>

          </div>

        </form>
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
  background: linear-gradient(110deg, #075b30, #064321);
  font-family: Arial, sans-serif;
}

/* MENU LATERAL COMPACTO */
.menu {
  width: 225px;
  min-width: 225px;
  background: #176b3c;
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: white;
  margin-bottom: 24px;
}

.logo h2 {
  font-size: 20px;
  line-height: 21px;
  margin: 0;
}

.icone-livro {
  font-size: 36px;
}

.menu nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.opcao {
  width: 100%;
  min-height: 42px;
  border: 1px solid white;
  border-radius: 8px;
  background: transparent;
  color: white;
  font-size: 15px;
  text-align: left;
  padding: 8px 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  text-decoration: none;
  font-family: Arial, sans-serif;
}

.opcao span {
  font-size: 19px;
  margin-right: 8px;
}

.opcao.ativo {
  background: #ffcf48;
  color: #76520b;
  border: 2px solid #dcae22;
  box-shadow: 0 0 0 2px #80631d;
  font-weight: bold;
}

.opcao:hover:not(.ativo) {
  background: #23804b;
}

.sair {
  margin-top: auto;
  height: 40px;
  border-radius: 8px;
  border: 1px solid white;
  background: #d52d2d;
  color: white;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.sair span {
  font-size: 19px;
  margin-right: 6px;
}

/* ÁREA PRINCIPAL */
.conteudo {
  flex: 1;
  min-width: 0;
  margin: 20px 23px;
  background: #e1f4e3;
  border-radius: 13px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 42px 20px;
}

/* FORMULÁRIO */
.formulario {
  width: 100%;
  max-width: 520px;
  background: #d1ebd5;
  border-radius: 13px;
  padding: 8px 12px 12px;
  box-shadow: 0 2px 7px #00000018;
}

.titulo-formulario {
  color: #174b2c;
  font-size: 21px;
  font-weight: bold;
  padding: 0 0 11px;
  border-bottom: 1px solid #c5dfc9;
  margin: 0 0 10px;
}

.icone-grande {
  font-size: 55px;
  height: 70px;
  display: flex;
  align-items: center;
}

/* CAMPOS */
.linha {
  display: grid;
  gap: 18px;
  margin-bottom: 9px;
}

.tres-colunas {
  grid-template-columns: 1fr 1fr 0.9fr;
}

.duas-colunas {
  grid-template-columns: 1fr 1.35fr;
}

.campo {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.campo label {
  font-size: 14px;
  color: #111;
  margin-bottom: 4px;
}

.campo input,
.campo textarea {
  width: 100%;
  border: 1px solid #777;
  border-radius: 7px;
  background: white;
  padding: 6px 9px;
  font-size: 14px;
  outline: none;
  font-family: Arial, sans-serif;
}

.campo input {
  height: 31px;
}

.campo input:focus,
.campo textarea:focus {
  border: 2px solid #16854b;
}

.campo-titulo {
  margin-bottom: 3px;
}

.campo-titulo input {
  height: 32px;
}

.observacoes {
  margin-top: 2px;
  margin-bottom: 10px;
}

.observacoes textarea {
  resize: vertical;
  min-height: 48px;
}

.final-formulario {
  grid-template-columns: 1fr auto;
  align-items: end;
}

.botao-cadastrar {
  height: 36px;
  padding: 0 18px;
  background: #176b3c;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
}

.botao-cadastrar:hover {
  background: #11522d;
}
</style>
