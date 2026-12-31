<template>
  <button
    v-show="visible"
    type="button"
    class="site-back-to-top"
    aria-label="Наверх"
    @click="goToTop"
  >
    <ArrowUp :size="21" aria-hidden="true" />
  </button>
</template>

<script setup>
import { ArrowUp } from 'lucide-vue-next'

const visible = ref(false)

function updateVisibility() {
  visible.value = window.scrollY > 400
}

function goToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

onMounted(() => {
  updateVisibility()
  window.addEventListener('scroll', updateVisibility, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateVisibility)
})
</script>

<style scoped>
.site-back-to-top {
  position: fixed;
  right: max(20px, env(safe-area-inset-right));
  bottom: max(20px, env(safe-area-inset-bottom));
  z-index: 45;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid #343432;
  border-radius: 50%;
  color: #fff;
  background: #141412;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.site-back-to-top:hover { background: #b63800; }
.site-back-to-top:focus-visible { outline: 2px solid #d44100; outline-offset: 3px; }
@media (max-width: 767px) {
  .site-back-to-top {
    right: max(12px, env(safe-area-inset-right));
    bottom: max(76px, calc(env(safe-area-inset-bottom) + 60px));
  }
}
@media (prefers-reduced-motion: reduce) {
  .site-back-to-top { transition: none; }
}
</style>
