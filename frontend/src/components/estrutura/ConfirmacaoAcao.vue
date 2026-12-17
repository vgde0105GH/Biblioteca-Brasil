<script setup lang="ts">
import { CircleHelp } from "@lucide/vue";
import JanelaDialogo from "./JanelaDialogo.vue";
defineProps<{ titulo: string; descricao: string }>();
defineEmits<{ confirmar: []; fechar: [] }>();
</script>
<template>
  <JanelaDialogo titulo-id="titulo-confirmacao" @fechar="$emit('fechar')"
    ><section class="confirmacao-acao">
      <span class="icone-confirmacao"
        ><CircleHelp :size="28" aria-hidden="true"
      /></span>
      <h2 id="titulo-confirmacao">{{ titulo }}</h2>
      <p>{{ descricao }}</p>
      <footer>
        <button class="botao-padrao secundario" @click="$emit('fechar')">
          Voltar</button
        ><button class="botao-padrao" @click="$emit('confirmar')">
          Confirmar alteração
        </button>
      </footer>
    </section></JanelaDialogo
  >
</template>
<style scoped>
.confirmacao-acao {
  padding: 20px 0;
}
.icone-confirmacao {
  display: inline-flex;
  padding: 16px;
  margin-bottom: 20px;
  border-radius: 18px;
  color: var(--verde);
  background: var(--superficie-suave);
}
.confirmacao-acao h2 {
  font-size: clamp(24px, 3vw, 30px);
  margin-bottom: 12px;
}
.confirmacao-acao p {
  color: var(--suave);
  line-height: 1.8;
}
.confirmacao-acao footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 28px;
}
@media (max-width: 480px) {
  .confirmacao-acao footer {
    flex-direction: column-reverse;
  }
  .confirmacao-acao footer button {
    width: 100%;
  }
}
</style>
