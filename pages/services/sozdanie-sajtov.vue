<script setup>
import MobileRail from '~/components/ui/MobileRail.vue'
import ServiceEditorialPage from '~/components/ServiceEditorialPage.vue'
import SiteMockup from '~/components/SiteMockup.vue'
import { jsonLd, siteUrl } from '~/utils/seo'

const pageSlug = '/services/sozdanie-sajtov/'
const formats = [
  {
    number: '01', type: 'landing', title: 'Лендинг', price: 'от 50 000 ₽',
    description: 'Полноценный одностраничный сайт для презентации компании, отдельного продукта или услуги. Последовательная структура раскрывает предложение, преимущества, отвечает на вопросы клиента и приводит к обращению.',
  },
  {
    number: '02', type: 'multi', title: 'Многостраничный сайт', price: '80 000 ₽',
    description: 'Базовая стоимость разработки. Каждая дополнительная страница — 10 000 ₽. Для компаний, которым важно подробно представить направления деятельности, услуги, проекты и материалы.',
  },
  {
    number: '03', type: 'shop', title: 'Интернет-магазин', price: '150 000 ₽',
    description: 'Разработка магазина с каталогом до 200 товаров. Для бизнеса, которому нужны каталог продукции, карточки товаров и возможность онлайн-продаж. Сложные доработки обсуждаются отдельно.',
  },
]
const factors = [
  { number: '01', title: 'Объём контента', text: 'Количество страниц, сложность структуры, текстовые и визуальные материалы.' },
  { number: '02', title: 'Дизайн и UX', text: 'Сложность интерфейсов, количество уникальных экранов и пользовательских сценариев.' },
  { number: '03', title: 'Функционал', text: 'Индивидуальная программная логика, личные кабинеты, интерактивные элементы.' },
  { number: '04', title: 'Интеграции', text: 'Связь с CRM-системами, внешними сервисами, эквайрингом и другими платформами.' },
]
const principles = [
  { title: 'Позиционирование', text: 'Пользователь понимает, чем занимается компания и почему стоит выбрать её.' },
  { title: 'Структура', text: 'Информация организована так, чтобы клиент мог найти нужное предложение и разобраться в услугах.' },
  { title: 'Контент', text: 'Тексты и визуальные материалы раскрывают преимущества, отвечают на вопросы и формируют доверие.' },
  { title: 'Конверсия', text: 'Формы, кнопки, сценарии обработки помогают посетителю стать потенциальным клиентом.' },
  { title: 'Поисковая видимость', text: 'SEO-основа и техническая подготовка создают базу для дальнейшего продвижения сайта.' },
]
const process = [
  { title: 'Обсуждение задачи', text: 'Определяем цель сайта, аудиторию и необходимый функционал.' },
  { title: 'Структура', text: 'Формируем карту страниц, последовательность блоков и пользовательские сценарии.' },
  { title: 'Дизайн', text: 'Разрабатываем визуальную концепцию и интерфейсы.' },
  { title: 'Разработка', text: 'Собираем страницы, настраиваем функциональность и адаптацию.' },
  { title: 'Проверка и запуск', text: 'Тестируем отображение и работоспособность основных элементов перед публикацией.' },
]
const faq = [
  { q: 'Сколько стоит создание сайта?', a: 'Лендинг — от 50 000 ₽, многостраничный сайт — от 80 000 ₽, интернет-магазин — от 150 000 ₽. Финальная смета зависит от объёма контента, дизайна, функционала и интеграций.' },
  { q: 'Чем лендинг отличается от многостраничного сайта?', a: 'Лендинг последовательно раскрывает одно предложение на одной странице. Многостраничный сайт подходит, когда нужно отдельно представить несколько услуг, направлений, проектов или разделов.' },
  { q: 'Сколько стоит дополнительная страница?', a: 'Дополнительная страница для многостраничного сайта стоит 10 000 ₽. Состав и объём контента согласуем до начала разработки.' },
  { q: 'Что входит в стоимость интернет-магазина?', a: 'Базовая разработка включает каталог до 200 товаров. Оплата сервисов, нестандартные интеграции и дополнительные функции рассчитываются отдельно.' },
  { q: 'Можно ли добавить интеграции и нестандартный функционал?', a: 'Да. Возможность и стоимость интеграций с CRM, платёжными сервисами и другими платформами оцениваем после обсуждения требований.' },
  { q: 'Можно ли продвигать сайт после разработки?', a: 'Да. Сайт закладывает техническую основу для SEO, рекламы и контент-маркетинга. Продвижение можно подключить отдельно.' },
]

useSeoMeta({
  title: 'Создание сайтов для бизнеса — от 50 000 ₽ | Артём Селифанов',
  description: 'Нужен сайт, который понятно представляет компанию и помогает получать обращения? Разработаю лендинг или многостраничный сайт от 80 000 ₽, интернет-магазин — от 150 000 ₽.',
  robots: 'index, follow',
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}${pageSlug}` }],
  script: [{ key: 'service-schema', type: 'application/ld+json', innerHTML: jsonLd({
    '@context': 'https://schema.org', '@type': 'Service', name: 'Создание сайтов для бизнеса',
    description: 'Разработка лендингов, многостраничных сайтов и интернет-магазинов для бизнеса.',
    url: `${siteUrl}${pageSlug}`, provider: { '@type': 'Person', name: 'Артём Селифанов' },
    areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU',
  }) }],
})
const selected = ref(0)
const previews = ref(null)
function chooseFormat(i) {
  selected.value = i
  previews.value.go(i, true)
}
const format = computed(() => formats[selected.value])
const page = {
  finalTitle: 'Обсудим ваш сайт',
  finalText: 'Расскажите о продукте и пришлите ссылку на текущий сайт, если он есть. Определим формат, объём работ и стоимость запуска.',
  sections: [
    { type:'slot', id:'formats' },
    { type:'columns', id:'pricing', title:'Что влияет на смету', items:factors, lead:'Базовые цены относятся к стандартному объёму разработки. Сложные функции и интеграции оцениваю отдельно.' },
    { type:'cards', id:'system', title:'Как сайт приводит клиентов', items:principles },
    { type:'steps', title:'От задачи до запуска сайта', items:process, note:'Сроки и объём работ фиксируем в договоре после изучения задачи.' },
    { type:'faq', title:'Вопросы о разработке', items:faq.map(({ q, a }) => ({ title:q, text:a })) }
  ]
}
</script>

<template>
  <ServiceEditorialPage :page="page">
    <template #formats>
      <h2>Какой сайт вам подойдёт?</h2>
      <div class="formats">
        <div class="format-options" role="group" aria-label="Формат сайта">
          <button v-for="(item, i) in formats" :key="item.type" :aria-pressed="selected === i" @click="chooseFormat(i)">
            {{ item.title }} <strong>{{ item.price }}</strong>
          </button>
          <p aria-live="polite">{{ format.description }}</p>
        </div>
        <MobileRail ref="previews" v-model="selected" label="Примеры сайтов" :count="formats.length">
          <div v-for="(item,i) in formats" :key="item.type" class="example" :class="{ chosen: i === selected }">
            <div class="mock"><SiteMockup :type="item.type" :title="item.title" /></div>
          </div>
        </MobileRail>
      </div>
    </template>
  </ServiceEditorialPage>
</template>

<style scoped>
.formats { display:grid; grid-template-columns:1fr 1fr; gap:5%; align-items:start }
.format-options button { width:100%; display:flex; text-align:left; justify-content:space-between; align-items:center; gap:8px; padding:20px 14px; border-bottom:1px solid var(--line); font-size:clamp(17px,1.5vw,21px); font-weight:800; letter-spacing:-.035em }
.formats button strong { white-space:nowrap; font-size:.9em }
.format-options button:hover { color:var(--accent) }
.format-options button[aria-pressed=true] { border-radius:12px; background:var(--ink); color:white; border-color:transparent }
.format-options button[aria-pressed=true] strong { color:#ff9767 }
.formats p { padding:22px 14px 0; color:#454541; min-height:9em }
.example { background:#ff6827; border-radius:16px; display:grid; place-items:center; padding:30px }
.mock { width:100%; max-width:440px; height:300px }
@media(max-width:800px) {
  .formats { grid-template-columns:1fr; gap:18px }
  .format-options button { padding:14px 10px; font-size:16px }
  .formats p { min-height:0; padding:18px 0 0 }
  .example { padding:16px }
  .mock { height:228px }
}
@media(min-width:761px) {
  .example:not(.chosen) { display:none }
}
@media(max-width:760px) {
  .formats { grid-template-columns:minmax(0,1fr) }
}
</style>
