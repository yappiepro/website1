<script setup>
import ServiceArtwork from './ServiceArtwork.vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'

defineOptions({ name: 'ServiceJourney' })
const props = defineProps({ steps: { type: Array, required: true } })
const active = ref(0)
const current = computed(() => props.steps[active.value])
const move = delta => { active.value = (active.value + delta + props.steps.length) % props.steps.length }
</script>

<template>
  <div class="journey" role="group" aria-label="Как это работает">
    <div class="scene">
      <div class="scene-head"><span>Как это работает</span><span>0{{ active + 1 }} / 0{{ steps.length }}</span></div>
      <ServiceArtwork :key="current[0]" :kind="current[0]" />
      <div class="scene-controls">
        <button type="button" aria-label="Предыдущий шаг" @click="move(-1)"><ArrowLeft /></button>
        <button type="button" aria-label="Следующий шаг" @click="move(1)"><ArrowRight /></button>
      </div>
    </div>
    <div class="explanation">
      <div class="parts">
        <button v-for="(step, i) in steps" :key="step[1]" type="button" :aria-pressed="active === i" @click="active = i">{{ step[1] }}</button>
      </div>
      <p :key="active" aria-live="polite">{{ current[2] }}</p>
    </div>
  </div>
</template>

<style scoped>
.journey { background:var(--soft); border-radius:16px; overflow:hidden; min-width:0 }
.scene { position:relative; background:#ff6827; padding:19px 22px 10px; color:var(--ink) }
.scene-head,.scene-controls,.parts { display:flex; align-items:center; justify-content:space-between; gap:6px }
.scene-head { font-size:14px; font-weight:800; font-variant-numeric:tabular-nums }
.scene>svg { width:100%; height:clamp(212px,19vw,286px); display:block }
.scene-controls { position:absolute; bottom:14px; right:14px }
.scene-controls button { display:grid; place-items:center; background:white; width:44px; height:44px; border-radius:50% }
.scene-controls svg { width:19px }
button { cursor:pointer; transition:background-color .18s,color .18s }
.scene-controls button:hover { color:white; background:var(--ink) }
.explanation { padding:8px 22px 22px }
.parts button { flex:1; min-height:46px; border-bottom:2px solid #d6d6d2; font-weight:700; font-size:clamp(12px,1.08vw,15px); letter-spacing:-.03em }
.parts button[aria-pressed=true],.parts button:hover { border-color:var(--accent); color:var(--accent) }
.explanation p { margin:16px 0 0; font-size:16px; line-height:1.45; min-height:4.35em }
@media (max-width:980px) {
  .scene { padding:14px 14px 24px }
  .scene-controls { right:10px; bottom:10px }
  .explanation { padding:4px 12px 16px }
  .explanation p { font-size:15px; margin:12px 4px 0 }
}
@media (max-width:500px) {
  .scene>svg { height:178px }
  .scene { padding-bottom:30px }
  .parts button { font-size:clamp(11px,3.35vw,14px) }
}
@media (prefers-reduced-motion:no-preference) {
  .scene>svg { animation:draw-in .28s ease-out }
  @keyframes draw-in { from { opacity:0; transform:translateY(7px) } }
}
</style>
