<script setup lang="ts">
import { Handshake } from "@lucide/vue";
import LayoutBiblioteca from "@/components/layout/LayoutBiblioteca.vue";
import EstadoVazio from "@/components/layout/EstadoVazio.vue";
</script>
<template>
  <LayoutBiblioteca
    titulo="Seus empréstimos"
    descricao="Um espaço para acompanhar suas retiradas e devoluções."
    ><EstadoVazio
      titulo="Seus empréstimos, em um só lugar"
      descricao="Esta área está em preparação. Enquanto isso, descubra os títulos do acervo."
      ><template #icone
        ><Handshake
          :size="28"
          :stroke-width="1.4"
          aria-hidden="true" /></template></EstadoVazio
  ></LayoutBiblioteca>
</template>
