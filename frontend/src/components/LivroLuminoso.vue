<template>
  <div class="livro-luminoso" aria-hidden="true">
    <div class="volume">
      <div
        v-for="lado in ['esquerda', 'direita']"
        :key="lado"
        class="metade"
        :class="lado"
      >
        <span v-for="folha in 12" :key="folha" :style="{ '--folha': folha }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
:where(.livro-luminoso) {
  position: relative;
  aspect-ratio: 1.45;
  pointer-events: none;
  color: var(--menta);
  background: radial-gradient(ellipse closest-side, #10b98129, transparent);
}
.volume {
  position: absolute;
  inset: 16% 8% 10%;
  filter: drop-shadow(0 0 8px #10b98150);
}
.metade {
  position: absolute;
  inset: 0 50% 0 0;
  transform-origin: right;
}
.direita {
  transform: scaleX(-1);
  color: #76d6fa;
}
.metade span:nth-child(4),
.metade span:nth-child(5) {
  color: #ffe669;
  opacity: 0.75;
}
.metade span {
  position: absolute;
  inset: 26% 0 0 0;
  border: 1px solid currentColor;
  background: linear-gradient(125deg, #10b9810a, #10b98103 75%, #10b98119);
  border-radius: 7% 86% 0 6% / 6% 36% 0 6%;
  transform-origin: 100% 100%;
  transform: skewY(calc(1deg + var(--folha) * 1.45deg))
    scaleX(calc(1 - var(--folha) * 0.025));
  opacity: calc(0.18 + var(--folha) * 0.05);
}
.metade span:last-child {
  background: linear-gradient(135deg, #10b98138, transparent 65%);
  opacity: 1;
}
@media (prefers-reduced-motion: no-preference) {
  .volume {
    animation: flutuar 5s ease-in-out infinite alternate;
  }
  .metade span {
    animation: folhear 680ms calc(var(--folha) * 38ms)
      cubic-bezier(0.17, 0.84, 0.29, 1) backwards;
  }
}
@keyframes folhear {
  from {
    transform: skewY(0deg) scaleX(0.98) scaleY(0.1);
    opacity: 0;
  }
}
@keyframes flutuar {
  from {
    translate: 0 1%;
  }
  to {
    translate: 0 -3%;
  }
}
</style>
