<script setup lang="ts">
import { ArrowUp } from "@lucide/vue";
import IconeInstagram from "@/components/estrutura/IconeInstagram.vue";
import RevelarAoRolar from "@/components/inicio/RevelarAoRolar.vue";
import MarcaBiblioteca from "@/components/estrutura/MarcaBiblioteca.vue";
import { redesSociais } from "@/dados/redes-sociais";

const ano = new Date().getFullYear();
</script>

<template>
  <footer class="rodape-publico">
    <div class="largura-institucional">
      <RevelarAoRolar class="colunas-rodape">
        <div class="apresentacao-rodape">
          <MarcaBiblioteca />
          <p>Leitura, pesquisa e conhecimento para mais pessoas.</p>
          <a
            v-if="redesSociais.instagram"
            class="instagram-biblioteca"
            :href="redesSociais.instagram"
            target="_blank"
            rel="noopener noreferrer"
            ><IconeInstagram />Instagram</a
          >
          <span v-else class="instagram-biblioteca"
            ><IconeInstagram />Instagram <small>Em breve</small></span
          >
        </div>
        <nav aria-label="Explore a biblioteca">
          <h2>Explore</h2>
          <RouterLink :to="{ name: 'inicio', hash: '#sobre' }"
            >Sobre o site</RouterLink
          ><RouterLink :to="{ name: 'inicio', hash: '#bibliotecas' }"
            >Nossas unidades</RouterLink
          >
        </nav>
        <nav aria-label="Sua conta">
          <h2>Sua conta</h2>
          <RouterLink :to="{ name: 'login' }">Entrar</RouterLink
          ><RouterLink :to="{ name: 'cadastro' }">Cadastrar</RouterLink>
        </nav>
        <nav aria-label="Informações de uso">
          <h2>Informações</h2>
          <RouterLink :to="{ name: 'termos-de-uso' }">Termos de uso</RouterLink
          ><RouterLink :to="{ name: 'termos-de-uso', hash: '#dados-pessoais' }"
            >Privacidade</RouterLink
          >
        </nav>
      </RevelarAoRolar>
      <div class="base-rodape">
        <small>© {{ ano }} Biblioteca Brasil</small
        ><RouterLink :to="{ name: 'inicio', hash: '#topo' }"
          >Voltar ao topo <ArrowUp :size="18" aria-hidden="true"
        /></RouterLink>
      </div>
    </div>
  </footer>
</template>

<style>
.rodape-publico {
  padding: 60px 0 26px;
  border-top: 1px solid var(--vidro);
  background: var(--floresta);
  color: #fff;
}
.colunas-rodape {
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.8fr 1fr;
  gap: clamp(24px, 4vw, 48px);
}
.rodape-publico .marca-biblioteca {
  color: #fff;
}
.rodape-publico .marca-biblioteca > span {
  font-size: 21px;
}
.apresentacao-rodape > p {
  max-width: 280px;
  margin: 20px 0 18px;
  font-size: 14px;
  line-height: 1.8;
  color: #e0ece6;
}
.instagram-biblioteca {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 14px;
}
.instagram-biblioteca small {
  color: #c3d9ce;
  font-size: 12px;
}
.colunas-rodape nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}
.colunas-rodape h2 {
  margin: 0 0 6px;
  font-size: 15px;
  line-height: 1.5;
  font-weight: 600;
}
.colunas-rodape nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: #e0ece6;
  font-size: 14px;
  line-height: 1.6;
}
.colunas-rodape nav a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
  color: #fff;
}
.base-rodape {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 40px;
  padding-top: 22px;
  border-top: 1px solid var(--vidro);
}
.base-rodape small {
  font-size: 12px;
  color: #d4e4dc;
}
.base-rodape > a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-size: 13px;
}
@media (max-width: 900px) {
  .colunas-rodape {
    grid-template-columns: 1.3fr 1fr;
    gap: 36px;
  }
}
@media (max-width: 480px) {
  .rodape-publico {
    padding-top: 40px;
  }
  .colunas-rodape {
    grid-template-columns: 1fr 1fr;
    gap: 32px 20px;
  }
  .apresentacao-rodape {
    grid-column: 1 / -1;
  }
  .base-rodape {
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 28px;
  }
}
</style>
