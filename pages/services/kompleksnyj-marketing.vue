<script setup>
import { ref } from 'vue'
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const pageSlug = '/services/kompleksnyj-marketing/'
const openFaq = ref(-1)
const systemCards = [
  { num: '01', title: 'Стратегия и позиционирование', desc: 'Анализ бизнеса, рынка и конкурентов, УТП, карта пути клиента.' },
  { num: '02', title: 'Контент и коммуникации', desc: 'Контент-стратегия, публикации, материалы под задачи бизнеса.' },
  { num: '03', title: 'Социальные сети', desc: 'Ведение одной соцсети, упаковка сообщества, контент-план.' },
  { num: '04', title: 'Брендирование и идентичность', desc: 'Визуальный стиль, оформление каналов и площадок.' },
  { num: '05', title: 'Автоматизация', desc: 'Чат-бот, воронка привлечения, автоответы и квалификация.' },
  { num: '06', title: 'Аналитика', desc: 'Отчётность, CRM, стоимость лида, сквозная аналитика.' },
]
const directions = [
  { num: '01', title: 'Анализ бизнеса и конкурентов', items: ['Изучение ниши и целевой аудитории', 'Аудит текущих каналов и точек конверсии', 'Карта пути клиента'] },
  { num: '02', title: 'Позиционирование и УТП', items: ['Формулировка ценности продукта', 'Отличие от конкурентов', 'Публичная позиционировка'] },
  { num: '03', title: 'Контент-стратегия', items: ['План публикаций под задачи бизнеса', 'Статьи, посты и материалы', 'Регулярный целевой контент'] },
  { num: '04', title: 'Ведение социальной сети', items: ['Одна соцсеть под ключ', 'Упаковка и оформление', 'Публикации по контент-плану'] },
  { num: '05', title: 'Чат-бот и автоматизация', items: ['Автоответы и квалификация', 'Воронка привлечения', 'Интеграция с CRM'] },
  { num: '06', title: 'Реклама и трафик', items: ['Настройка рекламных кампаний', 'Целевой трафик на сайт и соцсети', 'Оптимизация бюджета'] },
  { num: '07', title: 'Аналитика и отчётность', items: ['Стоимость лида и конверсия', 'Дашборд в реальном времени', 'Созвоны каждые 2 недели'] },
]
const ready = [
  'Компания хочет расти системно, а не разово',
  'Есть понимание целевой аудитории и продукта',
  'Готовность к еженедельному взаимодействию',
  'Бюджет на рекламные площадки оплачивается отдельно'
]
const faq = [
  { q: 'Как быстро появятся первые результаты?', a: 'Первые изменения в заявках обычно видны в течение первого месяца после запуска системы: сначала настраиваем аналитику и точки конверсии, затем запускаем контент и рекламу. Устойчивый эффект даёт комплексная работа от 3 месяцев.' },
  { q: 'Кто занимается созданием контента?', a: 'Контент-маркетинг и ведение одной социальной сети уже входят в услугу: статьи, публикации и материалы под задачи вашего бизнеса. Профессиональное фото- и видеопроизводство оплачивается отдельно или по согласованию.' },
  { q: 'Входит ли рекламный бюджет в стоимость?', a: 'Нет. 125 000 ₽/месяц — это стоимость работы по системе продвижения. Рекламные бюджеты на площадках оплачиваются отдельно по согласованию и не включаются в базовую стоимость.' },
  { q: 'Какой минимальный срок сотрудничества?', a: 'От 3 месяцев. За это время мы успеваем провести анализ, выстроить стратегию и воронку, запустить рекламу и контент и скорректировать систему по данным аналитики.' },
  { q: 'Как мы будем отслеживать результаты?', a: 'Прозрачная отчётность по каждому каналу: созвоны каждые 2 недели и дашборд в реальном времени — вы видите стоимость лида, конверсию и результат по каждому инструменту.' },
]
useHead({
  title: 'Комплексный маркетинг для роста бизнеса — 125 000 ₽/месяц | Артём Селифанов',
  description: 'Комплексный маркетинг под ключ: анализ бизнеса, стратегия и позиционирование, контент-маркетинг, работа с сайтом и точками конверсии, реклама и аналитика. От 3 месяцев.',
  link: [{ rel: 'canonical', href: `${siteUrl}/services/kompleksnyj-marketing/` }],
  script: [
    { key: 'services-service-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${siteUrl}/services/kompleksnyj-marketing/#service`, name: 'Комплексный маркетинг для бизнеса — 125 000 ₽/месяц', description: 'Комплексный маркетинг под ключ: анализ бизнеса, стратегия и позиционирование, контент-маркетинг, работа с сайтом и точками конверсии, реклама и аналитика. От 3 месяцев.', url: `${siteUrl}/services/kompleksnyj-marketing/`, serviceType: ['Комплексный маркетинг', 'Контент-маркетинг', 'Позиционирование бренда', 'Реклама и аналитика'], provider: { '@id': `${siteUrl}/#person` }, areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU', offers: { '@type': 'Offer', price: '125000', priceCurrency: 'RUB', url: `${siteUrl}/services/kompleksnyj-marketing/`, availability: 'https://schema.org/InStock' } }) },
    { key: 'complex-faq-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }
  ]
})
</script>
<template>
  <div class="editorial">
    <header class="header">
      <a class="brand" href="/">АРТЁМ СЕЛИФАНОВ /<br>МАРКЕТИНГОВЫЙ КОНСУЛЬТАНТ<span>› СИСТЕМНЫЙ МАРКЕТИНГ</span></a>
      <nav class="nav"><a href="/">Главная</a><a href="/services/">Услуги</a><a href="/main2/#cases">Кейсы</a><a href="/main2/#contacts">Контакты</a></nav>
      <div class="header-right"><span class="route">ROUTE:<br>/services/kompleksnyj-marketing</span><a class="talk-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">[ СВЯЗАТЬСЯ › ]</a></div>
    </header>
    <main>
      <section class="screen hero">
        <div class="sec-label">01 // КОМПЛЕКСНЫЙ МАРКЕТИНГ</div>
        <h1>КОМПЛЕКСНЫЙ<br>МАРКЕТИНГ ДЛЯ<br>РОСТА БИЗНЕСА.</h1>
        <p class="lead">Выстраиваю систему онлайн-продвижения: от анализа и стратегии до контента, рекламы и привлечения клиентов. Одновременно работаем по всем ключевым направлениям — без разрозненных заказов и без потери бюджета.</p>
        <div class="price-box">
          <div class="price-tag">125 000 ₽ / месяц</div>
          <p class="price-note">Минимальный срок — от 3 месяцев. Полное погружение в проект.</p>
        </div>
        <div class="system-diagram">
          <div class="sys-center">СИСТЕМА<br>МАРКЕТИНГА</div>
          <div class="sys-node sys-top">Стратегия и<br>Позиционирование</div>
          <div class="sys-node sys-right">Контент-маркетинг</div>
          <div class="sys-node sys-bottom">Автоматизация в<br>чат-ботах</div>
          <div class="sys-node sys-left">Социальные<br>сети</div>
        </div>
        <div class="hero-actions">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсудить развитие бизнеса — Telegram →</a>
          <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: pageSlug })">Написать в MAX →</a>
        </div>
        <div class="hero-contacts">
          <span>Telegram: <a href="https://t.me/artemselifanov">t.me/artemselifanov</a></span>
          <span>MAX: <a href="https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk">max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk</a></span>
        </div>
      </section>

      <section class="screen">
        <div class="sec-label">02 // СИСТЕМА ПРОТИВ ИНСТРУМЕНТОВ</div>
        <h2>Маркетинг должен приводить бизнес к росту.</h2>
        <p class="lead">Когда маркетинг ведётся по разным заказам — социальные сети отдельно, реклама отдельно, сайт отдельно — бюджет рассеивается. Комплексный подход объединяет все каналы в одну систему с общей целью: заявки и договоры.</p>
        <ul class="dash-list">
          <li>Компания ведёт социальные сети, но не приходит клиентов.</li>
          <li>Реклама оторвана от контента и сайта — бюджет уходит на клики, а не в заявки.</li>
          <li>Отсутствует чёткое позиционирование — бизнес не выделяется на фоне конкурентов.</li>
          <li>Неясен возврат инвестиций (ROI) — нет сквозной аналитики и понимания стоимости лида.</li>
        </ul>
        <div class="diagram-row">
          <div class="diagram-col">
            <h3>Регулярные инструменты</h3>
            <ul class="dash-list">
              <li>Посты в соцсетях без системы</li>
              <li>Рекламные кампании по отдельности</li>
              <li>Контент без воронки продаж</li>
            </ul>
          </div>
          <div class="diagram-col diagram-col-arrow">→</div>
          <div class="diagram-col">
            <h3>Единая система продажности</h3>
            <ul class="dash-list">
              <li>Стратегия → контент → соцсеть → трафик → бот → аналитика</li>
              <li>Общая цель: заявки и договоры</li>
              <li>Прозрачная отчётность по каждому каналу</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="screen">
        <div class="sec-label">03 // ЧТО ВХОДИТ В СИСТЕМУ</div>
        <h2>Не отдельные инструменты. Единая система развития бизнеса.</h2>
        <div class="system-grid">
          <article v-for="(c, i) in systemCards" :key="i" class="sys-card">
            <span class="sys-num">{{ c.num }}</span>
            <h3>{{ c.title }}</h3>
            <p>{{ c.desc }}</p>
          </article>
        </div>
      </section>

      <section class="screen">
        <div class="sec-label">04 // КЛЮЧЕВЫЕ НАПРАВЛЕНИЯ</div>
        <h2>Все ключевые направления продвижения — в одной системе.</h2>
        <div class="dir-cols">
          <div v-for="(d, i) in directions" :key="i" class="dir-col">
            <span class="dir-num">{{ d.num }}</span>
            <h4>{{ d.title }}</h4>
            <ul class="dir-items">
              <li v-for="(it, j) in d.items" :key="j">• {{ it }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="screen">
        <div class="sec-label">05 // КОГДА БИЗНЕС ГОТОВ</div>
        <h2>Когда бизнес готов расти системно.</h2>
        <ul class="dash-list">
          <li v-for="(r, i) in ready" :key="i">• {{ r }}</li>
        </ul>
        <div class="system-note">Комплексный маркетинг подходит бизнесам, которым нужно выстроить стабильный поток клиентов, а не разовые акции.</div>
      </section>

      <section class="screen">
        <div class="sec-label">06 // ЧАСТЫЕ ВОПРОСЫ</div>
        <h2>Обсудим точки роста вашего бизнеса?</h2>
        <div class="faq-list">
          <div v-for="(f, i) in faq" :key="f.q" class="faq-item">
            <button class="faq-q" type="button" @click="openFaq = openFaq === i ? -1 : i">
              <span>0{{ i + 1 }} / {{ f.q }}</span>
              <span class="faq-toggle">{{ openFaq === i ? '−' : '+' }}</span>
            </button>
            <p v-if="openFaq === i" class="faq-a">{{ f.a }}</p>
          </div>
        </div>
        <div class="faq-cta">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсучить развитие бизнеса — Telegram →</a>
          <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: pageSlug })">Написать в MAX →</a>
        </div>
      </section>

      <section class="screen black-bar">
        <p class="black-text">Комплексный маркетинг — это не забыть запустить рекламу и не опубликовать ради активности. Это пошаговая работа над ростом бизнеса от позиционирования и анализа до регулярного привлечения клиентов и финансового результата.</p>
        <p class="black-note">6 этапов работы — цели → стратегия → трафик и контент → воронка → отчёты → финансовый результат.</p>
        <div class="black-actions">
          <a class="black-btn-outline" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсучить развитие бизнеса — Telegram →</a>
          <a class="black-btn-outline" :href="max" @click="trackClick('click_max', { from_slug: pageSlug })">Написать в MAX →</a>
        </div>
      </section>
    </main>
    <footer class="footer">
      <span>© 2026 АРТЁМ СЕЛИФАНОВ • МАРКЕТИНГ И ЦИФРОВОЕ РАЗВИТИЕ БИЗНЕСА</span>
      <span><a href="/privacy/">Политика конфиденциальности</a> • <a href="/offer/">Условия оказания услуг</a> • ОГРНИП 318100100018542</span>
    </footer>
  </div>
</template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;--accent:#2457ff;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.header{max-width:1180px;margin:auto;position:relative;height:72px;border-bottom:2px solid var(--ink);display:flex;align-items:center;justify-content:space-between;gap:24px;font-size:12px}
.brand{font-weight:800;color:inherit;text-decoration:none;line-height:1.4}
.brand span{display:block;font-weight:400;color:#666}
.nav{display:flex;gap:26px}
.nav a{color:inherit;text-decoration:none}
.nav a:hover{color:var(--accent)}
.header-right{display:flex;align-items:center;gap:18px}
.route{font-size:10px;color:#666;text-align:right;line-height:1.5}
.talk-btn{border:1px solid var(--ink);color:var(--ink);padding:9px 14px;text-decoration:none;font-weight:700;font-size:11px;white-space:nowrap}
.screen{max-width:1180px;margin:auto;position:relative;padding:42px 0;border-top:1px solid var(--line);box-sizing:border-box}
.screen.hero{border-top:0}
.sec-label{font-size:11px;color:#666;margin-bottom:16px}
.screen h1{font-size:64px;line-height:1.02;letter-spacing:-.07em;margin:0 0 22px;font-weight:800}
.lead{font-size:17px;line-height:1.45;max-width:640px;margin:0 0 26px}
.price-box{display:flex;flex-direction:column;gap:10px;margin:30px 0}
.price-tag{font-size:42px;font-weight:800;line-height:1}
.price-note{font-size:13px;color:var(--muted);max-width:400px}
.system-diagram{display:grid;grid-template-columns:220px 1fr 220px;align-items:center;gap:24px;margin:40px 0;position:relative}
.sys-center{grid-column:2;text-align:center;font-size:22px;font-weight:800;letter-spacing:-.02em;line-height:1.2}
.sys-node{border:1px solid var(--ink);padding:14px 16px;text-align:center;font-size:13px;font-weight:600;line-height:1.35}
.sys-top{grid-column:2}
.sys-right{grid-column:3;align-self:center}
.sys-bottom{grid-column:2;align-self:end}
.sys-left{grid-column:1;align-self:center}
.hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:24px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px;font-weight:700}
.black-btn{background:var(--ink);color:#fff}
.line-btn{border-color:#fff;color:#fff}
.hero-contacts{margin-top:26px;font-size:12px;color:var(--muted)}
.hero-contacts a{color:inherit;text-decoration:none}
.hero-contacts a:hover{color:var(--accent);text-decoration:underline}
.dash-list{list-style:none;padding:0;margin:22px 0 0}
.dash-list li{position:relative;padding-left:20px;margin-bottom:8px;font-size:14px;line-height:1.55;color:#333}
.dash-list li:before{content:'—';position:absolute;left:0;top:1px;color:var(--ink);font-weight:800}
.diagram-row{display:flex;align-items:center;gap:24px;margin-top:40px;flex-wrap:wrap}
.diagram-col{flex:1;min-width:260px}
.diagram-col-arrow{flex:none;font-size:34px;font-weight:800;color:var(--ink)}
.diagram-col h3{font-size:18px;font-weight:800;margin:0 0 10px}
.system-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.sys-card{border:1px solid var(--line);padding:24px;border-radius:4px;display:flex;flex-direction:column;gap:12px}
.sys-num{font-size:26px;font-weight:600;color:#999}
.sys-card h3{font-size:15px;font-weight:700;margin:0;line-height:1.3}
.sys-card p{font-size:13px;line-height:1.5;color:#333;margin:0}
.dir-cols{display:flex;gap:24px;flex-wrap:wrap;margin-top:24px}
.dir-col{flex:1;min-width:220px;border:1px solid var(--line);padding:20px;border-radius:4px}
.dir-num{font-size:20px;font-weight:600;color:#999;display:block;margin-bottom:10px}
.dir-col h4{font-size:15px;font-weight:700;margin:0 0 12px;line-height:1.3}
.dir-items{list-style:none;padding:0;margin:0;font-size:13px;line-height:1.5;color:#333}
.dir-items li{margin-bottom:6px}
.system-note{margin-top:24px;font-size:13px;color:var(--muted);max-width:600px}
.faq-list{margin-top:24px}
.faq-item{border-top:1px solid var(--line)}
.faq-item:last-child{border-bottom:1px solid var(--line)}
.faq-q{width:100%;display:flex;justify-content:space-between;gap:18px;background:none;border:0;padding:18px 0;font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer;color:var(--ink)}
.faq-toggle{font-size:18px;font-weight:400;flex:none}
.faq-a{font-size:14px;line-height:1.6;color:#333;margin:0 0 18px;max-width:760px}
.faq-cta{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
.black-bar{background:var(--ink);color:#fff;padding:48px 36px;margin-top:48px}
.black-text{font-size:16px;line-height:1.6;max-width:760px;margin:0 0 18px}
.black-note{font-size:13px;color:#aaa;margin:0 0 24px;max-width:600px}
.black-actions{display:flex;gap:14px;flex-wrap:wrap}
.black-btn-outline{border:1px solid #fff;color:#fff;border-radius:24px;padding:12px 22px;text-decoration:none;font-size:14px;font-weight:700}
.black-btn-outline:hover{background:rgba(255,255,255,.1)}
.footer{max-width:1180px;margin:auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px 24px;border-top:1px solid var(--line);padding:22px 0 30px;font-size:11px;color:#666}
.footer a{color:inherit;text-decoration:none}
.footer a:hover{color:var(--accent)}
@media(max-width:900px){.nav,.route{display:none}}
@media(max-width:800px){.header,.screen,.footer{margin-left:18px;margin-right:18px}.screen{padding-top:28px;padding-bottom:32px}.screen h1{font-size:38px}.price-tag{font-size:32px}.system-diagram{grid-template-columns:1fr;gap:16px}.sys-center{grid-column:1}.system-grid{grid-template-columns:1fr}.dir-col{min-width:100%}.diagram-row{flex-direction:column}}
</style>