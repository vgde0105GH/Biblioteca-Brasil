<script setup lang="ts">
import { ref, watch } from "vue";
import { BookOpen } from "@lucide/vue";
const propriedades = defineProps<{
  capa?: string;
  compacta?: boolean;
  titulo: string;
  autor?: string;
}>();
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
      role="img"
      :aria-label="`Capa indisponível: ${titulo}`"
    >
      <BookOpen :size="28" :stroke-width="1.2" aria-hidden="true" /><strong>{{
        titulo
      }}</strong
      ><span v-if="autor">{{ autor }}</span>
    </div>
  </div>
</template>
<style scoped>
.capa-livro {
  display: grid;
  place-items: center;
  width: 100%;
  min-width: 0;
  height: 240px;
  padding: 20px;
  background: #f0f3ed;
  border-radius: 12px;
  overflow: hidden;
}
img {
  width: 100%;
  height: 100%;
  max-height: 200px;
  object-fit: contain;
  filter: drop-shadow(3px 5px 4px #223c3026);
  transition: transform 260ms;
}
.sem-capa {
  padding: 22px;
  background: #edf1e9;
}
.capa-alternativa {
  display: flex;
  width: 100%;
  max-width: 140px;
  height: 196px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 20px 14px;
  border-left: 5px solid #ffffff28;
  border-radius: 2px 6px 6px 2px;
  background: #335947;
  box-shadow:
    4px 5px 0 #dce2d6,
    7px 8px 12px #223c3015;
  color: #f4edd3;
  text-align: center;
}
.capa-alternativa strong {
  font-size: 13px;
  font-weight: 550;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.capa-alternativa span {
  font-size: 9px;
  line-height: 1.5;
  color: #e0e6d7;
}
.capa-alternativa svg {
  flex-shrink: 0;
}
@media (hover: hover) {
  .capa-livro:hover img {
    transform: translateY(-3px);
  }
}
.capa-compacta .capa-alternativa {
  width: 68px;
  height: 100px;
  padding: 12px;
  gap: 0;
}
.capa-compacta .capa-alternativa :is(strong, span) {
  display: none;
}
.capa-livro.capa-compacta {
  width: 112px;
  height: 150px;
  padding: 12px;
  flex: 0 0 112px;
}
</style>
