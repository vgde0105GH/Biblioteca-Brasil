<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from "vue";

import Sidebar from "../../components/Sidebar.vue";
import Header from "../../components/Header.vue";

// DADOS DO USUÁRIO
const nome = ref("Nome do usuário");
const bio = ref("Bio");

const descricao = ref(
  "Esta é a descrição do usuário. Aqui você pode escrever sobre seus gostos, seus livros favoritos, suas experiências de leitura e outras informações interessantes. A descrição pode ser bem grande e terá a opção de continuar lendo.",
);

// FOTO DE PERFIL
const foto = ref<string | null>(null);
const arquivoFoto = ref<HTMLInputElement | null>(null);

function abrirArquivos() {
  arquivoFoto.value?.click();
}

function selecionarFoto(event: Event) {
  const arquivo = (event.target as HTMLInputElement).files?.[0];

  if (!arquivo) return;

  if (!arquivo.type.startsWith("image/")) {
    alert("Selecione um arquivo de imagem!");
    return;
  }

  if (foto.value) {
    URL.revokeObjectURL(foto.value);
  }

  foto.value = URL.createObjectURL(arquivo);
}

// DESCRIÇÃO
const limite = 115;
const mostrarDescricaoCompleta = ref(false);

const descricaoCurta = computed(() => {
  if (descricao.value.length <= limite) {
    return descricao.value;
  }

  return descricao.value.slice(0, limite) + "...";
});

// MENU INTERNO
const paginaAtual = ref("Sobre");

const paginas = [
  { nome: "Sobre", icone: "ℹ" },
  { nome: "Minhas Bibliotecas", icone: "▥" },
  { nome: "Bibliotecas de conta", icone: "♟" },
  { nome: "Categorias", icone: "📁" },
  { nome: "Gerenciador", icone: "☷" },
];

// SALVAR ALTERAÇÕES
function salvarAlteracoes() {
  if (!nome.value.trim()) {
    alert("Digite um nome para seu perfil!");
    return;
  }

  paginaAtual.value = "Sobre";
  alert("Perfil atualizado com sucesso!");
}

// LIMPAR URL DA FOTO
onBeforeUnmount(() => {
  if (foto.value) {
    URL.revokeObjectURL(foto.value);
  }
});
</script>

<template>
  <div class="pagina">
    <Sidebar />

    <main class="conteudo">
      <Header titulo="Conta e perfil" />

      <!-- CARTÃO DO PERFIL -->
      <section class="cartao-perfil">
        <div class="area-foto">
          <div class="foto" @click="abrirArquivos">
            <img v-if="foto" :src="foto" alt="Foto do usuário" />

            <div v-else class="usuario-padrao">
              <span class="silhueta">●</span>
              <span class="corpo">●</span>
            </div>

            <div class="camera">📷</div>
          </div>

          <input
            ref="arquivoFoto"
            type="file"
            accept="image/*"
            hidden
            @change="selecionarFoto"
          />

          <span class="texto-foto">Alterar foto</span>
        </div>

        <div class="dados">
          <h1>{{ nome }}</h1>
          <h2>{{ bio }}</h2>

          <p class="descricao">
            {{ descricaoCurta }}

            <button
              v-if="descricao.length > limite"
              class="continuar"
              @click="mostrarDescricaoCompleta = true"
            >
              Continuar lendo
            </button>
          </p>
        </div>
      </section>

      <!-- ÁREA INTERNA DO PERFIL -->
      <section class="estrutura">
        <!-- MENU INTERNO -->
        <aside class="menu-perfil">
          <h3>Minha conta</h3>

          <nav>
            <button
              v-for="pagina in paginas"
              :key="pagina.nome"
              :class="{ ativo: paginaAtual === pagina.nome }"
              @click="paginaAtual = pagina.nome"
            >
              <span>{{ pagina.icone }}</span>
              {{ pagina.nome }}
            </button>
          </nav>
        </aside>

        <!-- PAINEL PRINCIPAL -->
        <main class="painel">
          <!-- SOBRE -->
          <div v-if="paginaAtual === 'Sobre'" class="conteudo-painel">
            <h2>Sobre o usuário</h2>

            <p>
              Bem-vindo ao seu perfil! Aqui você pode visualizar suas
              informações pessoais e personalizar sua conta.
            </p>

            <div class="informacao">
              <span>Nome do usuário</span>
              <strong>{{ nome }}</strong>
            </div>

            <div class="informacao">
              <span>Bio</span>
              <strong>{{ bio }}</strong>
            </div>

            <div class="informacao">
              <span>Descrição</span>
              <p>{{ descricao }}</p>
            </div>
          </div>

          <!-- MINHAS BIBLIOTECAS -->
          <div
            v-else-if="paginaAtual === 'Minhas Bibliotecas'"
            class="conteudo-painel"
          >
            <h2>Minhas Bibliotecas</h2>
            <p>Aqui aparecerão suas bibliotecas e livros.</p>
          </div>

          <!-- BIBLIOTECAS DA CONTA -->
          <div
            v-else-if="paginaAtual === 'Bibliotecas de conta'"
            class="conteudo-painel"
          >
            <h2>Bibliotecas da conta</h2>
            <p>Aqui aparecerão as bibliotecas da sua conta.</p>
          </div>

          <!-- CATEGORIAS -->
          <div v-else-if="paginaAtual === 'Categorias'" class="conteudo-painel">
            <h2>Categorias</h2>
            <p>Aqui aparecerão as categorias dos livros.</p>
          </div>

          <!-- GERENCIADOR -->
          <div v-else-if="paginaAtual === 'Gerenciador'" class="gerenciador">
            <h2>Gerenciar perfil</h2>

            <p class="subtitulo">Edite as informações do seu perfil.</p>

            <label>Nick / Nome do usuário</label>

            <input
              v-model="nome"
              placeholder="Digite seu nome"
              maxlength="40"
            />

            <label>Bio</label>

            <input v-model="bio" placeholder="Digite sua bio" maxlength="100" />

            <label>Descrição</label>

            <textarea
              v-model="descricao"
              placeholder="Escreva sua descrição..."
              rows="6"
              maxlength="2000"
            ></textarea>

            <button class="salvar" @click="salvarAlteracoes">
              ✓ Salvar alterações
            </button>
          </div>
        </main>
      </section>
    </main>

    <!-- MODAL DA DESCRIÇÃO -->
    <div
      v-if="mostrarDescricaoCompleta"
      class="fundo-modal"
      @click.self="mostrarDescricaoCompleta = false"
    >
      <div class="modal">
        <button class="fechar" @click="mostrarDescricaoCompleta = false">
          ×
        </button>

        <h2>Sobre o usuário</h2>

        <p>{{ descricao }}</p>

        <button class="botao-fechar" @click="mostrarDescricaoCompleta = false">
          Fechar
        </button>
      </div>
    </div>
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
}

/* CARTÃO DO PERFIL */
.cartao-perfil {
  display: flex;
  align-items: center;
  gap: 25px;
  background: white;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  padding: 25px;
  margin-top: 30px;
  box-shadow: 0 3px 10px #00000008;
}

.area-foto {
  width: 145px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.foto {
  width: 125px;
  height: 125px;
  border-radius: 50%;
  border: 4px solid #e1e9e2;
  background: #eaf2ec;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.usuario-padrao {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #176b43;
}

.silhueta {
  font-size: 55px;
  line-height: 50px;
}

.corpo {
  font-size: 75px;
  line-height: 45px;
}

.camera {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background: #176b43;
  color: white;
  padding: 7px;
  border-radius: 50%;
  font-size: 14px;
}

.texto-foto {
  color: #176b43;
  font-size: 13px;
  font-weight: bold;
}

.dados {
  flex: 1;
  min-width: 0;
}

.dados h1 {
  font-size: 28px;
  color: #123b2a;
  margin: 0 0 5px;
}

.dados h2 {
  font-size: 17px;
  color: #176b43;
  margin: 0 0 12px;
}

.descricao {
  font-size: 14px;
  color: #68756c;
  line-height: 1.6;
  margin: 0;
}

.continuar {
  border: none;
  background: transparent;
  color: #176b43;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
}

/* ESTRUTURA */
.estrutura {
  display: flex;
  gap: 20px;
  margin-top: 25px;
  align-items: flex-start;
}

/* MENU INTERNO */
.menu-perfil {
  width: 225px;
  min-width: 225px;
  background: white;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  padding: 20px 15px;
}

.menu-perfil h3 {
  color: #123b2a;
  font-size: 17px;
  margin: 0 0 18px 8px;
}

.menu-perfil nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-perfil button {
  width: 100%;
  border: none;
  border-radius: 8px;
  padding: 12px;
  background: transparent;
  color: #405c49;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;
}

.menu-perfil button span {
  margin-right: 8px;
}

.menu-perfil button:hover {
  background: #edf5ef;
}

.menu-perfil button.ativo {
  background: #176b43;
  color: white;
}

/* PAINEL */
.painel {
  flex: 1;
  min-width: 0;
  min-height: 350px;
  background: white;
  border: 1px solid #e4ebe5;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 3px 10px #00000008;
}

.conteudo-painel h2,
.gerenciador h2 {
  margin: 0 0 12px;
  color: #123b2a;
  font-size: 23px;
}

.conteudo-painel > p,
.subtitulo {
  color: #68756c;
  font-size: 14px;
  line-height: 1.6;
}

/* INFORMAÇÕES */
.informacao {
  padding: 16px 0;
  border-bottom: 1px solid #e4ebe5;
}

.informacao span {
  display: block;
  color: #68756c;
  font-size: 13px;
  margin-bottom: 6px;
}

.informacao strong {
  color: #123b2a;
  font-size: 15px;
}

.informacao p {
  color: #405c49;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* GERENCIADOR */
.gerenciador {
  max-width: 650px;
}

.subtitulo {
  margin-bottom: 25px;
}

.gerenciador label {
  display: block;
  margin-top: 18px;
  margin-bottom: 7px;
  font-weight: bold;
  color: #123b2a;
  font-size: 14px;
}

.gerenciador input,
.gerenciador textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #cbd9ce;
  border-radius: 8px;
  font-family: Arial, sans-serif;
  font-size: 14px;
  outline-color: #176b43;
  background: white;
}

.gerenciador textarea {
  resize: vertical;
}

.salvar {
  margin-top: 20px;
  padding: 12px 22px;
  background: #176b43;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.2s;
}

.salvar:hover {
  background: #105333;
}

/* MODAL */
.fundo-modal {
  position: fixed;
  inset: 0;
  background: #0009;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 10;
}

.modal {
  position: relative;
  background: white;
  width: 100%;
  max-width: 500px;
  padding: 28px;
  border-radius: 15px;
  box-shadow: 0 5px 20px #0005;
}

.modal h2 {
  color: #123b2a;
}

.modal p {
  color: #405c49;
  line-height: 1.7;
  overflow-wrap: anywhere;
}

.fechar {
  position: absolute;
  right: 15px;
  top: 10px;
  border: none;
  background: transparent;
  color: #123b2a;
  font-size: 28px;
  cursor: pointer;
}

.botao-fechar {
  background: #176b43;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

/* RESPONSIVIDADE */
@media (max-width: 900px) {
  .estrutura {
    flex-direction: column;
  }

  .menu-perfil {
    width: 100%;
    min-width: 0;
  }

  .menu-perfil nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .pagina {
    flex-direction: column;
  }

  .conteudo {
    padding: 15px;
  }

  .cartao-perfil {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }

  .dados h1 {
    font-size: 24px;
  }

  .painel {
    padding: 20px 15px;
  }

  .menu-perfil nav {
    grid-template-columns: 1fr;
  }
}
</style>
