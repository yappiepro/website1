<script setup>
import { ref } from 'vue'
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'

const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const pageSlug = '/services/kompleksnyj-marketing/'
const openFaq = ref(-1)
const contactClick = (to) => trackClick('click_service_cta', { from_slug: pageSlug, to })
const process = [
  { title: 'Погружение в бизнес', text: 'Понимаем продукт, аудиторию, цели и ограничения. Изучаем текущие каналы продвижения.' },
  { title: 'Определение стратегии', text: 'Находим точки роста, формируем позиционирование и маркетинговые приоритеты.' },
  { title: 'Подготовка системы', text: 'Настраиваем ключевые площадки, воронки, аналитику и коммуникацию с клиентами.' },
  { title: 'Реализация', text: 'Работаем с контентом, рекламой, сайтом и каналами коммуникации.' },
  { title: 'Анализ и развитие', text: 'Оцениваем результаты, находим точки роста и корректируем маркетинговые действия.' },
]
const systemCards = [
  { title: 'Стратегия и позиционирование', desc: 'Понимание бизнеса, целевой аудитории, ключевых преимуществ и ценности предложения.' },
  { title: 'Контент и коммуникации', desc: 'Регулярный контент, который объясняет ценность продукта и помогает аудитории принять решение.' },
  { title: 'Социальные сети', desc: 'Выбор площадок, оформление и ведение каналов под задачи бизнеса.' },
  { title: 'Воронка привлечения', desc: 'Путь от первого контакта до обращения: сайт, реклама, контент и точки конверсии.' },
  { title: 'Автоматизация', desc: 'Чат-боты и CRM помогают отвечать на обращения и квалифицировать потенциальных клиентов.' },
  { title: 'Аналитика', desc: 'Регулярная оценка обращений, конверсий, стоимости привлечения и результатов каналов.' },
]
const directions = [
  { title: 'Анализ бизнеса и конкурентов', items: ['Исследование ниши и аудитории', 'Анализ каналов и точек конверсии', 'Выявление возможностей для роста'] },
  { title: 'Позиционирование и преимущества', items: ['Формулировка ценности продукта', 'Отличия от конкурентов', 'Упаковка предложения и коммуникации'] },
  { title: 'Контент-маркетинг', items: ['Разработка контентной логики', 'Подготовка и публикация материалов', 'Контент под задачи бизнеса'] },
  { title: 'Ведение одной социальной сети', items: ['Выбор площадки и оформление', 'Планирование публикаций', 'Регулярная работа с каналом'] },
  { title: 'Воронки и коммуникация', items: ['Сценарии пути потенциального клиента', 'Настройка точек обращения', 'Квалификация и обработка заявок'] },
  { title: 'Аналитика и развитие', items: ['Оценка работы каналов', 'Выводы по обращениям и конверсиям', 'Корректировка маркетинговых решений'] },
]
const fitItems = [
  'Компания хочет увеличивать поток потенциальных клиентов.',
  'Предприниматель готов согласовывать цели и приоритеты.',
  'Бизнесу необходимо постоянное продвижение.',
  'Есть ресурсы для обработки обращений и продаж.',
  'Компания готова делиться данными и участвовать в процессе.',
  'Руководитель хочет видеть связь маркетинга с результатами бизнеса.',
]
const included = [
  'Анализ бизнеса, целевой аудитории и конкурентов.',
  'Поиск и формулировка УТП.',
  'Ведение одной социальной сети.',
  'Ключевые сообщения и контент-план.',
  'Редактура контентной логики.',
  'Подготовка материалов и публикаций.',
  'Проработка воронки привлечения клиентов.',
  'Настройка точек конверсии и квалификации заявок.',
  'Анализ доступных показателей и корректировка продвижения.',
]
const notIncluded = [
  'Рекламный бюджет и оплата размещения рекламы.',
  'Продвижение сразу в нескольких соцсетях.',
  'Профессиональная фото- и видеосъёмка, аренда студии и оборудования.',
  'Дополнительные работы сторонних специалистов.',
  'Дополнительная техническая разработка и интеграции.',
]
const effectiveness = [
  { title: 'Аудитории и внимание', text: 'Оцениваем узнаваемость и контент, интерес к продвижению, динамику развития выбранной площадки.' },
  { title: 'Обращения и конверсия', text: 'Смотрим обращения при наличии корректного учёта, выявляем барьеры и качество коммуникации.' },
  { title: 'Маркетинговая система', text: 'Проверяем, насколько согласованно работают инструменты и точки контакта с аудиторией.' },
  { title: 'Коммерческая эффективность', text: 'Сопоставляем затраты на маркетинг с обращениями и продажами при наличии данных со стороны бизнеса.' },
]
const advantages = [
  'Позиционирование, контент и каналы связаны с целями бизнеса.',
  'Согласованы действия участников и нет дублирования задач.',
  'Решения опираются на общую логику продвижения.',
  'Маркетинговая команда отвечает за систему и координацию.',
  'Аналитика помогает корректировать работу, а не просто фиксировать публикации.',
]
const relatedServices = [
  { title: 'Контент-маркетинг', href: '/services/kontent-marketing-i-socseti/' },
  { title: 'Создание сайтов', href: '/services/sozdanie-sajtov/' },
  { title: 'Автоматизация и чат-боты', href: '/services/avtomatizaciya-i-chat-boty/' },
  { title: 'SEO-продвижение', href: '/services/seo-prodvizhenie/' },
  { title: 'Интернет-реклама', href: '/services/internet-reklama/' },
  { title: 'Другие услуги для бизнеса', href: '/services/' },
]
const faq = [
  { q: 'Что такое комплексный маркетинг для бизнеса?', a: 'Это работа над продвижением как единой системой: от понимания аудитории и позиционирования до контента, каналов привлечения, обработки обращений и оценки результатов.' },
  { q: 'Что входит в стоимость 125 000 ₽?', a: 'В базовый пакет входят анализ бизнеса и конкурентов, маркетинговые приоритеты, контентная логика, ведение одной социальной сети, проработка воронки и регулярная оценка результатов. Подробный состав согласуем до старта.' },
  { q: 'Сколько длится минимальный срок сотрудничества?', a: 'Минимальный срок — три месяца. Этого времени достаточно, чтобы изучить ситуацию, согласовать систему, запустить работу и сделать первые корректировки по данным.' },
  { q: 'Входит ли рекламный бюджет в стоимость?', a: 'Нет. Работа специалиста стоит 125 000 ₽ в месяц. Бюджет на размещение рекламы оплачивается отдельно и согласуется с вами.' },
  { q: 'Когда появятся первые результаты?', a: 'Срок зависит от исходного состояния сайта, предложения, каналов и обработки заявок. Сначала фиксируем базовые показатели и точки роста, затем оцениваем динамику по согласованным метрикам.' },
  { q: 'Кто создаёт контент?', a: 'Планирование и подготовка материалов входят в согласованный объём работ. Фото- и видеопроизводство, требующее отдельной команды или аренды, обсуждается отдельно.' },
  { q: 'Подойдёт ли услуга небольшому бизнесу?', a: 'Формат подходит бизнесу, которому нужна регулярная работа с продвижением и который готов участвовать в согласовании, обработке обращений и оценке результатов.' },
  { q: 'Можно ли заказать только ведение социальных сетей?', a: 'Да. Для отдельной задачи есть услуга контент-маркетинга и ведения соцсетей. Комплексный формат объединяет несколько направлений общей стратегией.' },
  { q: 'Кто будет работать над продвижением?', a: 'Работу ведёт Артём Селифанов. При необходимости подключаются специалисты по отдельным задачам и заранее согласованным работам.' },
  { q: 'Как проходит взаимодействие?', a: 'Согласуем задачи и приоритеты, поддерживаем связь в рабочих каналах, регулярно обсуждаем ход работ и смотрим показатели.' },
]
const description = 'Нужно связать продвижение в единую систему? Стратегия, контент, сайт, реклама, воронки и аналитика для роста бизнеса. Комплексный маркетинг — 125 000 ₽ в месяц.'
useSeoMeta({
  title: 'Комплексный маркетинг для бизнеса — 125 000 ₽/мес | Артём Селифанов',
  description,
  ogTitle: 'Комплексный маркетинг для роста бизнеса | Артём Селифанов',
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogUrl: `${siteUrl}${pageSlug}`,
  ogImage: `${siteUrl}/reference/openGraph/opengraph_index.webp`,
  twitterCard: 'summary_large_image',
  twitterTitle: 'Комплексный маркетинг для роста бизнеса | Артём Селифанов',
  twitterDescription: description,
  twitterImage: `${siteUrl}/reference/openGraph/opengraph_index.webp`,
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}${pageSlug}` }],
  script: [
    { key: 'services-service-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${siteUrl}${pageSlug}#service`, name: 'Комплексный маркетинг для бизнеса', description, url: `${siteUrl}${pageSlug}`, serviceType: ['Комплексный маркетинг', 'Контент-маркетинг', 'Стратегия продвижения', 'Реклама и аналитика'], provider: { '@id': `${siteUrl}/#person` }, areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU', offers: { '@type': 'Offer', price: '125000', priceCurrency: 'RUB', url: `${siteUrl}${pageSlug}`, availability: 'https://schema.org/InStock' } }) },
    { key: 'complex-faq-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) },
  ],
})
</script>
<template>
  <div class="editorial">
    <SiteHeader />
    <main>
      <section class="screen hero">
        <div class="hero-copy">
          <div class="sec-label">КОМПЛЕКСНЫЙ МАРКЕТИНГ ДЛЯ БИЗНЕСА // ГЛАВНАЯ УСЛУГА</div>
          <h1>КОМПЛЕКСНЫЙ<br>МАРКЕТИНГ ДЛЯ<br>РОСТА БИЗНЕСА.</h1>
          <p class="lead">Выстраиваю систему продвижения, которая объединяет стратегию, контент, социальные сети, воронки и цифровые инструменты. Помогаю бизнесу привлекать клиентов и развиваться последовательно, а не за счёт разрозненных маркетинговых действий.</p>
          <p class="hero-emphasis">От позиционирования и контента до привлечения обращений — маркетинг работает как единая система.</p>
          <p class="hero-price"><span class="hero-price-label">Комплексное сопровождение</span><strong>125 000 ₽ <small>/ месяц</small></strong><span class="hero-price-note">Стратегия, контент и развитие каналов бизнеса</span></p>
          <div class="hero-actions"><a class="black-btn" :href="tg" @click="contactClick('telegram')">Обсудить развитие бизнеса — Telegram →</a><a class="line-btn" :href="max" @click="contactClick('max')">Написать в MAX →</a></div>
          <div class="hero-contacts">Telegram: <a :href="tg">t.me/artemselifanov</a><span>•</span> MAX: <a :href="max">Написать в MAX</a></div>
        </div>
        <div class="hero-diagram" aria-label="Система маркетинга: стратегия, контент и коммуникации, социальные сети, автоматизация и аналитика">
          <div class="diagram-center">СИСТЕМА МАРКЕТИНГА</div>
          <div class="diagram-node node-top">Стратегия и<br>позиционирование</div><div class="diagram-node node-left">Контент и<br>коммуникации</div><div class="diagram-node node-right">Социальные сети</div><div class="diagram-node node-bottom">Автоматизация и<br>чат-боты</div>
          <span class="connector connector-top">↕</span><span class="connector connector-left">↔</span><span class="connector connector-right">↔</span><span class="connector connector-bottom">↕</span>
        </div>
      </section>

      <section class="screen problem-section">
        <div class="sec-label">01 // СИСТЕМНЫЙ МАРКЕТИНГ</div><h2>Маркетинг должен приводить бизнес к росту.</h2>
        <div class="problem-layout"><div><p class="section-intro">Рост зависит не от количества маркетинговых действий, а от того, насколько слаженно они работают на общую цель.</p><div class="mini-diagrams"><div class="mini-diagram scattered"><span>сайт</span><span>реклама</span><span>контент</span><span>соцсети</span><span>заявки</span><small>Разрозненные инструменты</small></div><div class="mini-diagram connected"><span>СТРАТЕГИЯ</span><span>КАНАЛЫ</span><span>КЛИЕНТЫ</span><span>АНАЛИТИКА</span><small>Единая система продвижения</small></div></div></div><ul class="problem-list"><li>Команда ведёт социальные сети, но не получает стабильного потока обращений.</li><li>Реклама привлекает внимание, однако не превращает его в продажи.</li><li>Сайт существует отдельно от остальных каналов продвижения.</li><li>Потенциальные клиенты не понимают, чем компания отличается от конкурентов.</li><li>Контент публикуется нерегулярно или не связан с коммерческими задачами.</li><li>Маркетинговые инструменты используются без общей стратегии.</li><li>Предприниматель вынужден координировать множество отдельных подрядчиков.</li></ul></div>
      </section>

      <section class="screen system-section"><div class="sec-label">КОНЦЕПЦИЯ И ОПЫТ</div><h2>Не отдельные инструменты.<br>Единая система развития бизнеса.</h2><div class="system-grid"><article v-for="(c, i) in systemCards" :key="c.title" class="sys-card"><span class="sys-num">0{{ i + 1 }}</span><h3>{{ c.title }}</h3><p>{{ c.desc }}</p></article></div></section>

      <section class="screen directions-section"><div class="sec-label">СОСТАВ СОПРОВОЖДЕНИЯ // БАЗОВЫЙ ПАКЕТ</div><h2>Все ключевые направления продвижения — в одной системе.</h2><div class="dir-grid"><article v-for="(d, i) in directions" :key="d.title" class="dir-col"><h3>{{ d.title }}</h3><ul><li v-for="item in d.items" :key="item">— {{ item }}</li></ul></article></div><p class="fine-note">Базовый пакет включает согласованный объём работ. Дополнительные задачи обсуждаются отдельно и включаются в план по согласованию.</p></section>

      <section class="screen fit-section"><div class="sec-label">ЦЕЛЕВОЙ СЕГМЕНТ // ГОТОВНОСТЬ К РОСТУ</div><h2>Когда бизнес готов расти системно.</h2><div class="fit-grid"><p v-for="item in fitItems" :key="item">{{ item }}</p></div><p class="fine-note">Услуга ориентирована на малый и средний бизнес, предпринимателей и компании, которым необходимо системное продвижение.</p></section>

      <section class="screen process-section"><div class="sec-label">ЭТАПЫ СОТРУДНИЧЕСТВА // ЛОГИКА ПРОЦЕССА</div><h2>От понимания бизнеса до системного продвижения.</h2><div class="process-line"><article v-for="(step, i) in process" :key="step.title"><span class="process-dot"></span><b>{{ step.title }}</b><p>{{ step.text }}</p></article></div><p class="fine-note">Продолжительность этапов и формат взаимодействия определяются индивидуально по задаче компании.</p></section>

      <section class="screen price-section"><div class="sec-label">УСЛОВИЯ И СОСТАВ УСЛУГИ</div><h2>Прозрачный состав услуги без скрытых условий.</h2><div class="price-large"><span>Стоимость сопровождения</span><strong>125 000 ₽ <small>/ месяц</small></strong></div><div class="price-columns"><article><h3>В базовую стоимость входит</h3><ul><li v-for="item in included" :key="item">{{ item }}</li></ul></article><article><h3>Оплачивается отдельно / не входит</h3><ul><li v-for="item in notIncluded" :key="item">{{ item }}</li></ul><p class="fine-note">Рекламный бюджет и работы сторонних специалистов согласуются отдельно.</p></article></div></section>

      <section class="screen effectiveness-section"><div class="sec-label">ОЦЕНКА ЭФФЕКТИВНОСТИ</div><h2>Оцениваем не активность ради активности, а движение к бизнес-целям.</h2><div class="effectiveness-grid"><article v-for="item in effectiveness" :key="item.title"><h3>• {{ item.title }}</h3><p>{{ item.text }}</p></article></div><p class="fine-note">Конкретные KPI определяются с учётом задач бизнеса и доступных данных. Комплексный маркетинг не гарантирует автоматического роста продаж.</p></section>

      <section class="screen benefits-section"><div class="sec-label">ПРЕИМУЩЕСТВА ПОДХОДА</div><h2>Когда продвижение объединено общей логикой.</h2><ul class="benefit-list"><li v-for="item in advantages" :key="item">{{ item }}</li></ul><p class="fine-note">Артём отвечает за согласованный маркетинговый подход и реализацию включённых в услугу направлений.</p></section>

      <section class="screen about-section"><div class="sec-label">ОБО МНЕ // АРТЁМ СЕЛИФАНОВ</div><h2>Маркетинг должен опираться на понимание бизнеса.</h2><div class="about-grid"><div><b class="audience-number">55 000+</b><h3>совокупная аудитория собственных страниц, сообществ и каналов</h3><ul><li>ВКонтакте — 11 000 подписчиков (охват 2,5 млн)</li><li>TenChat — 6 000 подписчиков</li><li>Сетка — сообщество «Нескучный Нетворкинг» (34 000 участников)</li></ul></div><div><h3>Артём Селифанов — маркетолог</h3><ul><li>Более шести лет работы в системе поддержки предпринимательства.</li><li>С 2021 года — бизнес-миссии и работа с компаниями.</li><li>Помогаю соединить позиционирование, каналы, контент и аналитику в одну систему.</li><li>Практически участвую в построении и координации продвижения.</li></ul></div></div></section>

      <section class="screen related-section"><div class="sec-label">СВЯЗАННЫЕ УСЛУГИ</div><h2>Маркетинг можно усиливать дополнительными инструментами.</h2><div class="related-grid"><a v-for="service in relatedServices" :key="service.href" :href="service.href" @click="trackClick('click_service_related', { from_slug: pageSlug, to: service.href })"><b>{{ service.title }}</b><span>Перейти к услуге →</span></a></div></section>

      <section class="screen faq-section"><div class="sec-label">ЧАСТЫЕ ВОПРОСЫ // FAQ</div><h2>Частые вопросы о комплексном маркетинге.</h2><div class="faq-list"><article v-for="(f, i) in faq" :key="f.q" class="faq-item"><button class="faq-q" type="button" :aria-expanded="openFaq === i" @click="openFaq = openFaq === i ? -1 : i"><span>{{ f.q }}</span><span class="faq-toggle">{{ openFaq === i ? '−' : '+' }}</span></button><p v-if="openFaq === i" class="faq-a">{{ f.a }}</p></article></div></section>

      <section class="screen final-cta"><h2>Готовы системно развивать свой бизнес?</h2><p>Расскажите о компании и задачах. Обсудим, какие инструменты помогут выстроить продвижение, привлечь потенциальных клиентов и превратить маркетинг в работающую систему.</p><div class="hero-actions"><a class="black-btn" :href="tg" @click="contactClick('telegram')">Обсудить развитие бизнеса — Telegram →</a><a class="line-btn" :href="max" @click="contactClick('max')">Написать в MAX →</a></div><div class="hero-contacts">Telegram: <a :href="tg">t.me/artemselifanov</a><span>•</span> MAX: <a :href="max">Написать в MAX</a></div></section>
    </main>
    <SiteFooter />
  </div>
</template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.header,.screen,.footer{max-width:1180px;margin-left:auto;margin-right:auto;box-sizing:border-box}
.header{height:68px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:24px;font-size:12px}
.brand{font-size:12px;font-weight:800;color:inherit;text-decoration:none;line-height:1.4;max-width:270px}.brand span{display:block;color:#666;font-weight:500}
.nav{display:flex;gap:25px}.nav a{color:inherit;text-decoration:none}.nav a:hover,.related-grid a:hover{ text-decoration:underline;text-underline-offset:4px }
.header-right{display:flex;align-items:center;gap:16px}.route{font-size:11px;color:#666;text-align:right;line-height:1.5}.talk-btn{border:1px solid var(--ink);color:var(--ink);padding:9px 13px;text-decoration:none;font-weight:700;font-size:12px;white-space:nowrap}
.screen{padding:58px 0;border-top:1px solid var(--line)}.screen.hero{border-top:0;min-height:460px;display:grid;grid-template-columns:1.15fr .85fr;gap:36px;align-items:center;padding-top:58px;padding-bottom:62px}
.sec-label{font-size:12px;color:#666;margin-bottom:16px;letter-spacing:.02em}.screen h1{font-size:82px;line-height:.98;letter-spacing:-.065em;margin:0 0 24px;font-weight:800}.screen h2{font-size:52px;line-height:1.12;letter-spacing:-.045em;margin:0 0 28px;font-weight:800}.screen h3{font-size:16px;line-height:1.4;margin:0 0 12px}
.lead{font-size:17px;line-height:1.5;max-width:600px;margin:0 0 14px}.hero-emphasis{font-size:15px;line-height:1.45;font-weight:700;max-width:560px;margin:0 0 16px}.hero-price{display:flex;flex-direction:column;gap:4px;font-size:14px;margin:0 0 15px}.hero-price span{font-size:13px;color:#555}.hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:2px;padding:10px 14px;text-decoration:none;color:inherit;font-size:14px;font-weight:700}.black-btn{background:var(--ink);color:white}.line-btn{background:#fff}.hero-contacts{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:14px;font-size:12px;color:#666}.hero-contacts a{color:inherit;text-decoration:none}.hero-contacts a:hover{text-decoration:underline}
.hero-diagram{height:300px;position:relative;display:grid;place-items:center}.diagram-center,.diagram-node{position:absolute;background:#fff;border:1px solid #222;text-align:center;padding:14px;font-size:14px;line-height:1.4}.diagram-center{width:150px;font-weight:800}.diagram-node{min-width:142px}.node-top{top:12px;left:50%;transform:translateX(-50%)}.node-bottom{bottom:12px;left:50%;transform:translateX(-50%)}.node-left{left:0;top:50%;transform:translateY(-50%)}.node-right{right:0;top:50%;transform:translateY(-50%)}.connector{position:absolute;font-size:20px;line-height:1;color:#333;pointer-events:none}.connector-top{top:78px}.connector-bottom{bottom:78px}.connector-left{left:calc(50% - 88px);top:calc(50% - 11px)}.connector-right{left:calc(50% + 88px);top:calc(50% - 11px)}
.problem-layout{display:grid;grid-template-columns:1fr 1fr;gap:44px;align-items:start}.section-intro{font-size:17px;line-height:1.55;margin:0 0 22px}.problem-list{list-style:none;padding:0;margin:0}.problem-list li{font-size:15px;line-height:1.55;padding:13px 0;border-bottom:1px solid var(--line)}.mini-diagrams{display:grid;grid-template-columns:1fr 1fr;gap:16px}.mini-diagram{min-height:168px;height:auto;box-sizing:border-box;border:1px solid var(--line);position:relative;display:flex;align-content:center;align-items:center;justify-content:center;gap:10px 9px;flex-wrap:wrap;padding:18px 12px 42px}.mini-diagram span{box-sizing:border-box;border:1px solid #aaa;padding:8px 10px;font-size:12px;line-height:1.25;white-space:nowrap}.mini-diagram.connected span{border-color:#555}.mini-diagram small{position:absolute;left:10px;right:10px;bottom:11px;text-align:center;font-size:12px;line-height:1.3;color:#555;background:#fff}
.system-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:26px}.sys-card{min-width:0}.sys-num{display:block;font-size:12px;color:#777;margin-bottom:16px}.sys-card h3{font-size:15px;margin-bottom:12px}.sys-card p,.dir-col li,.effectiveness-grid p{font-size:14px;line-height:1.6;color:#444;margin:0}.dir-grid{display:grid;grid-template-columns:repeat(3,1fr);column-gap:30px}.dir-col{padding:22px 0;border-bottom:1px solid var(--line)}.dir-col h3{font-size:15px}.dir-col ul,.price-columns ul,.about-grid ul{list-style:none;padding:0;margin:0}.dir-col li{margin:5px 0}.fine-note{font-size:13px;line-height:1.6;color:#666;margin:20px 0 0}.fit-section{background:#fafafa;padding-left:28px;padding-right:28px}.fit-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px 26px}.fit-grid p{font-size:14px;line-height:1.6;margin:0;padding-left:11px;position:relative}.fit-grid p:before{content:'•';position:absolute;left:0}
.process-line{display:grid;grid-template-columns:repeat(5,1fr);gap:26px;position:relative;padding-top:24px}.process-line:before{content:'';position:absolute;left:0;right:0;top:5px;border-top:1px solid #999}.process-line article{position:relative}.process-dot{position:absolute;top:-24px;left:0;width:8px;height:8px;background:#fff;border:1px solid #555}.process-line b{display:block;font-size:14px;margin-bottom:10px}.process-line p{font-size:14px;line-height:1.6;margin:0;color:#444}.price-large{font-size:39px;font-weight:800;letter-spacing:-.05em;padding:8px 0 22px;border-bottom:1px solid var(--line)}.price-columns{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding-top:24px}.price-columns article+article{border-left:1px solid var(--line);padding-left:32px}.price-columns h3{text-transform:uppercase;font-size:12px;margin-bottom:14px}.price-columns li{font-size:14px;line-height:1.6;margin:6px 0;padding-left:9px;position:relative}.price-columns li:before{content:'•';position:absolute;left:0}.effectiveness-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}.effectiveness-grid h3{font-size:14px;margin-bottom:10px}.benefit-list{list-style:none;margin:0;padding:0}.benefit-list li{font-size:15px;line-height:1.6;padding:6px 0}.benefit-list li:before{content:'—';margin-right:8px}
.about-section{background:#fafafa;padding-left:28px;padding-right:28px}.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:44px}.audience-number{display:block;font-size:52px;line-height:1;letter-spacing:-.06em}.about-grid h3{margin:10px 0 14px;font-size:15px}.about-grid li{font-size:14px;line-height:1.6;margin:6px 0}.related-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px}.related-grid a{display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--line);padding:17px 0;color:inherit;text-decoration:none}.related-grid b{font-size:15px}.related-grid span{font-size:12px;color:#666}.faq-list{margin-top:8px}.faq-item{border-bottom:1px solid var(--line)}.faq-q{width:100%;display:flex;justify-content:space-between;gap:18px;background:none;border:0;padding:13px 0;font:inherit;font-size:15px;text-align:left;cursor:pointer;color:var(--ink)}.faq-toggle{font-size:16px;font-weight:400}.faq-a{font-size:14px;line-height:1.6;color:#444;margin:0 25px 15px 0;max-width:750px}.final-cta{padding:50px 0 58px}.final-cta h2{margin-bottom:16px}.final-cta>p{font-size:15px;line-height:1.6;max-width:650px;margin:0}.footer{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px 24px;border-top:1px solid var(--line);padding:18px 0 25px;font-size:11px;color:#666}.footer a{color:inherit;text-decoration:none}.footer a:hover{color:#111}
@media(max-width:900px){.nav,.route{display:none}.header{padding-left:18px;padding-right:18px}.header-right{margin-left:auto}}
@media(max-width:800px){.screen,.footer{margin-left:18px;margin-right:18px}.screen{padding-top:42px;padding-bottom:44px}.screen.hero{grid-template-columns:1fr;gap:8px;min-height:0;padding-top:38px}.screen h1{font-size:50px}.screen h2{font-size:34px;margin-bottom:22px}.hero-diagram{height:230px;max-width:500px;width:100%;margin:0 auto}.diagram-node{font-size:12px;min-width:110px;padding:9px}.system-grid{grid-template-columns:repeat(2,1fr);gap:28px 22px}.problem-layout{grid-template-columns:1fr;gap:28px}.fit-grid{grid-template-columns:repeat(2,1fr)}.process-line{grid-template-columns:1fr;gap:22px;padding:0 0 0 20px}.process-line:before{left:4px;right:auto;top:0;bottom:0;border-top:0;border-left:1px solid #999}.process-line article{padding-left:2px}.process-dot{top:2px;left:-20px}.effectiveness-grid{grid-template-columns:repeat(2,1fr);gap:24px}.dir-grid{grid-template-columns:repeat(2,1fr)}.price-columns{gap:22px}.price-columns article+article{padding-left:22px}.related-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:520px){.brand{font-size:9px;max-width:180px}.talk-btn{font-size:9px;padding:8px}.screen h1{font-size:42px}.screen h2{font-size:30px}.hero-diagram{height:200px}.diagram-center{width:120px;font-size:12px}.diagram-node{min-width:94px;font-size:11px;padding:7px}.node-left{left:0}.node-right{right:0}.connector-left,.connector-right{display:none}.system-grid,.dir-grid,.fit-grid,.effectiveness-grid,.price-columns,.about-grid,.related-grid{grid-template-columns:1fr}.price-columns article+article{border-left:0;border-top:1px solid var(--line);padding:18px 0 0}.price-large{font-size:33px}.mini-diagrams{grid-template-columns:1fr 1fr;gap:10px}.mini-diagram{min-height:158px;padding-left:8px;padding-right:8px}.mini-diagram span{font-size:11px;padding:7px 8px}.mini-diagram small{font-size:11px}.fit-section,.about-section{padding-left:18px;padding-right:18px}.hero-actions{flex-direction:column;align-items:stretch}.hero-actions a{text-align:center}.footer{flex-direction:column}}
</style>
