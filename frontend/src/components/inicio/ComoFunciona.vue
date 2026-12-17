<script setup lang="ts">
import { MapPin, UserRound, BookOpen } from "@lucide/vue";
import RevelarAoRolar from "@/components/inicio/RevelarAoRolar.vue";

const passos = [
  {
    icone: MapPin,
    titulo: "Conheça as unidades",
    descricao: "Descubra os espaços e os acervos das nossas três cidades.",
  },
  {
    icone: UserRound,
    titulo: "Crie sua conta",
    descricao: "Preencha seus dados e mantenha suas informações atualizadas.",
  },
  {
    icone: BookOpen,
    titulo: "Retire seus livros",
    descricao: "Consulte a unidade e retire até cinco livros por pessoa.",
  },
];
</script>

<template>
  <section id="sobre" class="sobre-biblioteca" aria-label="Como funciona">
    <div class="largura-institucional">
      <ol class="passos-biblioteca">
        <RevelarAoRolar
          v-for="(passo, indice) in passos"
          :key="passo.titulo"
          tag="li"
          :efeito="(['esquerda', 'subir', 'direita'] as const)[indice]"
          :atraso="indice * 130"
        >
          <component
            :is="passo.icone"
            :size="32"
            :stroke-width="1.6"
            aria-hidden="true"
          />
          <div>
            <h3>{{ passo.titulo }}</h3>
            <p>{{ passo.descricao }}</p>
          </div>
        </RevelarAoRolar>
      </ol>
    </div>
  </section>
</template>

<style>
.sobre-biblioteca {
  padding-block: clamp(64px, 8vw, 100px) 64px;
  color: #fff;
}
.passos-biblioteca {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--espaco-g);
  margin: 0;
  padding: 0;
  list-style: none;
}
.passos-biblioteca li {
  display: flex;
  align-items: flex-start;
  gap: var(--espaco-m);
  padding: clamp(20px, 2.2vw, 28px);
  border: 1px solid var(--vidro);
  border-radius: var(--raio-cartao);
  background: linear-gradient(145deg, #ffffff0d, #ffffff05);
  backdrop-filter: blur(12px);
  transition:
    translate var(--fluidez),
    border-color var(--fluidez),
    box-shadow var(--fluidez);
}
@media (hover: hover) and (pointer: fine) {
  .passos-biblioteca li:hover {
    border-color: #22a76580;
    box-shadow: 0 20px 44px -18px #22a76540;
  }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .passos-biblioteca li:hover {
    translate: 0 -4px;
  }
}
.passos-biblioteca svg {
  flex-shrink: 0;
  padding: 10px;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: #22a76520;
  color: var(--menta);
}
.passos-biblioteca h3 {
  margin: 0 0 10px;
  font-size: 17px;
  line-height: 1.5;
  font-weight: 550;
}
.passos-biblioteca p {
  margin: 0;
  color: #d8e6df;
  font-size: 15px;
  line-height: 1.8;
}
.convite-cadastro {
  padding-block: 20px 80px;
  color: #fff;
}
.faixa-cadastro {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 44px 48px;
  border: 1px solid var(--vidro);
  border-radius: 18px;
  background: linear-gradient(115deg, #22a76526, #ffffff06);
  backdrop-filter: blur(16px);
}
.faixa-cadastro h2 {
  max-width: 610px;
  margin: 0;
  font-size: 32px;
  line-height: 1.3;
  font-weight: 550;
  letter-spacing: -0.9px;
}
.faixa-cadastro p {
  margin: 14px 0 0;
  color: #d8e6df;
  font-size: 16px;
  line-height: 1.7;
}
.faixa-cadastro > a {
  flex-shrink: 0;
}
@media (max-width: 900px) {
  .passos-biblioteca {
    gap: 16px;
  }
  .passos-biblioteca li {
    flex-direction: column;
  }
  .faixa-cadastro {
    padding: 32px;
  }
  .faixa-cadastro h2 {
    font-size: 27px;
  }
}
@media (max-width: 800px) {
  .sobre-biblioteca {
    padding-block: 64px 40px;
  }
  .passos-biblioteca {
    grid-template-columns: 1fr;
    gap: 16px;
    max-width: 620px;
  }
  .passos-biblioteca li {
    flex-direction: row;
    gap: 18px;
  }
  .faixa-cadastro {
    flex-direction: column;
    align-items: flex-start;
    padding: 28px 22px;
    gap: 24px;
  }
  .faixa-cadastro > a {
    width: 100%;
  }
  .convite-cadastro {
    padding-bottom: 52px;
  }
}
</style>
