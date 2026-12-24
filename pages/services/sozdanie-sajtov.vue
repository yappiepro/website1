<script setup>
import { ref } from 'vue'
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import SiteMockup from '~/components/SiteMockup.vue'

const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const pageSlug = '/services/sozdanie-sajtov/'
const openFaq = ref(-1)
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
const contactClick = (to) => trackClick('click_service_cta', { from_slug: pageSlug, to })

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
</script>

<template>
  <div class="web-page">
    <SiteHeader />
    <main>
      <section class="web-section web-hero screen">
        <div class="hero-heading">
          <div class="eyebrow">01 // УСЛУГИ И СТОИМОСТЬ // SERVICES</div>
          <h1>Создание сайтов<br>для бизнеса.</h1>
        </div>
        <div class="hero-copy">
          <p>Разрабатываю сайты, которые представляют компанию, объясняют ценность продукта, формируют доверие и помогают привлекать клиентов.</p>
          <a class="primary-button" :href="tg" @click="contactClick('telegram')">Обсудить разработку →</a>
        </div>
        <div class="hero-work" aria-label="Примеры структуры сайтов">
          <div class="hero-mock hero-mock-one"><SiteMockup type="landing" title="Сервисная компания" /></div>
          <div class="hero-mock hero-mock-two"><SiteMockup type="multi" title="Корпоративный сайт" /></div>
          <div class="hero-mock hero-mock-three"><SiteMockup type="shop" title="Каталог" /></div>
        </div>
      </section>

      <section id="formats" class="web-section formats-section screen">
        <div class="eyebrow">02 // ФОРМАТЫ РАЗРАБОТКИ // TYPES &amp; SCOPE</div>
        <h2>Какой сайт нужен вашему бизнесу?</h2>
        <div class="format-grid">
          <article v-for="format in formats" :key="format.number" class="format-card">
            <div class="format-kicker">{{ format.number }} / {{ format.title }}</div>
            <strong class="format-price">{{ format.price }}</strong>
            <p>{{ format.description }}</p>
            <div class="format-preview"><SiteMockup :type="format.type" :title="format.title" /></div>
          </article>
        </div>
      </section>

      <section id="pricing" class="web-section pricing-section screen">
        <div class="eyebrow">03 // СТОИМОСТЬ И СЛОЖНОСТЬ // PRICING FACTORS</div>
        <h2>Цена зависит от масштаба и сложности проекта.</h2>
        <div class="factor-grid">
          <article v-for="factor in factors" :key="factor.number" class="factor-card">
            <div class="factor-title">{{ factor.number }} / {{ factor.title }}</div>
            <p>{{ factor.text }}</p>
          </article>
        </div>
        <p class="pricing-note"><b>Примечание:</b> базовые цены относятся к стандартному объёму разработки. Нестандартные функции, сложная архитектура платформы и интеграции оцениваются отдельно после изучения требований.</p>
      </section>

      <section id="system" class="web-section system-section screen">
        <div class="eyebrow">04 // ЭФФЕКТИВНЫЙ САЙТ — ПЯТЬ СОСТАВЛЯЮЩИХ</div>
        <h2>Не просто страницы в интернете.<br>Инструмент привлечения клиентов.</h2>
        <div class="principle-grid">
          <article v-for="(item, index) in principles" :key="item.title" class="principle-card">
            <b>0{{ index + 1 }} — {{ item.title }}</b>
            <p>{{ item.text }}</p>
          </article>
        </div>
        <p class="small-note">Каждая составляющая прорабатывается на этапе проектирования.</p>
      </section>

      <section id="process" class="web-section process-section screen">
        <div class="process-heading">
          <div class="eyebrow">05 // ЭТАПЫ И ПРОЦЕСС РАБОТЫ</div>
          <h2>От задачи бизнеса<br>до готового сайта.</h2>
        </div>
        <ol class="process-list">
          <li v-for="(step, index) in process" :key="step.title">
            <b><span>0{{ index + 1 }}</span>{{ step.title }}</b>
            <p>{{ step.text }}</p>
          </li>
        </ol>
        <p class="small-note process-note">Точные сроки и объём работ фиксируются в договоре после изучения задачи.</p>
      </section>

      <section class="web-section ecosystem-section screen">
        <div class="ecosystem-copy">
          <div class="eyebrow">06 // ЦЕНТР ЦИФРОВОГО ПРИСУТСТВИЯ</div>
          <h2>Сайт — центр цифрового присутствия компании.</h2>
        </div>
        <div class="ecosystem-visual" aria-label="Сайт компании связывает маркетинговые каналы">
          <span class="orbit orbit-top">Реклама<small>Привлечение целевой аудитории</small></span>
          <span class="orbit orbit-right">Контент-маркетинг<small>Публикации и статьи</small></span>
          <span class="orbit orbit-bottom">Чат-боты и автоматизация<small>Обработка обращений</small></span>
          <span class="orbit orbit-left">SEO<small>Привлечение из поиска</small></span>
          <strong class="ecosystem-center">САЙТ КОМПАНИИ<small>КОНВЕРСИЯ И ПРЕЗЕНТАЦИЯ</small></strong>
        </div>
        <a class="related-service" href="/services/kompleksnyj-marketing/" @click="trackClick('click_service_related', { from_slug: pageSlug, to: '/services/kompleksnyj-marketing/' })">
          <span class="eyebrow">СВЯЗАННЫЕ УСЛУГИ // СИСТЕМНЫЙ МАРКЕТИНГ</span>
          <b>Комплексный маркетинг — 125 000 ₽ / месяц</b>
          <span>Стратегия, контент, сайт, трафик и автоматизация в единой системе.</span>
          <strong>Подробнее об услуге →</strong>
        </a>
      </section>

      <section id="faq" class="web-section faq-section screen">
        <div class="faq-heading"><div class="eyebrow">07 // ВОПРОСЫ И ОТВЕТЫ // FAQ</div><h2>Что важно знать<br>перед разработкой?</h2></div>
        <div class="faq-list">
          <article v-for="(item, index) in faq" :key="item.q" class="faq-item">
            <button type="button" class="faq-question" :aria-expanded="openFaq === index" @click="openFaq = openFaq === index ? -1 : index">
              <span>{{ item.q }}</span><span class="faq-plus">{{ openFaq === index ? '−' : '+' }}</span>
            </button>
            <p v-if="openFaq === index" class="faq-answer">{{ item.a }}</p>
          </article>
        </div>
        <p class="small-note faq-note">Детали проекта, технические интеграции и индивидуальные требования обсуждаются при подготовке проекта.</p>
      </section>

      <section id="contacts" class="web-section contact-section screen">
        <div class="eyebrow">08 // ОБСУДИТЬ ПРОЕКТ // CONTACT</div>
        <h2>Какой сайт нужен<br>вашему бизнесу?</h2>
        <p>Расскажите, чем занимается ваша компания и какую задачу должен решать сайт. Обсудим подходящий формат разработки, объём работ и стоимость проекта.</p>
        <div class="contact-actions">
          <a class="primary-button" :href="tg" @click="contactClick('telegram')">Написать в Telegram →</a>
          <a class="secondary-button" :href="max" @click="contactClick('max')">Написать в MAX →</a>
        </div>
        <div class="contact-lines"><span>Telegram: <a :href="tg">t.me/artemselifanov</a></span><i></i><span>MAX: <a :href="max">Написать в MAX</a></span></div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.web-page{--ink:#171715;--muted:#696963;--line:#c9c8c1;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.web-section{width:min(1180px,calc(100% - 56px));margin:0 auto;border-top:1px solid var(--line);padding:44px 0 48px;box-sizing:border-box}
.eyebrow{font-size:12px;line-height:1.4;letter-spacing:.025em;color:var(--muted);margin-bottom:13px}
.web-section h1,.web-section h2{color:var(--ink);font-weight:750;letter-spacing:-.055em}
.web-section h1{font-size:clamp(52px,7.3vw,92px);line-height:.98;margin:0 0 22px}
.web-section h2{font-size:clamp(32px,4.1vw,54px);line-height:1.08;margin:0 0 24px}
.web-hero{border-top:0;min-height:500px;display:grid;grid-template-columns:.52fr 1.48fr;grid-template-rows:auto 1fr;gap:0 30px;align-items:center;padding-top:38px;padding-bottom:38px}
.hero-heading{grid-column:1 / -1;align-self:start}.hero-heading h1{text-transform:uppercase;font-size:clamp(54px,7vw,88px);line-height:.98;letter-spacing:-.055em;margin:0 0 24px}.hero-copy{align-self:start;padding-top:5px}.hero-copy>p{max-width:420px;font-size:17px;line-height:1.5;margin:0 0 22px}
.primary-button,.secondary-button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 17px;border:1px solid var(--ink);text-decoration:none;font-size:14px;font-weight:700;transition:background .18s ease,color .18s ease}
.primary-button{background:var(--ink);color:#fff}.primary-button:hover{background:#444;color:#fff}.secondary-button{background:transparent;color:var(--ink)}.secondary-button:hover{background:#e8e7e1;color:var(--ink)}
.hero-work{height:365px;display:grid;grid-template-columns:1.04fr 1fr 1fr;gap:14px;align-items:start;padding-top:35px;min-width:0}
.hero-mock{height:278px;min-width:0}.hero-mock-one{height:320px}.hero-mock-two{height:292px;margin-top:5px}.hero-mock-three{height:235px;margin-top:4px}
.formats-section{padding-top:42px}.formats-section h2{font-size:clamp(30px,3.8vw,46px);margin-bottom:24px}
.format-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.format-card{min-width:0;border:1px solid #8e8d86;padding:18px 18px 16px;display:flex;flex-direction:column;align-items:flex-start}
.format-kicker{font-size:14px;line-height:1.4}.format-price{font-size:clamp(27px,3vw,37px);line-height:1.1;letter-spacing:-.04em;margin:8px 0}
.format-card>p{font-size:14px;line-height:1.5;margin:0 0 14px;min-height:126px}
.format-preview{width:100%;height:220px;border:1px solid #d5d4ce;padding:12px;box-sizing:border-box;background:#fff}.format-preview>.mock-browser{max-width:190px;margin:0 auto}
.pricing-section{padding-top:40px}.pricing-section h2{font-size:clamp(31px,3.8vw,47px);margin-bottom:24px}
.factor-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid #96958e}
.factor-card{padding:16px 15px;min-height:118px}.factor-card+.factor-card{border-left:1px solid #96958e}.factor-title{font-size:14px;font-weight:700;margin-bottom:9px}.factor-card p,.pricing-note{font-size:14px;line-height:1.45;margin:0;color:#3f3f3a}
.pricing-note{padding:14px 15px;border:1px solid #96958e;border-top:0}.pricing-note b{font-weight:700}
.system-section{padding-top:44px}.principle-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid #96958e}.principle-card{padding:16px 14px;min-height:124px}.principle-card+.principle-card{border-left:1px solid #96958e}.principle-card b{font-size:14px;line-height:1.35;display:block;margin-bottom:9px}.principle-card p{font-size:13px;line-height:1.5;margin:0;color:#42423e}.small-note{font-size:12px;line-height:1.5;color:#565650;margin:12px 0 0}
.process-section{display:grid;grid-template-columns:.55fr 1.45fr;gap:12px 40px;padding-top:42px;padding-bottom:42px}.process-heading h2{font-size:clamp(28px,2.45vw,34px);line-height:1.08}.process-list{list-style:none;padding:0;margin:0;counter-reset:process}.process-list li{position:relative;padding:0 0 14px 0;margin:0 0 10px 0;border-bottom:1px solid #dfded8}.process-list li:last-child{border-bottom:0}.process-list b{display:flex;align-items:baseline;gap:12px;font-size:15px}.process-list b span{font-size:13px;font-variant-numeric:tabular-nums}.process-list p{font-size:14px;line-height:1.5;margin:4px 0 0 25px;color:#4f4f49}.process-note{grid-column:2;margin-top:-3px}
.ecosystem-section{display:grid;grid-template-columns:.8fr 1.2fr;gap:12px 36px;padding-top:42px;padding-bottom:44px}.ecosystem-copy h2{font-size:clamp(30px,3vw,40px);max-width:480px}.ecosystem-visual{min-height:235px;position:relative;display:grid;place-items:center}.ecosystem-center{z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;width:190px;min-height:65px;border:1px solid #333;background:#f8f7f3;font-size:15px}.ecosystem-center small{font-size:9px;font-weight:500;margin-top:3px}.orbit{position:absolute;max-width:155px;font-size:14px;font-weight:700;line-height:1.3}.orbit small{display:block;font-size:11px;font-weight:400;color:#555}.orbit-top{top:0;left:40%}.orbit-right{top:36%;right:0}.orbit-bottom{bottom:0;left:37%}.orbit-left{top:37%;left:0;text-align:right}.orbit-top:after,.orbit-bottom:after,.orbit-left:after,.orbit-right:after{content:'↓';position:absolute;font-size:18px;font-weight:400}.orbit-top:after{left:50%;top:100%}.orbit-bottom:after{left:50%;bottom:100%;content:'↑'}.orbit-left:after{left:100%;top:0;content:'→'}.orbit-right:after{right:100%;top:0;content:'←'}
.related-service{grid-column:2;display:flex;flex-direction:column;gap:6px;padding:15px 16px;border:1px solid #96958e;color:inherit;text-decoration:none}.related-service .eyebrow{font-size:10px;margin:0}.related-service b{font-size:18px}.related-service>span:not(.eyebrow){font-size:13px;color:#555}.related-service>strong{font-size:14px;margin-top:3px}.related-service:hover{background:#f0efe9}
.faq-section{display:grid;grid-template-columns:.65fr 1.35fr;gap:10px 38px;padding-top:42px;padding-bottom:40px}.faq-heading h2{font-size:clamp(30px,3.3vw,43px)}.faq-list{border-top:1px solid #aaa99f}.faq-item{border-bottom:1px solid #aaa99f}.faq-question{display:flex;justify-content:space-between;align-items:center;gap:18px;width:100%;padding:11px 0;border:0;background:transparent;color:var(--ink);font:inherit;text-align:left;font-size:15px;font-weight:650;cursor:pointer}.faq-question:hover{color:#62625c}.faq-plus{font-size:22px;font-weight:400}.faq-answer{max-width:760px;margin:0;padding:0 24px 13px 0;font-size:14px;line-height:1.5;color:#4c4c46}.faq-note{grid-column:2;margin-top:0}
.contact-section{padding-top:42px;padding-bottom:42px}.contact-section h2{font-size:clamp(52px,7vw,88px);line-height:.98;margin-bottom:16px}.contact-section>p{max-width:700px;font-size:16px;line-height:1.5;margin:0}.contact-actions{display:flex;gap:12px;margin-top:18px}.contact-lines{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:12px;color:#5a5a54}.contact-lines i{width:3px;height:3px;border-radius:50%;background:#888}.contact-lines a{color:inherit;text-decoration:none}.contact-lines a:hover{color:#222}
@media(max-width:900px){.web-section{width:calc(100% - 40px)}.web-hero{grid-template-columns:.55fr 1.45fr;gap:0 20px;padding-top:34px}.hero-heading h1{font-size:clamp(54px,7.3vw,72px)}.hero-copy>p{max-width:560px}.hero-work{height:280px;padding:10px 0 0;max-width:760px;width:100%;margin:0 auto}.hero-mock-one{height:250px}.hero-mock-two{height:226px}.hero-mock-three{height:190px}.format-card{padding:14px}.format-preview{height:190px}.format-card>p{min-height:120px}.process-section{grid-template-columns:.7fr 1.3fr;gap:12px 25px}.ecosystem-section{grid-template-columns:1fr 1.2fr}.faq-section{grid-template-columns:.7fr 1.3fr;gap:10px 24px}}
@media(max-width:680px){.web-section{width:calc(100% - 36px);padding-top:32px;padding-bottom:34px}.web-hero{grid-template-columns:1fr;padding-top:30px}.hero-heading h1{font-size:clamp(46px,11vw,66px)}.web-section h2{font-size:32px}.hero-copy>p{font-size:14px}.hero-work{height:210px;gap:8px;padding-top:20px}.hero-mock-one{height:200px}.hero-mock-two{height:178px}.hero-mock-three{height:145px}.formats-section h2,.pricing-section h2{font-size:31px}.format-grid{grid-template-columns:1fr;gap:12px}.format-card{display:grid;grid-template-columns:1fr 1fr;column-gap:12px;padding:14px}.format-kicker,.format-price{grid-column:1}.format-price{margin:5px 0 8px}.format-card>p{grid-column:1;min-height:0;margin:0}.format-preview{grid-column:2;grid-row:1 / span 3;height:190px;padding:9px}.factor-grid{grid-template-columns:1fr 1fr}.factor-card{min-height:98px;padding:12px}.factor-card+.factor-card{border-left:0}.factor-card:nth-child(even){border-left:1px solid #96958e}.factor-card:nth-child(n+3){border-top:1px solid #96958e}.factor-title{font-size:12px}.factor-card p,.pricing-note{font-size:11px}.principle-grid{grid-template-columns:1fr 1fr}.principle-card{min-height:0;padding:12px}.principle-card+.principle-card{border-left:0}.principle-card:nth-child(even){border-left:1px solid #96958e}.principle-card:nth-child(n+3){border-top:1px solid #96958e}.principle-card:last-child{grid-column:1 / -1;border-left:0}.process-section{grid-template-columns:1fr;gap:2px}.process-heading h2{font-size:31px}.process-note{grid-column:1}.ecosystem-section{grid-template-columns:1fr;gap:8px}.ecosystem-copy h2{max-width:520px}.ecosystem-visual{min-height:220px;max-width:520px;width:100%;margin:0 auto}.related-service{grid-column:1}.faq-section{grid-template-columns:1fr;gap:0}.faq-heading h2{font-size:31px}.faq-note{grid-column:1}.contact-section h2{font-size:clamp(49px,12vw,70px)}.contact-section>p{font-size:13px}.contact-lines{flex-wrap:wrap}}
@media(max-width:420px){.hero-work{height:176px}.hero-mock-one{height:166px}.hero-mock-two{height:149px}.hero-mock-three{height:122px}.format-card{grid-template-columns:1fr}.format-kicker,.format-price,.format-card>p,.format-preview{grid-column:1;grid-row:auto}.format-preview{height:210px;margin-top:12px}.contact-actions{flex-direction:column;align-items:stretch}.contact-actions a{text-align:center}.orbit{max-width:115px;font-size:10px}.orbit small{font-size:8px}.ecosystem-center{width:150px;min-height:58px;font-size:12px}}
@media(max-width:680px){.hero-copy>p{font-size:15px}.factor-title,.principle-card b{font-size:13px}.factor-card p,.pricing-note,.principle-card p,.process-list p,.faq-answer{font-size:13px}.small-note{font-size:12px}.process-list b,.faq-question{font-size:15px}.related-service b{font-size:16px}.related-service>span:not(.eyebrow){font-size:12px}.contact-section>p{font-size:15px}}
.ecosystem-center{background:#fff}
.format-card:first-child {
  background: #d44100;
  border-color: #d44100;
  color: white;
}
.format-card:first-child > :is(.format-kicker, .format-price, p) { color: inherit; }
</style>
