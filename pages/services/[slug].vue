<script setup>
import { trackClick } from '~/utils/analytics'
import { jsonLd, siteUrl } from '~/utils/seo'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import ServiceEditorialPage from '~/components/ServiceEditorialPage.vue'
import { editorialServicePages, extraServiceMeta } from '~/data/editorial-service-pages'
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'

const services = {
  'kontent-marketing-i-socseti': {
    num: '01',
    title: 'Контент-маркетинг и соцсети',
    note: 'от 60 000 ₽',
    desc: 'Помогаю бизнесу систематически развивать социальные сети, привлекать целевую аудиторию, формировать доверие и получать клиентов. Работаю с бизнесами и экспертами в Карелии и всей России.',
    sections: [
      {
        num: '02',
        title: 'Четыре ключевых направления развития:',
        cards: [
          { num: '01', title: 'Системное присутствие в социальных сетях', desc: 'Регулярный выход материалов, единый стиль, позиционирование бренда.' },
          { num: '02', title: 'Экспертный контент и формирование аудитории', desc: 'Полезные публикации, разборы, кейсы и отзывы на примерах.' },
          { num: '03', title: 'Привлечение целевой аудитории', desc: 'Посты на подписчиков, где находятся ваши клиенты, вложение и органический рост.' },
          { num: '04', title: 'Превентивное подписчиков в клиентов', desc: 'Постоянный поток запросов, просмотры контента, воронов продажи, взаимодействие.' },
        ],
      },
      {
        num: '03',
        title: 'Места для развития контента:',
        cards: [
          { num: '01', title: 'ВКонтакте', desc: 'Массовая аудитория и сообщества' },
          { num: '02', title: 'Дзен', desc: 'Экспертные статьи и обзоры' },
          { num: '03', title: 'Telegram', desc: 'Авторские и целевые каналы' },
          { num: '04', title: 'MAX', desc: 'Новая цифровая среда' },
          { num: '05', title: 'TenChat', desc: 'Деловая среда и B2B-контакты' },
          { num: '06', title: 'Threads', desc: 'Текстовые дискуссии и личный бренд' },
        ],
      },
    ],
    price: 'от 60 000 ₽',
    priceNote: 'Итоговая стоимость зависит от количества площадок, объёма контента и задач проекта. Прозрачный расчёт — после обсуждения.',
    faq: {
      question: 'Полное описание услуги скоро появится на этой странице.',
      answer: 'Если задача актуальна уже сейчас — напишите мне, обсудим проект, сроки и стоимость.',
    },
    schema: {
      name: 'Контент-маркетинг и соцсети',
      description: 'Ведение социальных сетей, контент-стратегия и системное привлечение аудитории.',
      price: '60000',
    },
  },
  'sozdanie-sajtov': {
    num: '02',
    title: 'Создание сайтов для бизнеса',
    note: 'от 50 000 ₽',
    desc: 'Разрабатываю сайты, которые представляют компанию, обозначивают ценность продукта, формируют доверие и помогают привлечь клиентов.',
    sections: [
      {
        num: '02',
        title: 'Форматы разработки',
        cards: [
          { num: '01', title: 'Лендинг', price: 'от 50 000 ₽', desc: 'Одностраничный сайт для презентации компании, отдельной продукции или услуги. Понятная структура, тексты, оформление.' },
          { num: '02', title: 'Многостраничный сайт', price: '80 000 ₽', desc: 'Более сложная структура — 1000 ₽. Для компаний, которым необходимо представить детальную информацию о товарах и услугах.' },
          { num: '03', title: 'Интернет-магазин', price: '150 000 ₽', desc: 'Разработка интернет-магазина с каталогом товаров. Для бизнеса, который продает товары онлайн.' },
        ],
      },
    ],
    price: 'от 50 000 ₽',
    priceNote: 'Цена зависит от масштаба и сложности проекта.',
    faq: {
      question: 'Сколько стоит разработка сайта?',
      answer: 'Лендинг — от 50 000 ₽, многостраничный сайт — от 80 000 ₽, интернет-магазин — от 150 000 ₽. Точную смету рассчитаем после обсуждения задачи.',
    },
    schema: {
      name: 'Создание сайтов',
      description: 'Разработка сайтов, которые презентуют компанию, формируют доверие и приводят заявки.',
      price: '50000',
    },
  },
  'seo-prodvizhenie': {
    num: '03',
    title: 'SEO-продвижение',
    note: 'от 50 000 ₽',
    desc: 'Оптимизация сайта и работа с поисковым трафиком для привлечения потенциальных клиентов.',
    sections: [],
    price: 'от 50 000 ₽',
    priceNote: 'Стоимость зависит от количества страниц и конкуренции в нише.',
    faq: {
      question: 'Что входит в SEO-продвижение?',
      answer: 'Техническая оптимизация, семантическое ядро, контент, внешняя ссылочная масса и ежемесячная отчётность по позициям.',
    },
    schema: {
      name: 'SEO-продвижение',
      description: 'Оптимизация сайта и работа с поисковым трафиком.',
      price: '50000',
    },
  },
  'internet-reklama': {
    num: '04',
    title: 'Интернет-реклама',
    note: 'от 40 000 ₽',
    desc: 'Настройка и ведение рекламных кампаний для привлечения целевой аудитории.',
    sections: [],
    price: 'от 40 000 ₽',
    priceNote: 'Стоимость настройки и ведения campaigns. Рекламный бюджет оплачивается отдельно.',
    faq: {
      question: 'Где запускаете рекламу?',
      answer: 'Вконтакте, Яндекс Директ, Telegram и другие площадки под задачу клиента.',
    },
    schema: {
      name: 'Интернет-реклама',
      description: 'Настройка и ведение рекламных кампаний.',
      price: '40000',
    },
  },
  'avtomatizaciya-i-chat-boty': {
    num: '05',
    title: 'Автоматизация и чат-боты',
    note: 'Стоимость по запросу',
    desc: 'Чат-боты, воронки и автоматизация коммуникации с клиентами.',
    sections: [],
    price: 'Стоимость по запросу',
    priceNote: 'Зависит от сложности сценария и количества интеграций.',
    faq: {
      question: 'Сколько стоит чат-бот?',
      answer: 'Простой бот — от 30 000 ₽, бот с воронкой — от 70 000 ₽, сложный с интеграциями — от 150 000 ₽.',
    },
    schema: {
      name: 'Автоматизация и чат-боты',
      description: 'Чат-боты, воронки и автоматизация коммуникации с клиентами.',
      price: null,
    },
  },
  'marketing-strategy': {
    num: '07', title: 'Маркетинговая стратегия', note: 'Стоимость по запросу',
    desc: 'Стратегия продвижения бизнеса: аудитория, позиционирование, приоритеты, каналы и последовательность действий.', sections: [], price: 'Стоимость по запросу', priceNote: 'Стоимость зависит от объёма анализа и задач проекта.', faq: { question: 'Что входит в маркетинговую стратегию?', answer: 'Анализ бизнеса, аудитории, предложения, каналов и план дальнейших действий.' }, schema: { name: 'Маркетинговая стратегия', description: 'Разработка маркетинговой стратегии для бизнеса.', price: null },
  },
  'marketing-audit': {
    num: '08', title: 'Маркетинговый аудит', note: 'Стоимость по запросу',
    desc: 'Анализ маркетинга, рекламных каналов, сайта и коммуникаций компании.', sections: [], price: 'Стоимость по запросу', priceNote: 'Стоимость определяется после обсуждения объёма анализа.', faq: { question: 'Что входит в маркетинговый аудит?', answer: 'Состав анализа зависит от задач и текущих данных компании.' }, schema: { name: 'Маркетинговый аудит', description: 'Анализ маркетинга бизнеса и рекомендации по развитию.', price: null },
  },
  'sozdanie-sajtov-petrozavodsk': {
    num: '09', title: 'Разработка сайтов в Петрозаводске', note: 'от 80 000 ₽',
    desc: 'Создание сайтов для предпринимателей и компаний Петрозаводска и Карелии.', sections: [], price: 'от 80 000 ₽', priceNote: 'Стоимость зависит от формата и объёма проекта.', faq: { question: 'Можно ли заказать сайт удалённо?', answer: 'Да, обсуждение и разработка могут проходить онлайн.' }, schema: { name: 'Разработка сайтов в Петрозаводске', description: 'Создание сайтов для бизнеса в Петрозаводске.', price: '80000' },
  },
  'vk-advertising': {
    num: '10', title: 'Настройка рекламы ВКонтакте', note: 'от 40 000 ₽',
    desc: 'Настройка и ведение рекламных кампаний во ВКонтакте для продвижения товаров, услуг и бизнеса.', sections: [], price: 'от 40 000 ₽', priceNote: 'Рекламный бюджет оплачивается отдельно.', faq: { question: 'Сколько стоит настройка рекламы ВКонтакте?', answer: 'Работа специалиста начинается от 40 000 ₽. Рекламный бюджет согласуется отдельно.' }, schema: { name: 'Настройка рекламы ВКонтакте', description: 'Настройка и ведение рекламы в VK Ads.', price: '40000' },
  },
  'sales-funnel': {
    num: '11', title: 'Разработка воронки продаж', note: 'Стоимость по запросу',
    desc: 'Проектирование пути клиента от первого контакта с компанией до обращения и покупки.', sections: [], price: 'Стоимость по запросу', priceNote: 'Стоимость зависит от каналов и объёма внедрения.', faq: { question: 'Что такое воронка продаж?', answer: 'Последовательность этапов от знакомства клиента с предложением до обращения и покупки.' }, schema: { name: 'Разработка воронки продаж', description: 'Проектирование пути клиента и системы привлечения обращений.', price: null },
  },
  'avtomatizaciya-biznes-processov': {
    num: '12', title: 'Автоматизация бизнес-процессов', note: 'Стоимость по запросу',
    desc: 'Автоматизация повторяющихся задач и интеграция цифровых инструментов для сокращения ручной работы.', sections: [], price: 'Стоимость по запросу', priceNote: 'Стоимость зависит от сложности процесса и интеграций.', faq: { question: 'Какие процессы можно автоматизировать?', answer: 'Заявки, уведомления, перенос данных, напоминания и другие повторяющиеся операции.' }, schema: { name: 'Автоматизация бизнес-процессов', description: 'Автоматизация повторяющихся задач и интеграция цифровых инструментов.', price: null },
  },
}
const slug = String(useRoute().params.slug)
const service = services[slug]
const editorialPage = editorialServicePages[slug]
const customMeta = extraServiceMeta[slug]
if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Услуга не найдена' })
}
useSeoMeta({
  title: customMeta?.title || `${service.title} | Артём Селифанов`,
  description: customMeta?.description || `${service.title} — ${service.note}. ${service.desc}`,
  robots: 'index, follow',
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/services/${slug}/` }],
  script: service.schema.price
    ? [{ key: 'service-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'Service', name: service.schema.name, description: service.schema.description, url: `${siteUrl}/services/${slug}/`, provider: { '@type': 'Person', name: 'Артём Селифанов' }, areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU', offers: { '@type': 'Offer', price: service.schema.price, priceCurrency: 'RUB', url: `${siteUrl}/services/${slug}/`, availability: 'https://schema.org/InStock' } }) }]
    : [],
})
</script>
<template>
  <ServiceEditorialPage v-if="editorialPage" :page="editorialPage" />
  <div v-else class="editorial">
    <SiteHeader />
    <main>
      <section class="screen hero">
        <div class="crumbs">{{ service.num }} // УСЛУГА</div>
        <h1>{{ service.title }}</h1>
        <p class="lead">{{ service.desc }}</p>
        <div class="price-big">{{ service.note }}</div>
        <div class="actions">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: `/services/${slug}/`, to: 'telegram' })">Обсудить проект →</a>
          <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: `/services/${slug}/` })">Написать в MAX →</a>
        </div>
      </section>

      <section class="screen" v-for="(section, si) in service.sections" :key="si">
        <div class="section-num">{{ section.num }} /</div>
        <h2>{{ section.title }}</h2>
        <div class="cards">
          <article v-for="(card, ci) in section.cards" :key="ci" class="card">
            <span class="card-num">{{ card.num }}</span>
            <h3>{{ card.title }}</h3>
            <span v-if="card.price" class="card-price">{{ card.price }}</span>
            <p>{{ card.desc }}</p>
          </article>
        </div>
      </section>

      <section class="screen price-section">
        <div class="price-num">04 /</div>
        <h2>Стоимость услуги</h2>
        <div class="price-big">{{ service.price }}</div>
        <p class="price-note">{{ service.priceNote }}</p>
      </section>

      <section class="screen faq-section">
        <div class="faq-num">05 /</div>
        <h2>Информация для клиентов</h2>
        <div class="faq-item">
          <div class="faq-q">{{ service.faq.question }}</div>
          <div class="faq-a">{{ service.faq.answer }}</div>
        </div>
      </section>

      <section class="screen cta-section">
        <div class="cta-num">06 /</div>
        <h2>Обсудим развитие вашего бизнеса?</h2>
        <p class="cta-lead">Напишите в Telegram или MAX — разберём задачу, сроки и стоимость.</p>
        <div class="actions">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: `/services/${slug}/`, to: 'telegram' })">Обсудить проект →</a>
          <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: `/services/${slug}/` })">Написать в MAX →</a>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;--accent:#d44100;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.header{max-width:1180px;margin:auto;position:relative;height:72px;border-bottom:2px solid var(--ink);display:flex;align-items:center;justify-content:space-between;gap:24px;font-size:12px}
.brand{font-weight:800;color:inherit;text-decoration:none;line-height:1.4}
.brand span{display:block;font-weight:400;color:#666}
.nav{display:flex;gap:26px}
.nav a{color:inherit;text-decoration:none}
.nav a:hover{color:var(--accent)}
.header-right{display:flex;align-items:center;gap:18px}
.route{font-size:10px;color:#666;text-align:right;line-height:1.5}
.contact-btn{background:var(--ink);color:#fff;padding:9px 14px;text-decoration:none;font-weight:700;font-size:11px}
.screen{max-width:1180px;margin:auto;position:relative;padding:42px 0 60px;box-sizing:border-box}
.crumbs{font-size:12px;font-weight:700;color:#666;margin-bottom:14px}
.screen h1{font-size:64px;line-height:1.02;letter-spacing:-.07em;margin:0 0 22px;font-weight:800}
.lead{font-size:17px;line-height:1.45;max-width:560px;margin:0 0 22px}
.price-big{font-size:56px;font-weight:800;line-height:1;margin:0 0 14px}
.actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:24px}
.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:4px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px;font-weight:700}
.black-btn{background:var(--ink);color:#fff}
.line-btn{border-color:#fff;color:#fff}
.section-num{font-size:12px;font-weight:700;color:#666;margin-bottom:10px}
.screen h2{font-size:34px;font-weight:800;line-height:1.1;margin:0 0 28px}
.cards{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.card{border:1px solid var(--line);padding:24px;border-radius:4px;display:flex;flex-direction:column;gap:10px}
.card-num{font-size:30px;font-weight:600;color:#999}
.card h3{font-size:16px;margin:0;font-weight:700}
.card-price{font-size:20px;font-weight:800;margin:4px 0 0}
.card p{font-size:13px;line-height:1.5;color:#333;margin:0}
.price-section{border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}
.price-num{font-size:12px;font-weight:700;color:#666;margin-bottom:10px}
.price-note{font-size:13px;color:var(--muted);max-width:560px}
.faq-section{border-top:1px solid var(--ink)}
.faq-num{font-size:12px;font-weight:700;color:#666;margin-bottom:10px}
.faq-item{border:1px solid var(--line);padding:24px;border-radius:4px}
.faq-q{font-size:15px;font-weight:700;margin-bottom:10px}
.faq-a{font-size:13px;line-height:1.5;color:#333;margin:0}
.cta-section{border-top:1px solid var(--ink)}
.cta-num{font-size:12px;font-weight:700;color:#666;margin-bottom:10px}
.cta-section h2{font-size:34px;font-weight:800;line-height:1.1;margin:0 0 14px}
.cta-lead{font-size:15px;line-height:1.5;max-width:560px;margin:0 0 22px}
.footer{max-width:1180px;margin:auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px 24px;border-top:1px solid var(--line);padding:22px 0 30px;font-size:11px;color:#666}
.footer a{color:inherit;text-decoration:none}
.footer a:hover{color:var(--accent)}
@media(max-width:800px){.header,.screen,.footer{margin-left:18px;margin-right:18px}.screen{padding-top:28px;padding-bottom:48px}.screen h1{font-size:38px}.screen h2{font-size:26px}.cards{grid-template-columns:1fr}.price-big{font-size:40px}}
</style>
