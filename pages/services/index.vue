<script setup>
import MobileRail from '~/components/ui/MobileRail.vue'
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
import ServiceArtwork from '~/components/services/ServiceArtwork.vue'
import Frame from '~/components/services/Frame.vue'
import { ArrowUpRight, ArrowDown, Check } from 'lucide-vue-next'
import { serviceGuide } from '~/data/service-guide'

defineOptions({ name: 'ServiceCatalog' })

const menu = [['services', 'Каталог услуг'], ['selection', 'Подбор по задаче']]
const products = [
  ['kompleksnyj-marketing', 'Стратегия', 'chart', '#ff692c', 'Стратегия, контент и аналитика под единым управлением.'],
  ['sozdanie-sajtov', 'Сайты', 'site', '#e4ebff', 'Лендинги, корпоративные сайты и интернет-магазины.'],
  ['kontent-marketing-i-socseti', 'Контент', 'post', '#ffedbe', 'Контент-план, тексты и графика для ваших соцсетей.'],
  ['seo-prodvizhenie', 'Сайты', 'search', '#e2efe5', 'Аудит сайта и продвижение по запросам покупателей.'],
  ['internet-reklama', 'Реклама', 'target', '#ffe1d7', 'Объявления в поиске Яндекса и на сайтах рекламной сети.'],
  ['vk-advertising', 'Реклама', 'vk', '#e1eaff', 'Подбор аудитории по интересам и городу для заявок в сообщество или на сайт.'],
  ['avtomatizaciya-i-chat-boty', 'Автоматизация', 'chat', '#ebe4fc', 'Боты для консультаций, записи и передачи заявок менеджеру.'],
  ['marketing-audit', 'Стратегия', 'audit', '#fff0d3', 'Проверка каналов и список причин, по которым уходят клиенты.'],
  ['marketing-strategy', 'Стратегия', 'flow', '#dcecf4', 'Позиционирование, выбор каналов и план работы команды.'],
  ['personal-brand-promotion', 'Контент', 'profile', '#ffe2cd', 'Посты и разборы вашей практики, которые помогают клиентам выбрать вас.'],
  ['sales-funnel', 'Стратегия', 'funnel', '#e7e5f7', 'Путь клиента от первого касания до сделки и повторной покупки.'],
  ['avtomatizaciya-biznes-processov', 'Автоматизация', 'gear', '#e1efdc', 'Интеграции CRM, уведомления и автоматическая отчётность.'],
]
const services = products.map(([slug, category, art, color, summary]) => {
  const item = serviceGuide[slug]
  return { ...item, category, art, color, summary, title: item.heading.join(' '), href: '/services/' + slug + '/' }
})
const categories = ['Все услуги', ...new Set(services.map(item => item.category))]
const filter = useState('services-category', () => categories[0])
const visible = computed(() => filter.value === categories[0]
  ? services
  : services.filter(item => item.category === filter.value))
const shelves = computed(() => {
  const groups = []
  const groupSize = visible.value.length === 4 ? 2 : 3
  for (let i = 0; i < visible.value.length; i += groupSize) {
    groups.push(visible.value.slice(i, i + groupSize))
  }
  return groups
})
const choices = services.filter(item => item.problem)
const selected = useState('services-problem', () => 0)
const choice = computed(() => choices[selected.value])
const track = to => trackClick('click_service_tile', { from_slug: '/services/', to })

useSeoMeta({
  title: 'Услуги | Артём Селифанов',
  description: 'Каталог услуг по продвижению бизнеса: контент-маркетинг и соцсети, создание сайтов, SEO-продвижение, Яндекс Директ, таргетированная реклама ВКонтакте, автоматизация и чат-боты, комплексный маркетинг под ключ.',
  robots: 'index, follow',
})
useHead({
  link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/services/' }],
  script: [{ key: 'services-list-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Услуги', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${siteUrl}${s.href}` })) }) }],
})
</script>
<template>
  <Frame :menu="menu" final-title="Расскажите о своём бизнесе">
    <section id="services" class="catalog">
      <div class="catalog-head">
        <h1>Услуги <sup aria-live="polite">{{ visible.length }}</sup></h1>
        <a href="#selection">Подобрать по задаче <ArrowDown :size="18" /></a>
      </div>
      <div class="filters" role="group" aria-label="Направления услуг">
        <button v-for="name in categories" :key="name" :aria-pressed="filter === name" @click="filter = name">{{ name }}</button>
      </div>
      <div class="shelf">
        <MobileRail :key="filter" :count="shelves.length" label="Каталог услуг">
          <div v-for="group in shelves" :key="group[0].href" class="product-group">
            <NuxtLink v-for="item in group" :key="item.href" class="product" :to="item.href"
              @click="track(item.href)">
              <div class="cover" :style="{ backgroundColor: item.color }">
                <ServiceArtwork :kind="item.art" />
              </div>
              <div class="info">
                <h2>{{ item.title }}</h2>
                <p>{{ item.summary }}</p>
                <div class="buy"><strong>{{ item.price }}</strong><span><ArrowUpRight :size="21" /></span></div>
              </div>
            </NuxtLink>
          </div>
        </MobileRail>
      </div>
    </section>
    <section class="sv-block" id="selection">
      <h2>С чего начать <em>продвижение?</em></h2>
      <div class="picker">
        <div class="options" role="group" aria-label="Выберите задачу бизнеса">
          <button v-for="(item, i) in choices" :key="item.href" :aria-pressed="selected === i" @click="selected = i">
            <span><Check v-if="selected === i" :size="16" /></span>{{ item.problem }}
          </button>
        </div>
        <div :key="selected" class="answer" aria-live="polite">
          <h3>{{ choice.title }}</h3>
          <p>{{ choice.lead }}</p>
          <ol><li v-for="step in choice.steps" :key="step[1]">{{ step[1] }}</li></ol>
          <NuxtLink :to="choice.href" @click="track(choice.href)">{{ choice.price }} <span>Подробнее <ArrowUpRight :size="18" /></span></NuxtLink>
        </div>
      </div>
    </section>
  </Frame>
</template>

<style scoped>
em { color:var(--accent); font-style:normal }
.catalog { padding:42px 0 64px }
.catalog-head,.filters,.buy,.catalog-head a { display:flex; align-items:center }
.catalog-head,.buy { justify-content:space-between }
.catalog-head sup { font-size:.36em; color:var(--accent); vertical-align:top; top:.35em; letter-spacing:-.04em }
.catalog-head a { font-size:15px; font-weight:750; gap:7px; color:var(--accent); min-height:44px }
.catalog-head a:hover { color:var(--ink) }
.filters { margin:26px 0; gap:8px; flex-wrap:wrap }
.filters button { padding:10px 19px; border-radius:40px; background:var(--soft); font-size:15px; font-weight:700; min-height:44px }
.filters button:hover { color:var(--accent) }
.filters button[aria-pressed=true] { background:var(--ink); color:white }
.product-group { display:contents }
.shelf { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:24px 20px }
.product { display:flex; flex-direction:column; border-radius:18px; overflow:hidden; background:white; box-shadow:inset 0 0 0 1px var(--line) }
.cover { display:grid; place-items:center; height:clamp(164px,15vw,204px) }
.cover svg { width:100%; height:100%; max-height:clamp(164px,15vw,204px); padding:10px }
.info { padding:21px 23px 18px; flex:1; display:flex; flex-direction:column }
.service-guide .product h2 { font-size:clamp(22px,2vw,28px); letter-spacing:-.042em; line-height:1.13; margin:0; text-wrap:pretty }
.info p { font-size:15px; color:#565650; margin:10px 0 20px; line-height:1.45 }
.buy { margin-top:auto; border-top:1px solid var(--line); padding-top:14px; font-size:19px; letter-spacing:-.035em }
.buy span { display:grid; place-items:center; width:38px; height:38px; border-radius:50%; background:var(--soft) }
.product:hover,.product:focus-visible { box-shadow:inset 0 0 0 2px var(--ink) }
.product:hover .buy span,.product:focus-visible .buy span { color:white; background:var(--accent) }
@media(max-width:980px) {
  .shelf { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .filters button { font-size:14px; padding-inline:14px }
}
@media(max-width:760px) {
  .catalog { padding:24px 0 36px }
  .catalog-head a { font-size:13px; gap:3px }
  .filters { margin:16px -18px 20px; padding:0 18px; gap:8px; overflow-x:auto; flex-wrap:nowrap; overscroll-behavior-x:contain; scrollbar-width:none }
  .filters button { padding:8px 15px; font-size:14px; flex:none }
  .shelf { display:block }
  .product-group { display:flex; flex-direction:column; gap:10px }
  .product { position:relative; display:grid; grid-template-columns:clamp(62px,17vw,90px) minmax(0,1fr); gap:10px 12px; align-items:start; padding:14px; border-radius:16px; background:var(--soft); box-shadow:none }
  .product:hover { box-shadow:none }
  .product:active { background:#ffe5d9 }
  .cover { height:auto; aspect-ratio:1; border-radius:12px }
  .cover svg { padding:2px }
  .info { display:contents }
  .service-guide .product h2 { align-self:center; font-size:clamp(18px,5vw,23px); padding-right:0; overflow-wrap:anywhere }
  .info p { grid-column:1/-1; margin:0; font-size:15px }
  .buy { grid-column:1/-1; padding:0; border:0; font-size:17px }
  .buy span { width:20px; height:22px; background:none; color:var(--accent) }
}
.picker { display:grid; grid-template-columns:1fr 1.18fr; gap:5% }
.options { display:flex; flex-direction:column; justify-content:space-between }
.options button { display:flex; align-items:center; text-align:left; gap:14px; padding:13px 10px 13px 0; border-bottom:1px solid var(--line); font-size:clamp(16px,1.4vw,19px); letter-spacing:-.025em; font-weight:700; flex:auto }
.options button span { display:grid; place-items:center; border-radius:50%; width:24px; height:24px; border:1px solid #bbb; flex:none }
.options button:hover,.options button[aria-pressed=true] { color:var(--accent) }
.options button[aria-pressed=true] span { background:var(--accent); color:white; border-color:var(--accent) }
.answer { border-radius:18px; padding:clamp(24px,3vw,40px); color:white; background:var(--ink); display:flex; flex-direction:column; gap:16px; justify-content:center }
.picker .answer h3 { font-size:clamp(26px,2.55vw,36px); letter-spacing:-.045em }
.answer p { color:#deded9 }
.answer ol { display:flex; margin:10px 0 }
.answer li { width:33.333%; position:relative; border-top:1px solid #666; padding-top:14px; font-size:14px; font-weight:700 }
.answer li:before { content:''; width:12px; height:12px; background:#ff6827; border-radius:50%; position:absolute; top:-6px; left:0 }
.answer a,.answer a span { display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; font-weight:800 }
.answer a { margin-top:auto; font-size:20px; letter-spacing:-.04em }
.answer a span { background:white; color:var(--ink); border-radius:30px; padding:12px 18px; font-size:15px; letter-spacing:normal }
.answer a:hover span { background:var(--accent); color:white }
@media(max-width:800px) {
  .picker { grid-template-columns:1fr; gap:0 }
  .options button { padding:10px 0; gap:10px; min-height:49px; font-size:15px }
  .answer { padding:22px 18px; margin-top:20px }
  .answer a { font-size:17px }
  .answer a span { font-size:14px; padding-inline:12px }
  .answer ol { flex-direction:column; gap:0; margin:0 }
  .answer li { width:100%; border:0; padding:6px 0 6px 22px; font-size:15px }
  .answer li:before { top:13px; width:9px; height:9px }
 }
</style>
