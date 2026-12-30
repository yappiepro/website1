<script setup>
import { RotateCcw } from 'lucide-vue-next'

defineOptions({ name: 'ServiceEstimate' })
const props = defineProps({ mode: { type:String, required:true } })
const time = props.mode === 'time'
const fields = time
  ? [['Операций в день', 1, 200, 30], ['Минут на одну операцию', 1, 60, 5], ['Рабочих дней в месяц', 1, 31, 20]]
  : [['Расходы на рекламу, ₽', 1000, 500000, 60000], ['Обращений', 1, 500, 60], ['Продаж', 1, 60, 6]]
const defaults = fields.map(field => field[3])
const values = ref([...defaults])
function update(i, event) {
  values.value[i] = Number(event.target.value)
  if (!time && i === 1) values.value[2] = Math.min(values.value[2], values.value[1])
}
const format = value => value.toLocaleString('ru-RU', { maximumFractionDigits:1 })
const outputs = computed(() => {
  const [a,b,c] = values.value
  return time
    ? [[format(a*b*c/60) + ' ч', 'ручной работы за месяц'], [format(a*c), 'операций за месяц']]
    : [[format(a/b) + ' ₽', 'за обращение'], [format(a/c) + ' ₽', 'расходы на рекламу за продажу']]
})
</script>
<template>
  <div class="estimate">
    <div>
      <h2>{{ time ? 'Сколько времени уходит на рутину?' : 'Во сколько обходится клиент?' }}</h2>
      <p>{{ time ? 'Выберите повторяющуюся задачу, например перенос заказа в CRM. Подставьте данные вашей команды.' : 'Укажите расходы, обращения и продажи одной рекламной кампании за один и тот же период.' }}</p>
      <div class="results" aria-live="polite">
        <div v-for="[value, label] in outputs" :key="label"><strong>{{ value }}</strong>{{ label }}</div>
      </div>
      <small>{{ time ? 'Расчёт показывает текущую нагрузку. Часть операций может требовать участия сотрудника.' : 'В расчёте только рекламный бюджет. Работа специалиста и другие расходы в него не входят.' }}</small>
    </div>
    <div class="controls">
      <label v-for="([label,min,max],i) in fields" :key="label">
        {{ label }} <b>{{ format(values[i]) }}</b>
        <input type="range" :min="min" :max="!time && i === 2 ? values[1] : max" :step="!time && i === 0 ? 1000 : 1" :value="values[i]" @input="update(i,$event)">
      </label>
      <button type="button" @click="values = [...defaults]"><RotateCcw :size="16" />Вернуть пример</button>
    </div>
  </div>
</template>
<style scoped>
.estimate { display:grid; grid-template-columns:1fr 1fr; gap:6%; align-items:center }
.estimate>div { min-width:0 }
.estimate h2 { margin-bottom:18px }
.results { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:24px 0 16px; font-size:15px; line-height:1.35 }
.results strong { display:block; font-size:clamp(26px,3vw,40px); letter-spacing:-.05em; color:var(--accent); margin-bottom:4px; white-space:nowrap }
small { display:block; color:var(--muted); font-size:14px }
.controls { background:var(--soft); border-radius:16px; padding:clamp(18px,3vw,36px) }
label { display:grid; grid-template-columns:1fr auto; align-items:center; gap:4px 12px; font-weight:700; margin-bottom:12px }
label b { font-size:22px; white-space:nowrap; letter-spacing:-.04em }
input { grid-column:1/-1; width:100%; min-width:0; height:44px; cursor:pointer; accent-color:var(--accent) }
button { display:flex; align-items:center; gap:8px; min-height:44px; color:var(--muted); font-size:15px }
button:hover { color:var(--accent) }
@media(max-width:800px) {
  .estimate { grid-template-columns:1fr; gap:22px }
  .results { gap:8px; font-size:14px }
  .results strong { font-size:clamp(23px,6.6vw,32px) }
  label { font-size:15px }
  label b { font-size:19px }
}
</style>
