<script setup lang="ts">
import { computed, ref, watch } from "vue";

const propriedades = defineProps<{
  capa?: string;
  compacta?: boolean;
  titulo: string;
  autor?: string;
}>();
// A mesma obra mantém sua paleta em todas as listas, inclusive sem imagem.
const matiz = computed(() => {
  let valor = 0;
  for (const letra of propriedades.titulo)
    valor = (valor * 31 + letra.charCodeAt(0)) % 360;
  return valor;
});
const indisponivel = ref(!propriedades.capa);
watch(
  () => propriedades.capa,
  (valor) => {
    indisponivel.value = !valor;
  },
);
function conferirCapa(evento: Event) {
  const imagem = evento.target as HTMLImageElement;
  if (imagem.naturalWidth < 5) indisponivel.value = true;
}
</script>
<template>
  <div
    class="capa-livro"
    :class="{ 'sem-capa': indisponivel, 'capa-compacta': compacta }"
  >
    <img
      v-if="!indisponivel"
      :src="capa"
      :alt="`Capa de ${titulo}`"
      loading="lazy"
      @error="indisponivel = true"
      @load="conferirCapa"
    />
    <div
      v-else
      class="capa-alternativa"
      :data-estampa="(matiz + titulo.length) % 4"
      :style="{ '--matiz': matiz + 'deg' }"
      role="img"
      :aria-label="`Capa tipográfica de ${titulo}`"
    >
      <strong>{{ titulo }}</strong><span v-if="autor">{{ autor }}</span>
    </div>
  </div>
</template>
<style scoped>
.capa-livro {
  position: relative;
  container-type: inline-size;
  isolation: isolate;
  width: 100%;
  min-width: 0;
  aspect-ratio: 2/3;
  overflow: hidden;
  border-radius: 4px 8px 8px 4px;
  background: var(--superficie-suave);
  box-shadow:
    inset 0 0 0 1px #0001,
    1px 3px 3px #061a1029,
    4px 14px 16px -9px #061a1075;
  transition:
    transform var(--fluidez),
    box-shadow var(--fluidez);
}
.capa-livro::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    #0006,
    #ffffff26 1.5%,
    #0001 3%,
    #0003 4%,
    #fff2 5%,
    transparent 7%
  );
  box-shadow: inset 0 0 0 1px #0001;
}
img,
.capa-alternativa {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms cubic-bezier(0.2, 0.75, 0.25, 1);
}
.capa-alternativa {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 6cqw;
  text-align: center;
  color: white;
  padding: 34% 10% 0;
  isolation: isolate;
  background:
    radial-gradient(#fff2 0.4px, transparent 0.8px) 0 0 / 3px 3px,
    radial-gradient(
      circle at 82% 90%,
      hsl(calc(var(--matiz) + 45deg) 62% 48%),
      transparent 33%
    ),
    linear-gradient(
      150deg,
      hsl(var(--matiz) 65% 31%),
      hsl(calc(var(--matiz) + 22deg) 56% 12%) 62%
    );
}
.capa-alternativa[data-estampa="3"] {
  align-items: flex-start;
  text-align: left;
  padding-inline: 13%;
}
.capa-alternativa[data-estampa="3"] strong {
  font-family: "Inter", sans-serif;
  font-weight: 800;
  font-size: 10cqw;
  text-transform: uppercase;
}
.capa-alternativa[data-estampa="3"]::before {
  left: 35%;
  bottom: -52%;
  border-radius: 8%;
  rotate: 28deg;
  background: repeating-linear-gradient(
    90deg,
    #ffffff40 0 1px,
    transparent 1px 2.4cqw
  );
}
.capa-alternativa:before {
  content: "";
  position: absolute;
  z-index: -1;
  width: 135%;
  aspect-ratio: 1;
  bottom: -62%;
  left: -50%;
  border-radius: 50%;
  background: repeating-radial-gradient(
    circle,
    #ffdf963d 0 1px,
    transparent 1px 3cqw
  );
  pointer-events: none;
}
.capa-alternativa[data-estampa="1"]::after {
  content: "";
  position: absolute;
  z-index: -2;
  width: 31%;
  aspect-ratio: 1;
  bottom: 15%;
  left: 18%;
  border-radius: 50%;
  background: linear-gradient(#ffedc4, #ff9062);
}
.capa-alternativa[data-estampa="1"]::before {
  width: 100%;
  left: 0;
  bottom: 0;
  aspect-ratio: 3;
  border-radius: 0;
  background: repeating-linear-gradient(
    135deg,
    hsl(var(--matiz) 55% 14%) 0 2px,
    transparent 2px 4cqw
  );
  clip-path: polygon(0 20%, 36% 65%, 64% 25%, 100% 80%, 100% 100%, 0 100%);
}
.capa-alternativa[data-estampa="1"] strong {
  font-family: "Inter", sans-serif;
  font-weight: 800;
  letter-spacing: -0.055em;
  font-size: 10.5cqw;
}
.capa-alternativa[data-estampa="2"]::before {
  width: 68%;
  left: 16%;
  bottom: -19%;
  background: repeating-linear-gradient(
    0deg,
    #fef3c7aa 0 1.6cqw,
    transparent 1.6cqw 3.4cqw
  );
}
.capa-alternativa[data-estampa="2"] strong {
  font-style: italic;
}
.capa-alternativa strong,
.capa-alternativa span {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  text-shadow: 0 1px 4px #0006;
}
.capa-alternativa strong {
  font-family: Georgia, serif;
  font-size: 12cqw;
  line-height: 1.08;
  letter-spacing: -0.04em;
  -webkit-line-clamp: 4;
  text-wrap: balance;
}
.capa-alternativa span {
  font-size: 5.5cqw;
  line-height: 1.4;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  -webkit-line-clamp: 2;
}

@container (max-width:165px) {
  .capa-alternativa {
    padding-top: 42%;
    gap: 4cqw;
  }
  .capa-alternativa strong {
    -webkit-line-clamp: 3;
  }
}
.capa-livro.capa-compacta {
  width: 100px;
  flex: 0 0 100px;
}
.capa-compacta .capa-alternativa {
  padding-top: 24%;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .cartao-acervo:hover .capa-livro {
    transform: perspective(900px) rotateY(-7deg);
    box-shadow:
      inset 0 0 0 1px #0001,
      2px 4px 5px #061a1029,
      12px 22px 26px -12px #061a108c;
  }
  .cartao-acervo:hover .capa-livro img,
  .cartao-acervo:hover .capa-alternativa {
    transform: scale(1.05);
  }
}
</style>
