<script setup>
import { ArrowUpRight, RotateCcw } from 'lucide-vue-next'
import { calculatorConfig } from '~/data/calculator'

const props = defineProps({ goal: { type: String, default: 'main3_break_even_calculated' } })
const fee = calculatorConfig.complexMonthly
const maxUrl = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const defaults = { check: '100 000', margin: 40, budget: '50 000', conversion: 20 }
const inputs = reactive({ ...defaults })
const metrika = Number(useRuntimeConfig().public.yandexMetrikaId)
let recorded = false
function recordCalculation() {
  if (recorded || !estimate.value || !metrika) return
  recorded = true
  window.ym?.(metrika, 'reachGoal', props.goal)
}
const fields = [
  { id: 'check', label: 'Средний чек', unit: '₽', min: 1, max: 100000000 },
  { id: 'margin', label: 'Маржинальность', unit: '%', min: 0.01, max: 100 },
  { id: 'budget', label: 'Реклама в месяц', unit: '₽', min: 0, max: 100000000 },
  { id: 'conversion', label: 'Из заявки в продажу', unit: '%', min: 0.01, max: 100 }
]
const rub = value => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(value) + ' ₽'
function parseValue(value) {
  const clean = String(value).replace(/\s/g, '').replace(',', '.')
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Number(clean) : NaN
}
function valid(field) {
  const value = parseValue(inputs[field.id])
  return value >= field.min && value <= field.max
}
const estimate = computed(() => {
  if (!fields.every(valid)) return null
  const cost = fee + parseValue(inputs.budget)
  // Use whole kopecks and basis points to avoid rounding up exact break-even amounts.
  const checkKopecks = Math.round(parseValue(inputs.check) * 100)
  const marginPoints = Math.round(parseValue(inputs.margin) * 100)
  const income = checkKopecks * marginPoints / 1000000
  if (income < 0.01) return null
  const sales = Math.ceil(Math.round(cost * 100) * 10000 / (checkKopecks * marginPoints))
  const leads = Math.ceil(sales * 10000 / Math.round(parseValue(inputs.conversion) * 100))
  return { cost, income, sales, leads }
})
const format = value => value.toLocaleString('ru-RU', { maximumFractionDigits: 2 })
const contact = computed(() => {
  if (!estimate.value) return ''
  const { sales, leads } = estimate.value
  const text = [
    'Артём, хочу обсудить расчёт на месяц.',
    'Средний чек — ' + rub(parseValue(inputs.check)) + ', маржинальность — ' + inputs.margin + '%.',
    'Сопровождение — ' + rub(fee) + ', реклама — ' + rub(parseValue(inputs.budget)) + '.',
    'Конверсия — ' + inputs.conversion + '%. Нужно продаж — ' + format(sales) + ', заявок — ' + format(leads) + '.',
    'Мой бизнес — '
  ].join('\n')
  return 'https://t.me/artemselifanov?text=' + encodeURIComponent(text)
})
</script>
<template>
  <div class="economics">
    <div>
      <h2>Сколько продаж окупят маркетинг?</h2>
      <p>Подставьте свои цифры за месяц. Маржинальность — доля выручки, которая остаётся после переменных расходов до затрат на маркетинг.</p>
      <div class="fields">
        <label v-for="field in fields" :key="field.id">
          {{ field.label }}
          <span>
            <input v-model="inputs[field.id]" inputmode="decimal" :aria-invalid="!valid(field)" :aria-label="field.label + ', ' + field.unit" @focus="$event.target.select()" @change="recordCalculation">
            {{ field.unit }}
          </span>
          <small v-if="!valid(field)">От {{ format(field.min) }} до {{ format(field.max) }} {{ field.unit }}, до двух знаков после запятой.</small>
        </label>
      </div>
      <button class="reset" @click="Object.assign(inputs, defaults)"><RotateCcw :size="15" /> Вернуть пример</button>
    </div>
    <aside>
      <div aria-live="polite">
        <template v-if="estimate">
          <div class="totals" :class="{ large: estimate.leads >= 10000 }">
            <div><b>{{ format(estimate.sales) }}</b>Продаж в месяц</div>
            <div><b>{{ format(estimate.leads) }}</b>Заявок при этой конверсии</div>
          </div>
          <dl>
            <div><dt>Сопровождение</dt><dd>{{ rub(fee) }}</dd></div>
            <div><dt>Расходы с рекламой</dt><dd>{{ rub(estimate.cost) }}</dd></div>
            <div><dt>Доход с продажи после переменных затрат</dt><dd>{{ rub(estimate.income) }}</dd></div>
          </dl>
        </template>
        <p v-else>{{ fields.every(valid) ? 'Доход с продажи меньше копейки. Проверьте чек и маржинальность.' : 'Проверьте выделенные поля, чтобы увидеть расчёт.' }}</p>
      </div>
      <div v-if="estimate" class="contact-actions">
        <a :href="contact" class="primary">Обсудить в Telegram <ArrowUpRight /></a>
        <a :href="maxUrl" class="primary secondary">Обсудить в MAX <ArrowUpRight /></a>
      </div>
      <details>
        <summary>Как считаем</summary>
        <p>Делим расходы на сопровождение и рекламу на маржинальный доход с одной продажи. Округляем вверх. Делим это число на долю заявок, которые становятся продажами, и снова округляем вверх. Это ориентир для покрытия двух статей расходов.</p>
      </details>
    </aside>
  </div>
</template>
<style scoped>
h2 { font-size:clamp(32px,3.8vw,52px); line-height:1.04; letter-spacing:-.055em; font-weight:800; margin-bottom:22px }
.primary { display:inline-flex; gap:10px; align-items:center; color:var(--ink); background:white; font-size:15px; font-weight:700; padding:14px 21px; border-radius:40px }
.primary:hover { background:var(--accent); color:white }
.primary svg { width:18px; height:18px }
button,summary { cursor:pointer }
summary { font-weight:700 }
details p { margin-top:12px; font-size:14px }

.economics { display:grid; grid-template-columns:1fr 1fr; gap:6%; align-items:center }
.economics > * { min-width:0 }
.fields,.totals { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px; margin:24px 0 }
label { font-size:14px; font-weight:700 }
label span { display:flex; align-items:center; gap:5px; border:1px solid #ccc; padding:12px; border-radius:10px; margin-top:7px; color:var(--muted) }
input { width:100%; min-width:0; color:var(--ink); font-size:20px; font-variant-numeric:tabular-nums }
label span:focus-within { border-color:var(--ink) }
label span:has([aria-invalid=true]) { border-color:#bc2900 }
label small { color:#ad2c00 }
.reset { display:flex; gap:8px; align-items:center; color:var(--muted); font-size:14px }
.reset:hover { color:var(--ink) }
aside { padding:clamp(22px,3vw,40px); border-radius:16px; background:var(--ink); color:white }
.totals { margin-top:0; font-size:14px }
.totals b { display:block; font-size:clamp(42px,5vw,68px); font-weight:800; letter-spacing:-.06em; line-height:1.05; color:#ff8047; margin-bottom:8px; overflow-wrap:anywhere }
.totals.large { grid-template-columns:1fr }
.totals.large b { font-size:clamp(22px,3vw,34px) }
dl div { display:flex; flex-wrap:wrap; gap:6px; justify-content:space-between; border-top:1px solid #494946; padding:12px 0; font-size:15px }
dt { max-width:64% }
dd { font-weight:750 }
.primary { margin:16px 0 }
.contact-actions { display:flex; flex-wrap:wrap; gap:10px; margin:16px 0 }
.contact-actions .primary { margin:0 }
.secondary { background:transparent; color:white; border:1px solid #777773 }
summary { font-size:15px; padding-bottom:0 }
@media(max-width:850px) { .economics { grid-template-columns:1fr; gap:24px } }
@media(max-width:800px) {
  h2 { font-size:var(--mobile-title, 28px); line-height:1.12; letter-spacing:-.04em }
  .reset,summary { min-height:44px }
  summary { display:flex; align-items:center; justify-content:space-between }
  summary::after { content:'+'; font-size:23px }
  details[open] summary::after { content:'−' }
  summary::-webkit-details-marker { display:none }
  .primary { min-height:46px; justify-content:center }
  aside { padding:24px 20px }
}
@media(max-width:480px) { .fields { gap:14px 10px } label { display:flex; flex-direction:column; justify-content:end; font-size:13px } input { font-size:17px } }
@media(max-width:520px) { .contact-actions { flex-direction:column; align-items:stretch } }
</style>
