<script setup>
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

const props = defineProps({
  ordered: Boolean,
  label: { type: String, required: true },
  count: { type: Number, required: true },
})
const index = defineModel({ type: Number, default: 0 })
const track = ref(null)
let observer

// The final card aligns to the right, so its scroll position is shorter than a full step.
function offset(i) {
  const el = track.value
  return Math.min(el.children[i].offsetLeft - el.children[0].offsetLeft, el.scrollWidth - el.clientWidth)
}

function sync() {
  const el = track.value
  if (!el.clientWidth) return
  let nearest = 0
  for (let i = 1; i < props.count; i++) {
    if (el.scrollLeft >= (offset(i - 1) + offset(i)) / 2) nearest = i
  }
  index.value = nearest
}

function go(i, instant = false) {
  if (i < 0 || i >= props.count || !track.value.clientWidth) return
  track.value.scrollTo({ left: offset(i), behavior: instant ? 'instant' : 'auto' })
}

defineExpose({ go })

onMounted(() => {
  observer = new ResizeObserver(() => go(index.value, true))
  observer.observe(track.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="rail">
    <component :is="ordered ? 'ol' : 'div'" ref="track" class="rail-track" tabindex="0" :role="ordered ? undefined : 'group'" :aria-label="label"
      @scroll.passive="sync" @keydown.left.self.prevent="go(index - 1)" @keydown.right.self.prevent="go(index + 1)">
      <slot />
    </component>
    <div v-if="count > 1" class="rail-nav" role="group" :aria-label="label">
      <span class="rail-meter" aria-hidden="true"><i v-for="n in count" :key="n" :class="{ current:n === index + 1 }" /></span>
      <span class="rail-count" aria-live="polite" aria-atomic="true">{{ index + 1 }} / {{ count }}</span>
      <button type="button" :aria-label="'Назад — ' + label" :disabled="index === 0" @click="go(index - 1)"><ArrowLeft :size="19" /></button>
      <button type="button" :aria-label="'Вперёд — ' + label" :disabled="index === count - 1" @click="go(index + 1)"><ArrowRight :size="19" /></button>
    </div>
  </div>
</template>

<style scoped>
.rail, .rail-track { display:contents }
.rail-nav { display:none }
@media (max-width:760px) {
  .rail { display:block; min-width:0 }
  .rail-track {
    display:flex; position:relative; gap:12px; overflow-x:auto; scroll-snap-type:x mandatory;
    overscroll-behavior-x:contain; scrollbar-width:none; margin-inline:calc(-1 * var(--rail-edge, 18px));
    padding-inline:var(--rail-edge, 18px); scroll-padding-inline:var(--rail-edge, 18px)
  }
  .rail-track::-webkit-scrollbar { display:none }
  .rail-track > :slotted(*) { flex:0 0 calc(100% - clamp(24px, 8vw, 48px)); min-width:0; scroll-snap-align:start; scroll-snap-stop:always }
  .rail-track:focus-visible { outline:2px solid #d44100; outline-offset:-2px }
  .rail-track > :slotted(:last-child) { scroll-snap-align:end }
  .rail-track > :slotted(:only-child) { flex-basis:100% }
  .rail-nav { display:flex; align-items:center; gap:8px; margin-top:12px; color:#141412 }
  .rail-meter { display:flex; gap:4px; flex:1 }
  .rail-meter i { flex:1; height:3px; border-radius:4px; background:#e2e2dc }
  .rail-meter .current { background:#d44100 }
  .rail-count { margin-inline:8px; font-size:14px; font-weight:750; font-variant-numeric:tabular-nums }
  .rail-nav button { display:grid; place-items:center; width:44px; height:44px; background:#f5f5f2; border-radius:50%; cursor:pointer; touch-action:manipulation }
  .rail-nav button:disabled { color:#aaa; cursor:default }
  .rail-nav button:enabled:active { background:#141412; color:white }
}
@media (max-width:760px) and (prefers-reduced-motion:no-preference) {
  .rail-track { scroll-behavior:smooth }
}
</style>
