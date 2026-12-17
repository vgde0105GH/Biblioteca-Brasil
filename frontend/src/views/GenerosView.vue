<template>
  <div class="generos-page">
    <Sidebar />

    <main class="content">
      <Header titulo="Gêneros Literários" />

      <section class="intro">
        <h2>Encontre sua próxima leitura</h2>
        <p>
          Escolha os gêneros que mais combinam com você
          e descubra novos livros.
        </p>
      </section>

      <!-- SELEÇÃO DE GÊNEROS -->
      <section class="genres-section">
        <div class="section-title">
          <h2>Escolha os gêneros</h2>

          <button
            v-if="generosSelecionados.length > 0"
            class="clear-button"
            @click="limparSelecao"
          >
            Limpar seleção
          </button>
        </div>

        <div class="genres">
          <button
            v-for="genero in generos"
            :key="genero"
            class="genre-button"
            :class="{
              selected: generosSelecionados.includes(genero)
            }"
            @click="selecionarGenero(genero)"
          >
            {{ genero }}

            <Icone
              v-if="generosSelecionados.includes(genero)"
              name="lucide:check"
              color="#ffffff"
              class="icone-pequeno"
            />
          </button>
        </div>
      </section>

      <!-- CATÁLOGO FILTRADO -->
      <section class="catalog">
        <div class="section-title">
          <h2>
            {{ generosSelecionados.length > 0
              ? 'Livros encontrados'
              : 'Livros populares'
            }}
          </h2>

          <span class="book-count">
            {{ livrosFiltrados.length }} livros
          </span>
        </div>

        <div v-if="livrosFiltrados.length > 0" class="books">
          <article
            v-for="livro in livrosFiltrados"
            :key="livro.id"
            class="book-card"
          >
            <img
              :src="livro.capa"
              :alt="`Capa de ${livro.titulo}`"
              class="book-cover"
            />

            <div class="book-info">
              <h3>{{ livro.titulo }}</h3>
              <p class="author">{{ livro.autor }}</p>

              <span class="book-genre">
                {{ livro.genero }}
              </span>

              <div class="book-stats">
                <span class="stat-item">
                  <Icone name="mdi:star" color="#c28b22" class="icone-pequeno" />
                  {{ livro.nota }}
                </span>
                <span class="stat-item">
                  <Icone name="lucide:users" color="#666666" class="icone-pequeno" />
                  {{ livro.leitores }} leitores
                </span>
                <span class="stat-item">
                  <Icone name="lucide:message-circle" color="#666666" class="icone-pequeno" />
                  {{ livro.comentarios }} comentários
                </span>
              </div>

              <button
                class="details-button"
                @click="verDetalhes(livro)"
              >
                Ver detalhes
              </button>
            </div>
          </article>
        </div>

        <div v-else class="empty-message">
          <h3>Nenhum livro encontrado</h3>
          <p>
            Tente selecionar outros gêneros literários.
          </p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

import Sidebar from '../../components/Sidebar.vue'
import Header from '../../components/Header.vue'
import Icone from '../components/Icone.vue'

const generos = [
  'Romance',
  'Aventura',
  'Infantil',
  'Juvenil',
  'Terror',
  'Mistério',
  'Ficção científica',
  'Fantasia',
  'Drama',
  'História',
  'Poesia',
  'Biografia'
]

const generosSelecionados = ref([])

const livros = ref([
  {
    id: 1,
    titulo: 'O Pequeno Príncipe',
    autor: 'Antoine de Saint-Exupéry',
    genero: 'Infantil',
    nota: 4.8,
    leitores: 1250,
    comentarios: 84,
    capa: 'https://covers.openlibrary.org/b/isbn/9780156012195-M.jpg'
  },
  {
    id: 2,
    titulo: 'Dom Casmurro',
    autor: 'Machado de Assis',
    genero: 'Romance',
    nota: 4.5,
    leitores: 980,
    comentarios: 62,
    capa: 'https://covers.openlibrary.org/b/isbn/9788525406958-M.jpg'
  },
  {
    id: 3,
    titulo: 'Harry Potter e a Pedra Filosofal',
    autor: 'J. K. Rowling',
    genero: 'Fantasia',
    nota: 4.9,
    leitores: 2100,
    comentarios: 156,
    capa: 'https://covers.openlibrary.org/b/isbn/9788532511010-M.jpg'
  },
  {
    id: 4,
    titulo: 'O Hobbit',
    autor: 'J. R. R. Tolkien',
    genero: 'Aventura',
    nota: 4.7,
    leitores: 1450,
    comentarios: 93,
    capa: 'https://covers.openlibrary.org/b/isbn/9788595084742-M.jpg'
  },
  {
    id: 5,
    titulo: 'Frankenstein',
    autor: 'Mary Shelley',
    genero: 'Terror',
    nota: 4.3,
    leitores: 760,
    comentarios: 48,
    capa: 'https://covers.openlibrary.org/b/isbn/9780141439471-M.jpg'
  },
  {
    id: 6,
    titulo: 'A Máquina do Tempo',
    autor: 'H. G. Wells',
    genero: 'Ficção científica',
    nota: 4.4,
    leitores: 630,
    comentarios: 37,
    capa: 'https://covers.openlibrary.org/b/isbn/9780140437422-M.jpg'
  }
])

const livrosFiltrados = computed(() => {
  if (generosSelecionados.value.length === 0) {
    return livros.value
  }

  return livros.value.filter((livro) =>
    generosSelecionados.value.includes(livro.genero)
  )
})

function selecionarGenero(genero) {
  if (generosSelecionados.value.includes(genero)) {
    generosSelecionados.value =
      generosSelecionados.value.filter(
        (item) => item !== genero
      )
  } else {
    generosSelecionados.value.push(genero)
  }
}

function limparSelecao() {
  generosSelecionados.value = []
}

function verDetalhes(livro) {
  alert(`Livro selecionado: ${livro.titulo}`)
}
</script>

<style scoped>
.generos-page {
  display: flex;
  min-height: 100vh;
  background: #f5f7f5;
}

.content {
  flex: 1;
  min-width: 0;
  padding: 30px;
}

.intro {
  margin-bottom: 30px;
}

.intro h2 {
  color: #123b2a;
  font-size: 25px;
  margin-bottom: 10px;
}

.intro p {
  color: #666;
}

.genres-section,
.catalog {
  margin-bottom: 35px;
}

.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.section-title h2 {
  color: #123b2a;
  font-size: 21px;
}

.clear-button {
  border: none;
  background: transparent;
  color: #246b46;
  cursor: pointer;
}

.genres {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.genre-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border: 1px solid #d5e2d9;
  border-radius: 25px;
  background: white;
  color: #246b46;
  font-size: 15px;
  cursor: pointer;
  transition: 0.2s;
}

.genre-button:hover {
  background: #e8f2ec;
}

.genre-button.selected {
  background: #246b46;
  color: white;
  border-color: #246b46;
}

.book-count {
  color: #666;
  font-size: 14px;
}

.books {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(210px, 1fr)
  );
  gap: 20px;
}

.book-card {
  display: flex;
  flex-direction: column;
  padding: 15px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 3px 10px #00000012;
}

.book-cover {
  width: 100%;
  height: 220px;
  object-fit: contain;
  background: #f1f1f1;
  border-radius: 8px;
}

.book-info {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-top: 15px;
}

.book-info h3 {
  color: #123b2a;
  font-size: 17px;
}

.author {
  color: #666;
  font-size: 14px;
}

.book-genre {
  color: #246b46;
  font-size: 13px;
}

.book-stats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
  color: #666;
  font-size: 13px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.icone-pequeno {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.details-button {
  margin-top: 12px;
  padding: 11px;
  border: none;
  border-radius: 8px;
  background: #246b46;
  color: white;
  cursor: pointer;
}

.details-button:hover {
  background: #123b2a;
}

.empty-message {
  padding: 40px 20px;
  text-align: center;
  background: white;
  border-radius: 12px;
  color: #666;
}

.empty-message h3 {
  margin-bottom: 10px;
  color: #123b2a;
}

@media (max-width: 700px) {
  .content {
    padding: 15px;
  }

  .generos-page {
    flex-direction: column;
  }

  .section-title {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
