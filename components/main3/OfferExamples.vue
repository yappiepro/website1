<script setup>
import MobileRail from '~/components/ui/MobileRail.vue'
import OfferArtwork from './OfferArtwork.vue'
import { Pause, Play, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const examples = [
  {
    industry: 'Строительство',
    generic: 'Строим дома под ключ',
    offer: 'Ещё до подписания договора вы узнаете,',
    benefit: 'сколько стоит въехать в готовый дом.',
    proof: 'Покажите на примере сметы, входят ли в стоимость отделка и подключение коммуникаций.'
  },
  {
    industry: 'Юридические услуги',
    generic: 'Профессиональная помощь юриста',
    offer: 'До подписания договора отметим рискованные пункты и',
    benefit: 'предложим правки для переговоров.',
    proof: 'Покажите фрагмент договора с пояснениями юриста и новой редакцией спорного пункта. Уберите данные клиента.'
  },
  {
    industry: 'Производство',
    generic: 'Изготовим детали любой сложности',
    offer: 'По одному чертежу рассчитаем две партии. Вы сможете',
    benefit: 'сравнить цену детали и сроки поставки.',
    proof: 'Покажите рядом расчёты для пробной и серийной партии с одинаковыми материалами и допусками.'
  },
  {
    industry: 'Консалтинг',
    generic: 'Помогу увеличить продажи',
    offer: 'Разберу десять последних заявок и покажу,',
    benefit: 'на какой фразе вы теряете клиента.',
    proof: 'Покажите фрагмент переписки, объясните, где оборвался разговор, и предложите другой вариант ответа.'
  }
]
const selected = ref(0)
const switcher = ref(null)
const autoplay = ref(false)
const inView = ref(false)
const pageActive = ref(true)
const playing = computed(() => autoplay.value && inView.value && pageActive.value)
let observer
let motionPreference
function updateMotion() {
  autoplay.value = !motionPreference.matches
}
function updateVisibility() {
  pageActive.value = !document.hidden
}
function selectIndustry(index) {
  autoplay.value = false
  selected.value = index
}
function advanceIndustry() {
  if (playing.value) selected.value = (selected.value + 1) % examples.length
}
onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', updateMotion)
  updateMotion()
  document.addEventListener('visibilitychange', updateVisibility)
  updateVisibility()
  observer = new IntersectionObserver(([entry]) => {
    inView.value = entry.intersectionRatio >= .45
  }, { threshold: .45, rootMargin: '-72px 0px 0px' })
  observer.observe(switcher.value)
})
onUnmounted(() => {
  observer?.disconnect()
  motionPreference?.removeEventListener('change', updateMotion)
  document.removeEventListener('visibilitychange', updateVisibility)
})
</script>

<template>
  <div class="offer-switcher" ref="switcher" :class="{ playing }">
    <div class="industry-controls">
    <div class="industries" role="group" aria-label="Примеры УТП по отраслям">
      <button v-for="(example,i) in examples" :key="example.industry" :aria-pressed="selected === i" @focus="autoplay = false" @click="selectIndustry(i)">
        {{ example.industry }}
        <i v-if="selected === i" class="offer-progress" aria-hidden="true" @animationend="advanceIndustry" />
      </button>
    </div>
    <div class="slider-controls">
      <button class="step" type="button" aria-label="Предыдущий пример УТП" @click="selectIndustry((selected + examples.length - 1) % examples.length)"><ChevronLeft :size="19" /></button>
      <span class="slide-count" aria-label="Текущий пример">{{ selected + 1 }} / {{ examples.length }}</span>
      <button class="step" type="button" aria-label="Следующий пример УТП" @click="selectIndustry((selected + 1) % examples.length)"><ChevronRight :size="19" /></button>
    <button class="playback" type="button" @click="autoplay = !autoplay"
      :aria-pressed="autoplay"
      :aria-label="autoplay ? 'Остановить автоматическое переключение УТП' : 'Включить автоматическое переключение УТП'">
      <component :is="autoplay ? Pause : Play" :size="16" fill="currentColor" aria-hidden="true" />
      {{ autoplay ? 'Остановить' : 'Автопоказ' }}
    </button>
    </div>
    </div>
    <div class="comparison" :aria-live="playing ? 'off' : 'polite'" aria-atomic="true">
      <OfferArtwork :industry="selected" />
      <div class="rewrites">
        <MobileRail v-model="selected" label="Примеры УТП" :count="examples.length">
          <div v-for="(item,i) in examples" :key="item.industry" class="rewrite" :class="{ selected:selected === i }">
            <div class="example-art"><OfferArtwork :industry="i" /><b>{{ item.industry }}</b></div>
            <p class="generic"><span class="sr-only">Общая фраза. </span><s>{{ item.generic }}</s></p>
            <p class="offer"><span class="sr-only">Пример УТП. </span>{{ item.offer }} <strong>{{ item.benefit }}</strong></p>
            <p class="proof">{{ item.proof }}</p>
          </div>
        </MobileRail>
      </div>
    </div>
  </div>
</template>

<style scoped>
.industry-controls { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 16px; border-bottom:1px solid var(--line); margin-bottom:30px }
.industries { display:flex; gap:clamp(20px,3vw,48px) }
.playback { display:none }
.slider-controls { display:flex; align-items:center; gap:4px; flex:none; margin-left:auto; padding-bottom:6px }
.slider-controls button { display:inline-flex; align-items:center; justify-content:center; min-width:44px; height:44px; padding:0; border:0; border-radius:50%; color:var(--ink); background:var(--paper) }
.slider-controls button::after { display:none }
.slider-controls button:hover { color:var(--accent) }
.slider-controls .playback { display:none; border-radius:30px; padding:0 12px; font-size:13px; margin-left:6px; gap:6px; }
.slide-count { font-size:13px; font-weight:700; font-variant-numeric:tabular-nums; min-width:40px; text-align:center }
.rewrites { display:grid; min-width:0 }
.rewrite { grid-area:1 / 1 }
.rewrite:not(.selected) { visibility:hidden; pointer-events:none }
button { position:relative; cursor:pointer; padding:14px 0; font-size:clamp(16px,1.5vw,20px); font-weight:700; letter-spacing:-.03em; color:var(--muted) }
button::after { content:''; position:absolute; inset:auto 0 -1px; height:3px; background:var(--accent); transform:scaleX(0); transform-origin:left }
button:hover { color:var(--ink) }
button[aria-pressed=true] { color:var(--accent) }
button[aria-pressed=true]::after { transform:none }
.comparison { display:grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items:center; gap:6% }
.generic { color:var(--muted); font-size:clamp(18px,1.6vw,23px); letter-spacing:-.025em }
s { text-decoration-color:var(--accent); text-decoration-thickness:2px }
.offer { margin:18px 0 24px; font-size:clamp(28px,2.7vw,39px); line-height:1.13; font-weight:750; letter-spacing:-.04em; text-wrap:pretty }
strong { font-weight:inherit; color:var(--accent) }
.proof { border-top:1px solid var(--line); padding-top:18px; max-width:56ch; text-wrap:pretty }
@media(prefers-reduced-motion:no-preference) {
  button::after { transition:transform .2s ease-out }
  @media(min-width:761px) { .rewrite.selected { animation:replace .22s ease-out } }
  @keyframes replace { from { opacity:.4; transform:translateY(4px) } }
}
@media(min-width:801px) {
  .industry-controls { gap:12px }
  .industries { gap:clamp(16px,2.4vw,36px) }
  .slider-controls .playback { display:inline-flex }
  .playback::after { display:none }
  .playback:hover { color:var(--accent) }
  .offer-progress { position:absolute; bottom:-1px; left:0; right:0; height:3px; z-index:1; background:var(--accent); transform-origin:left; animation:offer-time 5s linear both paused }
  .industries button:has(.offer-progress)::after { background:var(--line) }
  .playing .offer-progress { animation-play-state:running }
}
@keyframes offer-time { from { transform:scaleX(0) } to { transform:scaleX(1) } }
.example-art { display:none }
@media(max-width:760px) {
  .industry-controls,.comparison > .artwork { display:none }
  .comparison,.rewrites { display:block }
  .rewrite,.rewrite:not(.selected) { visibility:visible; pointer-events:auto; background:var(--paper); border-radius:16px; overflow:hidden }
  .example-art { display:block; position:relative }
  .example-art .artwork { height:clamp(164px,45vw,220px); border-radius:0 }
  .example-art :deep(svg) { height:82%; bottom:0 }
  .example-art b { position:absolute; top:14px; left:18px; padding:5px 10px; background:white; border-radius:24px; font-size:13px }
  .generic { padding:18px 18px 0; font-size:16px }
  .offer { font-size:clamp(21px,5.6vw,27px); line-height:1.18; margin:10px 18px 16px }
  .proof { padding-top:14px; margin:0 18px 20px; font-size:15px }
}
</style>
