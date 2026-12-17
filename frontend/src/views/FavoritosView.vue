<script setup lang="ts">
import { ref } from 'vue'
import Sidebar from '../../components/Sidebar.vue'
import BookCard from '../../components/BookCard.vue'
import LivroDetalhes from '../../components/LivroDetalhes.vue'
import { useFavoritos, type Livro } from '../dados/useFavoritos'



const { favoritos } = useFavoritos()
const livroSelecionado = ref<Livro | null>(null)

function verDetalhes(livro: Livro) {
  livroSelecionado.value = livro
}

function fecharDetalhes() {
  livroSelecionado.value = null
}
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <h1>Favoritos</h1>

      <p v-if="favoritos.length === 0" class="vazio">
        Você ainda não adicionou nenhum livro aos favoritos.
      </p>

      <div v-else class="books">
        <BookCard
          v-for="livro in favoritos"
          :key="livro.id"
          :livro="livro"
          @detalhes="verDetalhes"
        />
      </div>
    </main>

    <LivroDetalhes
      v-if="livroSelecionado"
      :livro="livroSelecionado"
      @fechar="fecharDetalhes"
    />
  </div>
</template>

<style scoped>
.pagina {
  display: flex;
  min-height: 100vh;
  background: #f5f7f5;
}

.conteudo {
  flex: 1;
  padding: 40px;
}

.conteudo h1 {
  color: #123b2a;
  margin-bottom: 20px;
}

.vazio {
  color: #666;
}

.books {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 20px;
}

@media (max-width: 700px) {
  .pagina {
    flex-direction: column;
  }

  .conteudo {
    padding: 20px;
  }
}
</style>
