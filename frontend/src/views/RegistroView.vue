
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

    <!-- MENU LATERAL -->
    <aside class="menu">

      <div class="logo">
        <span class="icone-livro">📖</span>
        <h2>Biblioteca<br>Brasil</h2>
      </div>

      <nav>
        <button class="opcao">
          <span>⌂</span>
          Página Inicial
        </button>

        <button class="opcao">
          <span>▣</span>
          Todos os Livros
        </button>

        <button class="opcao ativo">
          <span>▤</span>
          Cadastrar Livros
        </button>

        <RouterLink to="/lidos" class="opcao">
          <span>✓</span>
          Livros Lidos
        </RouterLink>
      </nav>
      <RouterLink to="/agendados" class="opcao">
  ▦ Livros Agendados
</RouterLink>

      <button class="sair">
        <span>⇥</span>
        Sair
      </button>

    </aside>

    <!-- CONTEÚDO PRINCIPAL -->
    <main class="conteudo">

      <section class="formulario">

        <h2 class="titulo-formulario">
          CADASTRO DE LIVROS
        </h2>

        <div class="icone-grande">📚</div>

        <form @submit.prevent="cadastrarLivro">

          <!-- CÓDIGO, PRATELEIRA E ESTANTE -->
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

          <!-- TÍTULO -->
          <div class="campo campo-titulo">
            <label>*Título do Livro</label>
            <input
              v-model="livro.titulo"
              type="text"
              required
            >
          </div>

          <!-- ANO E AUTOR -->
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

          <!-- EDITORA E CLASSIFICAÇÃO -->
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

          <!-- OBSERVAÇÕES -->
          <div class="campo observacoes">
            <label>Observações</label>
            <textarea
              v-model="livro.observacoes"
              rows="3"
            ></textarea>
          </div>

          <!-- DATA E BOTÃO -->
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

/* MENU LATERAL */

.menu {
  width: 270px;
  min-width: 270px;
  background: #176b3c;
  padding: 25px 18px;
  display: flex;
  flex-direction: column;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: white;
  margin-bottom: 30px;
}

.logo h2 {
  font-size: 25px;
  line-height: 25px;
  margin: 0;
}

.icone-livro {
  font-size: 55px;
}

.menu nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.opcao {
  width: 100%;
  min-height: 51px;
  border: 1px solid white;
  border-radius: 9px;
  background: transparent;
  color: white;
  font-size: 18px;
  text-align: left;
  padding: 10px 17px;
  cursor: pointer;

  /* Estilo dos links e botões */
  display: flex;
  align-items: center;
  text-decoration: none;
  font-family: Arial, sans-serif;
}

.opcao span {
  font-size: 24px;
  margin-right: 8px;
}

.opcao.ativo {
  background: #ffcf48;
  color: #76520b;
  border: 2px solid #dcae22;
  box-shadow: 0 0 0 2px #80631d;
}

.opcao:hover:not(.ativo) {
  background: #23804b;
}

.sair {
  margin-top: auto;
  height: 47px;
  border-radius: 8px;
  border: 1px solid white;
  background: #d52d2d;
  color: white;
  font-size: 18px;
  cursor: pointer;
}

.sair span {
  font-size: 23px;
  margin-right: 8px;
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
  max-width: 575px;
  background: #d1ebd5;
  border-radius: 13px;
  padding: 10px 12px 18px;
  box-shadow: 0 2px 7px #00000018;
}

.titulo-formulario {
  color: #174b2c;
  font-size: 21px;
  font-weight: bold;
  padding: 0 0 11px;
  border-bottom: 1px solid #c5dfc9;
  margin: 0 0 14px;
}

.icone-grande {
  font-size: 65px;
  height: 95px;
  display: flex;
  align-items: center;
}

/* CAMPOS */

.linha {
  display: grid;
  gap: 22px;
  margin-bottom: 13px;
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
  font-size: 16px;
  color: #111;
  margin-bottom: 5px;
}

.campo input,
.campo textarea {
  width: 100%;
  border: 1px solid #777;
  border-radius: 7px;
  background: white;
  padding: 7px 11px;
  font-size: 16px;
  outline: none;
  font-family: Arial, sans-serif;
}

.campo input {
  height: 34px;
}

.campo input:focus,
.campo textarea:focus {
  border: 2px solid #16854b;
}

.campo-titulo {
  margin-bottom: 3px;
}

.campo-titulo input {
  height: 35px;
}

.observacoes {
  margin-top: 2px;
  margin-bottom: 14px;
}

.observacoes textarea {
  resize: vertical;
  min-height: 59px;
}

.final-formulario {
  grid-template-columns: 220px auto;
  align-items: end;
  justify-content: start;
  margin-bottom: 0;
}

.data input {
  height: 35px;
}

.botao-cadastrar {
  width: 130px;
  height: 37px;
  border: none;
  border-radius: 9px;
  background: #15964f;
  color: white;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 2px 5px #00000025;
}

.botao-cadastrar:hover {
  background: #087b3b;
}

.botao-cadastrar span {
  margin-left: 5px;
  font-size: 18px;
}

/* RESPONSIVIDADE */

@media (max-width: 750px) {
  .menu {
    width: 190px;
    min-width: 190px;
    padding: 15px 10px;
  }

  .logo h2 {
    font-size: 18px;
  }

  .opcao {
    font-size: 14px;
    padding: 8px;
  }

  .conteudo {
    margin: 10px;
    padding: 20px 10px;
  }

  .tres-colunas {
    grid-template-columns: 1fr;
  }

  .duas-colunas {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .pagina {
    flex-direction: column;
  }

  .menu {
    width: 100%;
    min-width: 0;
  }

  .menu nav {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .sair {
    margin-top: 15px;
  }

  .final-formulario {
    grid-template-columns: 1fr;
  }
}
</style>
