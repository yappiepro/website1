<script setup>
import { computed, ref } from 'vue'
import { recommendSite } from '~/utils/siteRecommendation'
import { siteTypes, formatRubles } from '~/utils/siteCostEstimate'
const emit = defineEmits(['select'])
const track = useArticleToolAnalytics()
const questions = [
  { title: 'Что должен делать сайт?', options: [['leads', 'Собирать заявки'], ['company', 'Представлять компанию'], ['shop', 'Продавать товары'], ['unknown', 'Пока не знаю']] },
  { title: 'Сколько направлений нужно представить?', options: [['one', 'Одно'], ['few', '2–5'], ['many', '6 и больше']] },
  { title: 'Как клиент будет оформлять заказ?', options: [['form', 'Через заявку'], ['message', 'В мессенджере'], ['checkout', 'В корзине на сайте']] },
  { title: 'Что важно показать посетителю?', options: [['offer', 'Предложение и контакты'], ['company', 'Услуги, кейсы и компанию'], ['catalog', 'Каталог товаров с ценами']] }
]
const step = ref(0)
const answers = ref([])
const done = ref(false)
const result = computed(() => recommendSite(answers.value))
const type = computed(() => siteTypes.find(item => item.id === result.value.type))
function choose(value) {
  if (!answers.value.length) track('site_quiz_started')
  answers.value[step.value] = value
  if (step.value === questions.length - 1) {
    done.value = true
    track('site_quiz_completed', { type: result.value.type })
  } else step.value++
}
function back() { if (done.value) done.value = false; else if (step.value > 0) step.value-- }
function reset() { step.value = 0; answers.value = []; done.value = false }
</script>
<template>
  <div class="site-tool">
    <template v-if="!done">
      <div class="tool-progress" :aria-label="`Вопрос ${step + 1} из ${questions.length}`">
        <i v-for="(_, i) in questions" :key="i" :class="{ active: i <= step }"></i>
      </div>
      <p class="tool-muted">Вопрос {{ step + 1 }} из {{ questions.length }}</p>
      <p class="tool-question">{{ questions[step].title }}</p>
      <div class="tool-options">
        <button v-for="[value, label] in questions[step].options" :key="value" type="button" :class="{ active: answers[step] === value }" @click="choose(value)">{{ label }}</button>
      </div>
      <button v-if="step" class="tool-link" type="button" @click="back">← Назад</button>
    </template>
    <template v-else>
      <p class="tool-muted">Рекомендация</p>
      <p class="tool-question">{{ type.title }} · от {{ formatRubles(type.base) }}</p>
      <p>{{ result.reason }}</p>
      <div class="tool-actions">
        <button class="tool-primary" type="button" @click="emit('select', type.id)">Рассчитать стоимость →</button>
        <button class="tool-link" type="button" @click="back">Изменить ответ</button>
        <button class="tool-link" type="button" @click="reset">Пройти заново</button>
      </div>
    </template>
  </div>
</template>
