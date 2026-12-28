<template>
  <div class="blog-mobile-menu">
    <button ref="trigger" type="button" class="blog-menu-trigger" aria-label="Меню блога" aria-haspopup="dialog" @click="open">
      <Menu :size="19" aria-hidden="true" /><span>Меню</span>
    </button>
    <dialog ref="panel" class="blog-menu-panel" aria-labelledby="blog-menu-title"
      @cancel.prevent="close()" @click="onBackdrop">
      <div class="blog-menu-heading">
        <h2 id="blog-menu-title">Меню блога</h2>
        <button ref="closeButton" type="button" aria-label="Закрыть меню" @click="close()"><X :size="22" aria-hidden="true" /></button>
      </div>
      <nav aria-label="Навигация блога">
        <a href="#archive" @click="goToArchive">Все материалы</a>
        <a href="#topics" @click="close(false)">Темы блога</a>
        <NuxtLink to="/" @click="close(false)">Обо мне</NuxtLink>
        <p>Темы</p>
        <a v-for="topic in topics" :key="topic.id" :href="'#topic-' + topic.id" @click="close(false)">{{ topic.label }}</a>
        <a href="https://t.me/artemselifanov" target="_blank" rel="noopener noreferrer" @click="close()">Связаться</a>
      </nav>
    </dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X } from 'lucide-vue-next'

defineProps({ topics: { type: Array, required: true } })
const emit = defineEmits(['archive'])
const panel = ref(null)
const trigger = ref(null)
const closeButton = ref(null)
let overflow = null

function open() {
  if (!panel.value || panel.value.open) return
  overflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
  panel.value.showModal()
  closeButton.value?.focus()
}
function close(restoreFocus = true) {
  if (panel.value?.open) panel.value.close()
  if (overflow !== null) {
    document.documentElement.style.overflow = overflow
    overflow = null
  }
  if (restoreFocus) trigger.value?.focus({ preventScroll: true })
}
function goToArchive() {
  close(false)
  emit('archive')
}
function onBackdrop(event) {
  if (event.target !== panel.value) return
  const rect = panel.value.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close()
}
function onResize() {
  if (window.matchMedia('(min-width: 901px)').matches && panel.value?.open) close(false)
}
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => {
  window.removeEventListener('resize', onResize)
  close(false)
})
</script>

<style scoped>
.blog-mobile-menu { display: none; }
@media (max-width: 900px) {
  .blog-mobile-menu { display: block; }
}
.blog-menu-trigger, .blog-menu-heading button { display: inline-flex; align-items: center; justify-content: center; gap: 5px; background: none; border: 0; color: var(--ink); min-height: 44px; cursor: pointer; }
.blog-menu-trigger { font-size: var(--type-label); }
@media (max-width: 900px) {
  .blog-menu-trigger { width: 40px; border: 1px solid var(--soft-rule); }
  .blog-menu-trigger span { display: none; }
}
.blog-menu-trigger svg { color: var(--orange); }
.blog-menu-panel { position: fixed; inset: 0 0 0 auto; margin: 0; width: min(390px, 88vw); height: 100%; height: 100dvh; max-width: none; max-height: none; padding: 0; border: 0; background: white; color: var(--ink); }
.blog-menu-panel[open] { display: flex; flex-direction: column; animation: menu-enter 220ms cubic-bezier(.32,.72,0,1); }
.blog-menu-panel::backdrop { background: rgb(0 0 0 / .45); }
.blog-menu-heading { display: flex; align-items: center; justify-content: space-between; padding: max(12px, env(safe-area-inset-top)) 16px 12px; border-bottom: 2px solid var(--ink); }
.blog-menu-heading h2 { font-size: var(--type-card); font-weight: 800; }
.blog-menu-panel nav { overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px max(16px, env(safe-area-inset-bottom)); }
.blog-menu-panel nav a { display: flex; align-items: center; min-height: 44px; border-bottom: 1px solid var(--soft-rule); font-size: var(--type-body); }
.blog-menu-panel nav p { margin: 16px 0 4px; font-weight: 800; }
@keyframes menu-enter { from { transform: translateX(100%); } to { transform: translateX(0); } }
@media (prefers-reduced-motion: reduce) { .blog-menu-panel[open] { animation: none; } }
</style>
