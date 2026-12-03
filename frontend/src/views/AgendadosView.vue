
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

interface LivroAgendado {
  codigo: string
  titulo: string
  autor: string
  descricao: string
  capa?: string
  dataAgendada: string
  prazoLeitura: string
}

const livros = ref<LivroAgendado[]>([])

onMounted(() => {
  const dados = localStorage.getItem('livrosAgendados')
  livros.value = dados ? JSON.parse(dados) : []
})

function removerLivro(codigo: string) {
  const confirmar = window.confirm(
    'Tem certeza que deseja remover este livro da agenda?'
  )

  if (!confirmar) return

  livros.value = livros.value.filter(
    livro => livro.codigo !== codigo
  )

  localStorage.setItem(
    'livrosAgendados',
    JSON.stringify(livros.value)
  )
}

function verDetalhes(livro: LivroAgendado) {
  alert(
    `Livro: ${livro.titulo}\nAutor: ${livro.autor}\nDescrição: ${livro.descricao || 'Sem descrição.'}`
  )
}
</script>

<template>
  <div class="pagina">

    <!-- MENU LATERAL -->
    <aside class="sidebar">
      <h2>
        📖 Biblioteca<br />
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

        <RouterLink to="/lidos" class="opcao">
          ✓ Livros Lidos
        </RouterLink>

        <RouterLink to="/agendados" class="opcao ativo">
          ▦ Livros Agendados
        </RouterLink>

        
      </nav>

      <RouterLink to="/" class="sair">
        ⇥ Sair
      </RouterLink>
    </aside>

    <!-- CONTEÚDO PRINCIPAL -->
    <main class="area-principal">
      <section class="painel">

        <header class="cabecalho">
          <h1>
            <span>▦</span>
            LIVROS AGENDADOS
            <span class="icone-final">▦</span>
          </h1>
        </header>

        <div class="aviso">
          <span>●</span>
          Aqui estão os livros que você agendou para ler!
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
                <img
                  v-if="livro.capa"
                  :src="livro.capa"
                  :alt="livro.titulo"
                />
                <span v-else>📕</span>
              </div>

              <div class="descricao-livro">
                <h2>{{ livro.titulo }}</h2>
                <p class="autor">{{ livro.autor }}</p>
                <p class="descricao">
                  {{ livro.descricao || 'Livro agendado para leitura.' }}
                </p>
              </div>

            </div>

            <div class="datas">
              <div class="data-item">
                <span class="icone-data">▦</span>
                <div>
                  <p>Data Agendada</p>
                  <strong>{{ livro.dataAgendada }}</strong>
                </div>
              </div>

              <div class="data-item">
                <span class="icone-data">◷</span>
                <div>
                  <p>Prazo de Leitura</p>
                  <strong>{{ livro.prazoLeitura }}</strong>
                </div>
              </div>
            </div>

            <div class="acoes">
              <button
                class="botao-detalhes"
                @click="verDetalhes(livro)"
              >
                📖 Ver Detalhes
              </button>

              <button
                class="botao-remover"
                @click="removerLivro(livro.codigo)"
              >
                ▤ Remover da Agenda
              </button>
            </div>

          </article>

        </div>

        <!-- QUANDO NÃO EXISTIREM LIVROS -->
        <div v-else class="vazio">
          <span>📅</span>
          <h2>Nenhum livro agendado</h2>
          <p>Você ainda não possui livros programados para leitura.</p>

          <RouterLink to="/livros" class="botao-cadastrar">
            Ver Todos os Livros
          </RouterLink>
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
}

.opcao:hover {
  background: #267d50;
}

.opcao.ativo {
  background: #ffcc3e;
  border-color: #e5ad19;
  color: #765514;
}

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
  min-width: 0;
  padding: 18px 20px;
}

.painel {
  min-height: calc(100vh - 36px);
  background: #e1f4e2;
  border-radius: 12px;
  padding: 28px;
}

/* CABEÇALHO */
.cabecalho {
  border-bottom: 1px solid #a6cfb1;
  padding-bottom: 15px;
  margin-bottom: 24px;
}

.cabecalho h1 {
  display: flex;
  align-items: center;
  gap: 17px;
  color: #075b36;
  font-size: 30px;
  margin: 0;
}

.cabecalho h1 span {
  font-size: 38px;
}

.cabecalho .icone-final {
  font-size: 27px;
}

/* AVISO */
.aviso {
  display: flex;
  align-items: center;
  gap: 15px;
  background: #c5e6ca;
  color: #075b36;
  padding: 17px 22px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 23px;
}

.aviso span {
  font-size: 22px;
}

/* CARTÕES */
.lista-livros {
  display: flex;
  flex-direction: column;
  gap: 17px;
}

.cartao-livro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 350px 190px;
  align-items: center;
  gap: 25px;
  padding: 9px 14px 9px 24px;
  min-height: 164px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 3px 8px #00000016;
}

.informacoes-livro {
  display: flex;
  align-items: center;
  gap: 30px;
  min-width: 0;
}

.capa {
  width: 140px;
  height: 148px;
  min-width: 140px;
  background: #d0ead5;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-size: 48px;
}

.capa img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.descricao-livro h2 {
  font-size: 23px;
  color: #111;
  margin: 0 0 10px;
}

.descricao-livro p {
  font-size: 17px;
  color: #414141;
  margin: 0 0 9px;
}

.datas {
  border-left: 1px solid #a4b9aa;
  padding: 12px 0 12px 35px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.data-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.icone-data {
  color: #075b36;
  font-size: 27px;
  font-weight: bold;
}

.data-item p {
  margin: 0 0 5px;
  color: #454545;
  font-size: 16px;
}

.data-item strong {
  font-size: 19px;
  color: #111;
}

.acoes {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.acoes button {
  width: 100%;
  padding: 13px 8px;
  border-radius: 12px;
  font-weight: bold;
  cursor: pointer;
  font-size: 14px;
}

.botao-detalhes {
  background: #08713f;
  color: white;
  border: 1px solid #08713f;
}

.botao-detalhes:hover {
  background: #055b32;
}

.botao-remover {
  background: white;
  color: #075b36;
  border: 1px solid #075b36;
}

.botao-remover:hover {
  background: #e5f3e8;
}

/* LISTA VAZIA */
.vazio {
  text-align: center;
  background: white;
  padding: 55px 20px;
  border-radius: 12px;
  color: #526b59;
}

.vazio span {
  font-size: 55px;
}

.vazio h2 {
  color: #075b36;
}

.botao-cadastrar {
  display: inline-block;
  background: #08713f;
  color: white;
  text-decoration: none;
  padding: 12px 20px;
  border-radius: 8px;
  margin-top: 12px;
}

/* RESPONSIVIDADE */
@media (max-width: 1100px) {
  .cartao-livro {
    grid-template-columns: 1fr;
    padding: 18px;
  }

  .datas {
    border-left: none;
    border-top: 1px solid #a4b9aa;
    padding: 15px 0;
  }

  .acoes {
    flex-direction: row;
  }
}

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
    padding: 20px 12px;
  }

  .cabecalho h1 {
    font-size: 20px;
  }

  .informacoes-livro {
    gap: 12px;
  }

  .capa {
    width: 85px;
    min-width: 85px;
    height: 110px;
  }

  .descricao-livro h2 {
    font-size: 17px;
  }

  .acoes {
    flex-direction: column;
  }
}
</style>
