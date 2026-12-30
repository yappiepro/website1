<script setup>
import { ref } from 'vue'
import { siteTypes, formatRubles } from '~/utils/siteCostEstimate'
const emit = defineEmits(['select'])
const selected = ref('landing')
const track = useArticleToolAnalytics()
const details = {
  landing: { fit: 'Одна услуга, акция или продукт с одним главным действием.', include: 'Последовательные блоки, преимущества, примеры и контакты.', limit: 'Для многих независимых услуг одной страницы может быть мало.' },
  multipage: { fit: 'Компания с несколькими услугами, кейсами и экспертными материалами.', include: 'Главная и отдельные страницы направлений, о компании и контакты.', limit: 'Для каждой страницы нужны содержание и продуманная навигация.' },
  shop: { fit: 'Продажа товаров с выбором и оформлением заказа на сайте.', include: 'Каталог, карточки товаров, корзина и оформление заказа.', limit: 'Оплата, доставка и обмен с учётной системой требуют отдельной настройки.' }
}
function select(id) {
  selected.value = id
  track('site_type_selected', { type: id })
}
</script>
<template>
  <div class="site-tool">
    <div class="tool-types">
      <button v-for="type in siteTypes" :key="type.id" type="button" class="tool-type" :class="{ active: selected === type.id }" :aria-pressed="selected === type.id" @click="select(type.id)">
        <span class="site-wire" :class="type.id" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <strong>{{ type.title }}</strong><span>от {{ formatRubles(type.base) }}</span>
      </button>
    </div>
    <div class="tool-explanation" aria-live="polite">
      <p><b>Когда подходит</b> {{ details[selected].fit }}</p>
      <p><b>Что внутри</b> {{ details[selected].include }}</p>
      <p><b>Что учесть</b> {{ details[selected].limit }}</p>
      <button type="button" class="tool-primary" @click="emit('select', selected)">Рассчитать этот вариант →</button>
    </div>
  </div>
</template>
