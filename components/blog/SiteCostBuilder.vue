<script setup>
import { computed, ref, reactive, watch, onBeforeUnmount } from 'vue'
import { calculatorConfig as cfg } from '~/data/calculator'
import { siteTypes, calculateSiteEstimate, formatRubles } from '~/utils/siteCostEstimate'
import { copyArticleText } from '~/utils/copyArticleText'

const props = defineProps({ selectedType: { type: String, default: 'landing' }, selectionVersion: { type: Number, default: 0 } })
const track = useArticleToolAnalytics()
const site = reactive({
  type: props.selectedType, screens: cfg.site.landing.baseScreens, pages: cfg.site.multipage.basePages,
  products: cfg.site.shop.baseProducts, extras: Object.fromEntries(cfg.site.shopExtras.map(item => [item.id, false])),
  custom: []
})
const customOptions = ['Подключение CRM', 'Подготовка текстов и изображений', 'Нестандартные интеграции']
watch(() => props.selectionVersion, () => { site.type = props.selectedType })
const estimate = computed(() => calculateSiteEstimate(site))
const type = computed(() => siteTypes.find(item => item.id === site.type))
const saved = ref(null)
const status = ref('')
let started = false
let completed = false
let timer
function begin() {
  if (!started) { started = true; track('site_calculator_started') }
}
function select(id) { begin(); site.type = id; track('site_type_selected', { type: id }) }
function snapshot() {
  return {
    title: type.value.title,
    detail: site.type === 'landing' ? `${site.screens} экранов` : site.type === 'multipage' ? `${site.pages} страниц` : `${site.products} товаров`,
    rows: estimate.value.rows.map(row => ({ ...row })), total: estimate.value.total, custom: [...site.custom]
  }
}
const message = computed(() => {
  const current = snapshot()
  return ['Здравствуйте! Хочу обсудить разработку сайта.', current.title + ', ' + current.detail,
    ...current.rows.map(row => `• ${row.name}: ${formatRubles(row.price)}`),
    `Предварительно: ${formatRubles(current.total)}`,
    ...(current.custom.length ? [`По согласованию: ${current.custom.join(', ')}`] : []),
    'Точную смету уточним после обсуждения задачи.'].join('\n')
})
function finish() {
  begin()
  if (!completed) { completed = true; track('site_calculator_completed', { type: site.type }) }
}
function save() { finish(); saved.value = snapshot() }
async function copy() {
  finish()
  try {
    if (!await copyArticleText(message.value)) throw new Error('copy')
    status.value = 'Расчёт скопирован'
    track('site_estimate_copied')
  } catch { status.value = 'Не удалось скопировать расчёт. Попробуйте ещё раз или выделите строки сметы вручную.' }
  clearTimeout(timer)
  timer = setTimeout(() => { status.value = '' }, 4000)
}
function contact(channel) { finish(); track('site_contact_clicked', { channel, type: site.type }) }
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div class="site-tool" @input="begin" @change="begin">
    <div class="tool-options">
      <button v-for="item in siteTypes" :key="item.id" type="button" :class="{ active: site.type === item.id }" :aria-pressed="site.type === item.id" @click="select(item.id)">{{ item.title }}</button>
    </div>
    <div class="builder-grid">
      <div class="builder-settings">
        <label v-if="site.type === 'landing'">Количество экранов <b>{{ site.screens }}</b>
          <input v-model.number="site.screens" type="range" :min="cfg.site.landing.range.min" :max="cfg.site.landing.range.max" step="1">
        </label>
        <label v-if="site.type === 'multipage'">Количество страниц <b>{{ site.pages }}</b>
          <input v-model.number="site.pages" type="range" :min="cfg.site.multipage.range.min" :max="cfg.site.multipage.range.max" step="1">
        </label>
        <template v-if="site.type === 'shop'">
          <label>Количество товаров <b>{{ site.products }}</b>
            <input v-model.number="site.products" type="range" :min="cfg.site.shop.range.min" :max="cfg.site.shop.range.max" :step="cfg.site.shop.range.step">
          </label>
          <label v-for="extra in cfg.site.shopExtras" :key="extra.id" class="tool-check">
            <input v-model="site.extras[extra.id]" type="checkbox"> {{ extra.name }} · {{ formatRubles(extra.price) }}
          </label>
        </template>
        <p class="tool-muted">Дополнительные задачи для обсуждения</p>
        <label v-for="option in customOptions" :key="option" class="tool-check">
          <input v-model="site.custom" type="checkbox" :value="option"> {{ option }} · по согласованию
        </label>
      </div>
      <div class="builder-total" aria-live="polite">
        <span class="tool-muted">Предварительная стоимость</span>
        <strong class="tool-price">{{ formatRubles(estimate.total) }}</strong>
        <div v-for="row in estimate.rows" :key="row.name" class="tool-price-row"><span>{{ row.name }}</span><b>{{ formatRubles(row.price) }}</b></div>
      </div>
    </div>
    <p class="tool-muted">Расчёт ориентировочный. Базовый пакет включает до {{ site.type === 'landing' ? cfg.site.landing.baseScreens + ' экранов' : site.type === 'multipage' ? cfg.site.multipage.basePages + ' страниц' : cfg.site.shop.baseProducts + ' товаров' }}. Итог зависит от технического задания.</p>
    <div class="tool-actions">
      <button type="button" class="tool-secondary" @click="save">Сохранить для сравнения</button>
      <button type="button" class="tool-link" @click="copy">Скопировать расчёт</button>
    </div>
    <div v-if="saved" class="tool-comparison">
      <p class="tool-question">Сравнение вариантов</p>
      <p class="tool-muted">Измените тип или параметры сайта выше, чтобы сравнить с сохранённым расчётом.</p>
      <div class="builder-grid">
        <div><span class="tool-muted">Сохранённый</span><strong>{{ saved.title }}</strong><span>{{ saved.detail }}</span><b>{{ formatRubles(saved.total) }}</b></div>
        <div><span class="tool-muted">Текущий</span><strong>{{ type.title }}</strong><span>{{ snapshot().detail }}</span><b>{{ formatRubles(estimate.total) }}</b></div>
      </div>
      <p>Разница: {{ formatRubles(Math.abs(estimate.total - saved.total)) }}</p>
      <button type="button" class="tool-link" @click="saved = null">Убрать сравнение</button>
    </div>
    <div class="tool-actions">
      <a class="tool-primary" :href="'https://t.me/artemselifanov?text=' + encodeURIComponent(message)" target="_blank" rel="noopener noreferrer" @click="contact('telegram')">Обсудить в Telegram ↗</a>
      <a class="tool-secondary" href="https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk" target="_blank" rel="noopener noreferrer" @click="contact('max')">Написать в MAX ↗</a>
    </div>
    <p class="tool-muted">Для MAX сначала скопируйте расчёт и вставьте его в диалог.</p>
    <p v-if="status" role="status">{{ status }}</p>
  </div>
</template>
