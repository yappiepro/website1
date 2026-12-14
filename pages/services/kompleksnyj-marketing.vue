<script setup>
import { ref } from 'vue'
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const pageSlug = '/services/kompleksnyj-marketing/'
const problems = [
  { t: 'Социальные сети ведутся, но не приводят клиентов', d: 'Контент ради контента, нет конверсий' },
  { t: 'Реклама оторвана от контента и сайта', d: 'Бюджет уходит на клики, а не в заявки' },
  { t: 'Отсутствует чёткое позиционирование', d: 'Бизнес не выделяется на фоне конкурентов' },
  { t: 'Неясен возврат инвестиций (ROI)', d: 'Нет сквозной аналитики и понимания стоимости лида' },
]
const included = [
  { t: 'Анализ бизнеса, рынка и конкурентов', d: 'Анализ текущих каналов' },
  { t: 'Целевая аудитория и точки роста', d: 'Карта пути клиента' },
  { t: 'Позиционирование и УТП', d: 'Публичная формулировка ценности' },
  { t: 'Контент-стратегия', d: 'План публикаций под задачи бизнеса' },
  { t: 'Ведение одной социальной сети', d: 'Публикации по контент-плану' },
  { t: 'Упаковка сообщества', d: 'Оформление и структура сообщества' },
  { t: 'Воронка привлечения', d: 'Путь от первого клика до заявки' },
  { t: 'Чат-бот и автоматизация', d: 'Автоответы и квалификация обращений' },
  { t: 'Анализ и корректировка', d: 'Отчётность, CRM и стоимость лида' },
]
const steps = [
  { t: 'Знакомство', d: 'Обсуждаем бизнес, задачи и цели' },
  { t: 'Анализ', d: 'Изучаем текущий маркетинг, конкурентов и точки роста' },
  { t: 'Стратегия', d: 'Создаём единый план продвижения и воронку' },
  { t: 'Реализация', d: 'Запускаем систему, анализируем и улучшаем' },
]
const principles = ['Прозрачная аналитика каждого рубля', 'Выстроенная воронка привлечения', 'Регулярный целевой контент', 'Настроенный поток обращений']
const faq = [
  { q: 'Как быстро появятся первые результаты?', a: 'Первые изменения в заявках обычно видны в течение первого месяца после запуска системы: сначала настраиваем аналитику и точки конверсии, затем запускаем контент и рекламу. Устойчивый эффект даёт комплексная работа от 3 месяцев — это минимальный срок, за который система успевает пройти полный цикл оптимизации.' },
  { q: 'Кто занимается созданием контента?', a: 'Контент-маркетинг и ведение одной социальной сети уже входят в услугу: статьи, публикации и материалы под задачи вашего бизнеса. Профессиональное фото- и видеопроизводство оплачивается отдельно или по согласованию.' },
  { q: 'Входит ли рекламный бюджет в стоимость?', a: 'Нет. 125 000 ₽/месяц — это стоимость работы по системе продвижения. Рекламные бюджеты на площадках оплачиваются отдельно по согласованию и не включаются в базовую стоимость.' },
  { q: 'Какой минимальный срок сотрудничества?', a: 'От 3 месяцев. За это время мы успеваем провести анализ, выстроить стратегию и воронку, запустить рекламу и контент и скорректировать систему по данным аналитики.' },
  { q: 'Как мы будем отслеживать результаты?', a: 'Прозрачная отчётность по каждому каналу: созвоны каждые 2 недели и дашборд в реальном времени — вы видите стоимость лида, конверсию и результат по каждому инструменту.' },
]
const openFaq = ref(0)
useHead({ title: 'Комплексный маркетинг — 125 000 ₽/месяц | Артём Селифанов', link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/services/kompleksnyj-marketing/' }], script: [{ key: 'services-service-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${siteUrl}/services/kompleksnyj-marketing/#service`, name: 'Комплексный маркетинг для бизнеса — 125 000 ₽/месяц', description: 'Комплексный маркетинг под ключ: анализ бизнеса, стратегия и позиционирование, контент-маркетинг, работа с сайтом и точками конверсии, реклама и аналитика. От 3 месяцев.', url: `${siteUrl}/services/kompleksnyj-marketing/`, serviceType: ['Комплексный маркетинг', 'Контент-маркетинг', 'Позиционирование бренда', 'Реклама и аналитика'], provider: { '@id': `${siteUrl}/#person` }, areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU', offers: { '@type': 'Offer', price: '125000', priceCurrency: 'RUB', url: `${siteUrl}/services/kompleksnyj-marketing/`, availability: 'https://schema.org/InStock' } }) }, { key: 'complex-faq-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }] })
</script>
<template><div class="editorial">
  <header class="header">
    <a class="brand" href="/">АРТЁМ СЕЛИФАНОВ /<br>МАРКЕТИНГОВЫЙ КОНСУЛЬТАНТ<span>› СИСТЕМНЫЙ МАРКЕТИНГ</span></a>
    <nav class="nav"><a href="/">Главная</a><a href="/services/">Услуги</a><a href="/main2/#cases">Кейсы</a><a href="/main2/#contacts">Контакты</a></nav>
    <div class="header-right"><span class="route">ROUTE:<br>/services/kompleksnyj-marketing</span><a class="talk-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсудить проект →</a></div>
  </header>
  <main>
    <section class="screen hero">
      <div class="sec-label">01 // КЛЮЧЕВАЯ УСЛУГА — КОМПЛЕКСНЫЙ ПОДХОД</div>
      <h1>КОМПЛЕКСНЫЙ<br>МАРКЕТИНГ ДЛЯ<br>РОСТА БИЗНЕСА.</h1>
      <p class="lead">Выстраиваю систему онлайн-продвижения: от анализа и стратегии до контента, рекламы и привлечения клиентов.</p>
      <div class="price">125 000 ₽ / МЕСЯЦ</div>
      <p class="micro">Минимальный срок — от 3 месяцев • Полное погружение в проект</p>
      <div class="hero-row">
        <div class="actions">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсудить проект →</a>
          <a class="line-btn" :href="tg" @click="trackClick('click_telegram', { from_slug: pageSlug })">Написать в Telegram →</a>
        </div>
        <div class="chain"><span class="chip">СТРАТЕГИЯ</span><span>→</span><span class="chip">КОНТЕНТ</span><span>→</span><span class="chip">СОЦСЕТЬ</span><span>→</span><span class="chip">ТРАФИК</span><span>→</span><span class="chip">БОТ</span><span>→</span><span class="chip">АНАЛИТИКА</span></div>
      </div>
    </section>
    <section class="screen">
      <div class="split">
        <div><div class="sec-label">02 // ПРОБЛЕМАТИКА</div><h2>Продвижение не должно состоять из разрозненных действий.</h2></div>
        <div>
          <div class="problems">
            <div v-for="(p, i) in problems" :key="p.t" class="problem-card"><b>0{{ i + 1 }} //</b><strong>{{ p.t }}.</strong><span>{{ p.d }}</span></div>
          </div>
          <p class="statement">Я объединяю инструменты в единую систему.</p>
        </div>
      </div>
    </section>
    <section class="screen">
      <div class="split">
        <div><div class="sec-label">03 // СОСТАВ УСЛУГИ — 01–09</div><h2>Не отдельная услуга, а система продвижения.</h2></div>
        <div class="included-grid">
          <div v-for="(s, i) in included" :key="s.t" class="included-card"><b>0{{ i + 1 }} //</b><strong>{{ s.t }}</strong><span>{{ s.d }}</span></div>
        </div>
      </div>
    </section>
    <section class="screen">
      <div class="split">
        <div><div class="sec-label">04 // ПРОЦЕСС РАБОТЫ</div><h2>От анализа к работающей системе.</h2></div>
        <div class="steps">
          <div v-for="(s, i) in steps" :key="s.t" class="step"><span class="step-num">0{{ i + 1 }}</span><strong>{{ s.t.toUpperCase() }}</strong><span>{{ s.d }}</span></div>
        </div>
      </div>
      <div class="dark">
        <div class="dark-head"><div class="sec-label light">05 // РЕЗУЛЬТАТЫ И ПРИНЦИПЫ</div><h2>Вместо хаотичного продвижения — управляемая система.</h2></div>
        <div class="principles">
          <div v-for="(p, i) in principles" :key="p" class="principle"><span class="p-icon">{{ i < 2 ? '●' : '○' }}</span><strong>{{ p }}</strong></div>
        </div>
        <p class="dark-note">(Работа ориентирована на построение системы; без нереалистичных гарантий продаж)</p>
      </div>
    </section>
    <section class="screen">
      <div class="split">
        <div><div class="sec-label">06 // СТОИМОСТЬ И УСЛОВИЯ</div><div class="price-big">125 000 ₽ / МЕСЯЦ</div><p class="price-sub">Комплексный маркетинг под задачи вашего бизнеса</p></div>
        <div class="terms">
          <b>Что не входит в базовую стоимость (оплачивается отдельно / по согласованию):</b>
          <ul><li>Рекламные бюджеты на площадках</li><li>Разработка сложных отдельных сайтов с нуля</li><li>Профессиональное фото- и видеопроизводство</li></ul>
          <div class="terms-actions">
            <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: pageSlug, to: 'telegram' })">Обсудить сотрудничество →</a>
            <a class="text-link" href="/offer/">Условия и договор →</a>
          </div>
        </div>
      </div>
    </section>
    <section class="screen">
      <div class="faq-contact">
        <div>
          <div class="sec-label">07 // ЧАСТЫЕ ВОПРОСЫ / FAQ</div>
          <h2 class="block-title">Частые вопросы</h2>
          <div class="faq-list">
            <div v-for="(f, i) in faq" :key="f.q" class="faq-item">
              <button class="faq-q" type="button" @click="openFaq = openFaq === i ? -1 : i"><span>0{{ i + 1 }} / {{ f.q }}</span><span class="faq-toggle">{{ openFaq === i ? '−' : '+' }}</span></button>
              <p v-if="openFaq === i" class="faq-a">{{ f.a }}</p>
            </div>
          </div>
        </div>
        <div>
          <div class="sec-label">08 // СВЯЗЬ</div>
          <h2 class="block-title">Давайте найдём точки роста вашего бизнеса,</h2>
          <p class="contact-text">Разберём текущие показатели, определим точки роста и подберём инструменты.</p>
          <div class="actions">
            <a class="black-btn" :href="tg" @click="trackClick('click_telegram', { from_slug: pageSlug })">Написать в Telegram →</a>
            <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: pageSlug })">Написать в MAX →</a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer">
    <span>© 2026 АРТЁМ СЕЛИФАНОВ • МАРКЕТИНГ И ЦИФРОВОЕ РАЗВИТИЕ БИЗНЕСА</span>
    <span><a href="/privacy/">Политика конфиденциальности</a> • <a href="/offer/">Условия оказания услуг</a> • ОГРНИП 318100100018542</span>
  </footer>
</div></template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;--accent:#2457ff;background:#f2f2ee;color:var(--ink);font-family:Manrope,Arial,sans-serif}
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
.sec-label.light{color:#aaa}
.screen h1{font-size:64px;line-height:1.02;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}
.lead{font-size:17px;line-height:1.45;max-width:640px;margin:0}
.price{font-size:42px;font-weight:800;margin:30px 0 6px}
.micro{font-size:12px;color:var(--muted);margin:0 0 26px}
.hero-row{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
.actions{display:flex;gap:14px;flex-wrap:wrap}
.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:24px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px}
.black-btn{background:var(--ink);color:#fff}
.chain{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-left:auto}
.chip{border:1px solid var(--ink);background:#fff;padding:6px 10px;font-size:11px;font-weight:700}
.split{display:grid;grid-template-columns:320px 1fr;gap:44px}
.split h2{font-size:30px;line-height:1.15;margin:0;font-weight:800;letter-spacing:-.02em}
.problems{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.problem-card,.included-card{border:1px solid var(--line);background:#fff;padding:16px}
.problem-card b,.included-card b{display:block;font-size:13px;margin-bottom:12px}
.problem-card strong,.included-card strong{display:block;font-size:13px;line-height:1.4;margin-bottom:8px}
.problem-card span,.included-card span{display:block;font-size:12px;line-height:1.45;color:var(--muted)}
.statement{font-size:24px;font-weight:800;margin:26px 0 0}
.included-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.step{border-top:1px solid var(--ink);padding-top:14px}
.step-num{display:block;font-size:26px;font-weight:500;margin-bottom:10px}
.step strong{display:block;font-size:13px;margin-bottom:8px}
.step span:last-child{display:block;font-size:13px;line-height:1.5;color:var(--muted)}
.dark{background:var(--ink);color:#fff;padding:40px 36px;margin-top:48px}
.dark-head h2{font-size:30px;line-height:1.15;margin:0 0 30px;font-weight:800;letter-spacing:-.02em;max-width:420px}
.principles{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.principle{border-top:1px solid #444;padding-top:16px}
.p-icon{display:block;font-size:12px;margin-bottom:12px}
.principle strong{font-size:15px;line-height:1.4}
.dark-note{font-size:12px;color:#999;margin:28px 0 0}
.price-big{font-size:38px;font-weight:800;line-height:1.1}
.price-sub{font-size:15px;color:#333;margin:12px 0 0}
.terms{border:1px solid var(--line);background:#fff;padding:22px}
.terms b{font-size:13px}
.terms ul{margin:12px 0 20px;padding-left:18px;font-size:13px;line-height:1.7}
.terms-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.text-link{color:var(--ink);font-size:14px;text-decoration:none}
.text-link:hover{color:var(--accent)}
.faq-contact{display:grid;grid-template-columns:1.15fr .85fr;gap:56px}
.block-title{font-size:30px;line-height:1.15;margin:0 0 22px;font-weight:800;letter-spacing:-.02em}
.faq-item{border-top:1px solid var(--line)}
.faq-item:last-child{border-bottom:1px solid var(--line)}
.faq-q{width:100%;display:flex;justify-content:space-between;gap:18px;background:none;border:0;padding:16px 0;font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer;color:var(--ink)}
.faq-toggle{font-size:18px;font-weight:400;flex:none}
.faq-a{font-size:14px;line-height:1.6;color:#333;margin:0 0 18px;max-width:620px}
.contact-text{font-size:15px;line-height:1.55;color:#333;margin:0 0 24px}
.footer{max-width:1180px;margin:auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px 24px;border-top:1px solid var(--line);padding:22px 0 30px;font-size:11px;color:#666}
.footer a{color:inherit;text-decoration:none}
.footer a:hover{color:var(--accent)}
@media(max-width:1000px){.problems,.included-grid,.steps,.principles{grid-template-columns:repeat(2,1fr)}}
@media(max-width:900px){.nav,.route{display:none}}
@media(max-width:800px){.header,.screen,.footer{margin-left:18px;margin-right:18px}.screen{padding-top:28px;padding-bottom:32px}.screen h1{font-size:38px}.price{font-size:32px}.split,.faq-contact{grid-template-columns:1fr;gap:24px}.dark{padding:28px 20px}.chain{margin-left:0}}
@media(max-width:800px){.problems,.included-grid,.steps,.principles{grid-template-columns:1fr 1fr}}
</style>
