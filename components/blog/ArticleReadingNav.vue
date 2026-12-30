<template>
  <div class="reading-nav">
    <button class="mobile-trigger" type="button" aria-haspopup="dialog" @click="panel.showModal()">
      <List :size="16" aria-hidden="true" />
      <span class="trigger-text"><b>Содержание</b><small>{{ currentTitle }}</small></span>
      <span class="mobile-percent">{{ progress }}%</span>
      <span class="mobile-progress" :style="{ width: progress + '%' }"></span>
    </button>
    <aside class="desktop-nav">
      <div class="nav-title">Содержание</div>
      <div class="progress-track" role="progressbar" aria-label="Прочитано" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
        <div :style="{ width: progress + '%' }"></div>
      </div>
      <nav ref="nav" aria-label="Содержание статьи">
        <a v-for="item in items" :key="item.id" :href="'#' + item.id"
          :class="{ child: item.level === 3, active: active === item.id }"
          :aria-current="active === item.id ? 'location' : undefined">{{ item.text }}</a>
      </nav>
      <small>Прочитано {{ progress }}%</small>
    </aside>
    <dialog ref="panel" class="article-toc" aria-labelledby="contents-label" @click.self="panel.close()">
      <div class="contents-inner">
        <div class="contents-header">
          <h2 id="contents-label">Содержание</h2>
          <button type="button" aria-label="Закрыть содержание" autofocus @click="panel.close()"><X :size="20" /></button>
        </div>
        <nav aria-label="Содержание статьи">
          <a v-for="item in items" :key="item.id" :href="'#' + item.id"
            :class="{ child: item.level === 3, active: active === item.id }"
            :aria-current="active === item.id ? 'location' : undefined" @click="follow($event, item.id)">{{ item.text }}</a>
        </nav>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import { List, X } from 'lucide-vue-next'
const props = defineProps({ items: { type: Array, required: true } })
const panel = ref(null)
const nav = ref(null)
const active = ref('')
const progress = ref(0)
const currentTitle = computed(() => props.items.find(item => item.id === active.value)?.text || '')
let frame = 0
let headings = []
function update() {
  frame = 0
  const body = document.querySelector('.article-reading-body')
  if (!body) return
  const bounds = body.getBoundingClientRect()
  progress.value = Math.max(0, Math.min(100, Math.round((window.innerHeight - bounds.top) / Math.max(1, bounds.height) * 100)))
  let current = headings[0]
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= 90) current = heading
    else break
  }
  const id = current?.id || ''
  if (active.value !== id) {
    active.value = id
    nextTick(() => {
      const link = nav.value?.querySelector('[aria-current="location"]')
      if (!link || !nav.value?.clientHeight) return
      const box = nav.value.getBoundingClientRect()
      const rect = link.getBoundingClientRect()
      if (rect.top < box.top) nav.value.scrollTop -= box.top - rect.top
      else if (rect.bottom > box.bottom) nav.value.scrollTop += rect.bottom - box.bottom
    })
  }
}
function schedule() { if (!frame) frame = requestAnimationFrame(update) }
function follow(event, id) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  panel.value.close()
  const heading = document.getElementById(id)
  if (heading) {
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
  }
}
onMounted(async () => {
  await nextTick()
  headings = props.items.map(item => document.getElementById(item.id)).filter(Boolean)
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
.reading-nav { position: sticky; top: 24px; }
.nav-title, .contents-header h2 { font-weight: 750; font-size: 17px; letter-spacing: -.025em; }
.progress-track { height: 3px; border-radius: 3px; background: #deded9; margin: 12px 0; overflow: hidden; }
.progress-track div { height: 100%; background: var(--accent); }
nav { overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
.desktop-nav nav { max-height: calc(100dvh - 125px); }
nav a { display: block; padding: 8px 10px; font-size: 14px; font-weight: 550; line-height: 1.4; color: #515966; border-left: 2px solid #deded9; }
nav a.child { padding-left: 21px; font-size: 13px; }
nav a.active { color: var(--accent); border-color: var(--accent); background: #fff0e6; font-weight: 700; }
nav a:hover { color: var(--accent); }
small { color: #585853; font-size: 12px; }
.mobile-trigger { display: none; align-items: center; gap: 8px; color: var(--accent); font-weight: 700; cursor: pointer; }
.trigger-text { display: grid; flex: 1; min-width: 0; text-align: left; }
.trigger-text small { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 500; }
.mobile-percent { flex: none; margin-left: auto; font-size: 12px; white-space: nowrap; font-variant-numeric: tabular-nums; }
.mobile-progress { position: absolute; bottom: 0; left: 0; height: 2px; background: var(--accent); }
.article-toc { padding: 0; border: 0; border-radius: 16px; margin: auto; width: min(540px, 100% - 28px); color: #141412; text-align: left; }
.article-toc::backdrop { background: rgb(16 23 37 / 42%); }
.contents-inner { padding: 16px 20px; background: white; }
.contents-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.contents-header button { display: grid; place-items: center; width: 38px; height: 38px; cursor: pointer; }
.article-toc nav { max-height: 64dvh; }
@media (max-width: 1150px) {
  .reading-nav { position: static; }
  .desktop-nav { display: none; }
  .mobile-trigger { position: relative; display: flex; width: 100%; min-height: 48px; padding: 5px 8px; font: 700 13px/1.3 Manrope, Arial, sans-serif; }
  .mobile-trigger > svg { flex: none; }
  .article-toc { max-height: calc(100dvh - 32px); }
  .contents-header button { width: 44px; height: 44px; flex: none; }
  .article-toc nav { max-height: calc(100dvh - 130px); }
  .article-toc nav a { min-height: 44px; padding-block: 11px; }
}
</style>
