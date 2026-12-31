<template>
  <div class="scroll-progress" aria-hidden="true">
    <div :style="{ transform: 'scaleX(' + progress / 100 + ')' }"></div>
  </div>
</template>

<script setup>
const progress = ref(0)
let frame = 0
function update() {
  frame = 0
  const body = document.getElementById('article-reading-body')
  if (!body) return
  const rect = body.getBoundingClientRect()
  const distance = Math.max(1, rect.height - window.innerHeight)
  progress.value = Math.max(0, Math.min(100, Math.round(-rect.top / distance * 100)))
}
function schedule() { if (!frame) frame = requestAnimationFrame(update) }
onMounted(() => {
  update()
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
  window.addEventListener('load', schedule)
})
onUnmounted(() => {
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  window.removeEventListener('load', schedule)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<style scoped>
.scroll-progress { position: fixed; inset: 0 0 auto; height: 3px; z-index: 40; pointer-events: none; }
.scroll-progress div { width: 100%; height: 100%; background: var(--accent, #254bd8); transform-origin: left; }
@media (max-width: 767px) { .scroll-progress { display: none; } }
</style>
