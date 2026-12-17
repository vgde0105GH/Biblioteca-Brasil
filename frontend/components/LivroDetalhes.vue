
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritos } from '../src/dados/useFavoritos'
import Icone from '../src/components/Icone.vue'

const props = defineProps({
  livro: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['fechar'])

const emprestimoSolicitado = ref(false)
const retiradaAgendada = ref(false)
const nota = ref(0)
const router = useRouter()
const { isFavorito, alternarFavorito } = useFavoritos()
const favorito = computed(() => isFavorito(props.livro.id))

// Dados demonstrativos
const editora = 'Editora Exemplo'
const ano = 2024
const paginas = 250
const sinopse = 'Esta obra apresenta uma história envolvente, explorando seus personagens, desafios e acontecimentos. A sinopse poderá ser substituída pelas informações reais do livro.'
const notaMedia = 4.7
const quantidadeAvaliacoes = 128
const exemplaresDisponiveis = 3

const comentarios = [
  {
    nome: 'Ana Silva',
    nota: 5,
    texto: 'Uma leitura muito interessante e envolvente!'
  },
  {
    nome: 'Lucas Mendes',
    nota: 4,
    texto: 'Gostei bastante da história.'
  }
]

function solicitarEmprestimo() {
  emprestimoSolicitado.value = true

  const salvos = JSON.parse(localStorage.getItem('biblioteca_emprestimos') || '[]')
  const jaExiste = salvos.some((item) => item.id === props.livro.id)

  if (!jaExiste) {
    const hoje = new Date()
    const devolucao = new Date()
    devolucao.setDate(hoje.getDate() + 14)

    salvos.push({
      id: props.livro.id,
      titulo: props.livro.titulo,
      autor: props.livro.autor,
      capa: props.livro.capa,
      dataRetirada: hoje.toLocaleDateString('pt-BR'),
      dataDevolucao: devolucao.toISOString().split('T')[0]
    })

    localStorage.setItem('biblioteca_emprestimos', JSON.stringify(salvos))
  }

  emit('fechar')
  router.push('/emprestimos')
}

function agendarRetirada() {
  retiradaAgendada.value = true

  const salvos = JSON.parse(localStorage.getItem('livrosAgendados') || '[]')
  const codigoLivro = String(props.livro.id)

  if (!salvos.some((item) => item.codigo === codigoLivro)) {
    const hoje = new Date()
    const prazo = new Date()
    prazo.setDate(hoje.getDate() + 14)

    salvos.push({
      codigo: codigoLivro,
      titulo: props.livro.titulo,
      autor: props.livro.autor,
      descricao: sinopse,
      capa: props.livro.capa,
      dataAgendada: hoje.toLocaleDateString('pt-BR'),
      prazoLeitura: prazo.toLocaleDateString('pt-BR')
    })

    localStorage.setItem('livrosAgendados', JSON.stringify(salvos))
  }

  emit('fechar')
  router.push('/agendados')
}
</script>

<template>
  <div class="modal-fundo" @click.self="emit('fechar')">
    <section class="modal">
      <button class="fechar" @click="emit('fechar')">
        <Icone name="lucide:x" color="#345442" />
      </button>

      <div class="livro-topo">
        <img
          :src="livro.capa"
          :alt="`Capa de ${livro.titulo}`"
          class="capa"
        />

        <div class="informacoes">
          <span class="genero">{{ livro.genero }}</span>

          <h2>{{ livro.titulo }}</h2>

          <p class="autor">por {{ livro.autor }}</p>

          <div class="nota-media">
            <span class="alinha-icone">
              <Icone name="mdi:star" color="#c28b22" />
              {{ notaMedia }}
            </span>
            <span>{{ quantidadeAvaliacoes }} avaliações</span>
          </div>

          <p class="disponibilidade">
            {{ exemplaresDisponiveis }} exemplares disponíveis
          </p>

          <div class="botoes">
            <button
              class="botao-principal"
              :disabled="emprestimoSolicitado"
              @click="solicitarEmprestimo"
            >
              {{ emprestimoSolicitado ? 'Solicitação enviada' : 'Solicitar empréstimo' }}
            </button>

            <button
              class="botao-secundario"
              :disabled="retiradaAgendada"
              @click="agendarRetirada"
            >
              {{ retiradaAgendada ? 'Retirada agendada' : 'Agendar retirada' }}
            </button>

            <button
              class="botao-favorito"
              :class="{ 'favorito-ativo': favorito }"
              @click="alternarFavorito(livro); router.push('/favoritos')"
            >
              <Icone
                :name="favorito ? 'mdi:heart' : 'mdi:heart-outline'"
                :color="favorito ? '#ffffff' : '#a23c58'"
              />
              <span>{{ favorito ? 'Favoritado' : 'Favoritos' }}</span>
            </button>
          </div>

          <p v-if="emprestimoSolicitado" class="mensagem">
            Solicitação de empréstimo registrada.
          </p>

          <p v-if="retiradaAgendada" class="mensagem">
            Retirada agendada.
          </p>
        </div>
      </div>

      <section class="secao">
        <h3>Sinopse</h3>
        <p>{{ sinopse }}</p>
      </section>

      <section class="secao">
        <h3>Informações do livro</h3>

        <div class="dados">
          <p><strong>Editora:</strong> {{ editora }}</p>
          <p><strong>Ano:</strong> {{ ano }}</p>
          <p><strong>Gênero:</strong> {{ livro.genero }}</p>
          <p><strong>Páginas:</strong> {{ paginas }}</p>
          <p><strong>Autor:</strong> {{ livro.autor }}</p>
        </div>
      </section>

      <section class="secao">
        <h3>Avalie este livro</h3>

        <p class="aviso">
          A avaliação estará disponível após a conclusão da leitura.
        </p>

        <div class="estrelas">
          <button
            v-for="valor in 5"
            :key="valor"
            :disabled="true"
          >
            <Icone
              :name="valor <= nota ? 'mdi:star' : 'mdi:star-outline'"
              color="#c28b22"
            />
          </button>
        </div>
      </section>

      <section class="secao">
        <h3>Comentários dos leitores</h3>

        <article
          v-for="comentario in comentarios"
          :key="comentario.nome"
          class="comentario"
        >
          <strong>{{ comentario.nome }}</strong>
          <span class="alinha-icone">
            <Icone name="mdi:star" color="#c28b22" />
            {{ comentario.nota }}/5
          </span>
          <p>{{ comentario.texto }}</p>
        </article>
      </section>
    </section>
  </div>
</template>


<style scoped>
.modal-fundo {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  background: #00000080;
}

.modal {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 30px;
  background: #f8faf8;
  border-radius: 14px;
  box-shadow: 0 10px 35px #0003;
}

.alinha-icone {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.fechar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}


.livro-topo {
  display: flex;
  gap: 25px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.capa {
  width: 190px;
  height: 270px;
  object-fit: contain;
  background: #e9eee9;
  border-radius: 8px;
}

.informacoes {
  flex: 1;
  min-width: 230px;
}

.genero {
  color: #246b46;
  font-weight: bold;
}

.informacoes h2 {
  margin: 10px 0;
  color: #123b2a;
  font-size: 27px;
}

.autor {
  color: #666;
}

.nota-media {
  display: flex;
  gap: 15px;
  margin: 18px 0;
}

.nota-media span:first-child {
  color: #c28b22;
  font-weight: bold;
}

.disponibilidade {
  color: #246b46;
  font-weight: bold;
}

.botoes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.botoes button {
  padding: 11px 14px;
  border: none;
  border-radius: 7px;
  cursor: pointer;
}

.botao-principal {
  background: #246b46;
  color: white;
}

.botao-secundario {
  background: #e1eee5;
  color: #246b46;
}

.botao-favorito {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.botao-favorito.favorito-ativo {
  background: #d9385a;
  color: white;
  font-weight: bold;
}


.botoes button:disabled {
  opacity: 0.6;
  cursor: default;
}

.secao {
  margin-top: 25px;
  padding: 20px;
  background: white;
  border: 1px solid #e1e8e2;
  border-radius: 10px;
}

.secao h3 {
  margin-top: 0;
  color: #123b2a;
}

.dados {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 8px;
}

.dados p {
  margin: 5px 0;
}

.aviso {
  color: #666;
}

.estrelas button {
  border: none;
  background: none;
  color: #c28b22;
  font-size: 25px;
}

.comentario {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.comentario span {
  margin-left: 12px;
  color: #c28b22;
}

.comentario p {
  margin-bottom: 0;
}

.mensagem {
  color: #246b46;
  font-weight: bold;
}

@media (max-width: 600px) {
  .modal-fundo {
    padding: 10px;
  }

  .modal {
    padding: 18px;
  }

  .capa {
    width: 130px;
    height: 190px;
  }

  .informacoes h2 {
    font-size: 22px;
  }
}
</style>
