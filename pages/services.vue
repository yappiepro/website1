<script setup>
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const included = ['АНАЛИЗ БИЗНЕСА И КОНКУРЕНТОВ','МАРКЕТИНГОВАЯ СТРАТЕГИЯ И ПОЗИЦИОНИРОВАНИЕ','КОНТЕНТ-МАРКЕТИНГ И ВЕДЕНИЕ ОДНОЙ СОЦСЕТИ','РАБОТА С САЙТОМ И ТОЧКАМИ КОНВЕРСИИ','ПРИВЛЕЧЕНИЕ АУДИТОРИИ И РЕКЛАМНЫЕ ИНСТРУМЕНТЫ','АВТОМАТИЗАЦИЯ И АНАЛИТИКА']
useHead({ title: 'Комплексный маркетинг — 125 000 ₽/месяц | Артём Селифанов', link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/services/' }], script: [{ key: 'services-service-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'Service', '@id': `${siteUrl}/services/#service`, name: 'Комплексный маркетинг для бизнеса — 125 000 ₽/месяц', description: 'Комплексный маркетинг под ключ: анализ бизнеса, стратегия и позиционирование, контент-маркетинг, работа с сайтом и точками конверсии, реклама и аналитика. От 3 месяцев.', url: `${siteUrl}/services/`, serviceType: ['Комплексный маркетинг','Контент-маркетинг','Позиционирование бренда','Реклама и аналитика'], provider: { '@id': `${siteUrl}/#person` }, areaServed: { '@type': 'Country', name: 'Россия' }, inLanguage: 'ru-RU', offers: { '@type': 'Offer', price: '125000', priceCurrency: 'RUB', url: `${siteUrl}/services/`, availability: 'https://schema.org/InStock' } }) }] })
</script>
<template><div class="editorial">
  <header class="header"><a class="back-link" href="/main2/">← На главную</a><span>06 // КОМПЛЕКСНЫЙ МАРКЕТИНГ</span></header>
  <main>
    <section class="screen complex-screen"><div class="meta">06 // КОМПЛЕКСНЫЙ МАРКЕТИНГ</div><label>• КЛЮЧЕВАЯ УСЛУГА // СИСТЕМНЫЙ ПОДХОД</label><h1>КОМПЛЕКСНЫЙ<br>МАРКЕТИНГ ДЛЯ<br>РОСТА БИЗНЕСА.</h1><p class="lead">Создание, запуск и ведение единой системы привлечения клиентов: от стратегии и аналитики до трафика, контента и автоматизации.</p><h2 class="price">125 000 ₽ / МЕСЯЦ</h2><p class="micro">Минимальный срок — от 3 месяцев · Полное погружение в проект</p><div class="actions"><a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: '/services/', to: 'telegram' })">Обсудить проект →</a><a class="line-btn" :href="tg" @click="trackClick('click_telegram', { from_slug: '/services/' })">Написать в Telegram</a></div><div class="included"><h3>ЧТО ВХОДИТ В КОМПЛЕКСНУЮ РАБОТУ // 01–06</h3><div v-for="(s,i) in included" :key="s" class="included-row"><b>0{{i+1}} //</b><div><strong>{{s}}</strong><p>Аудит текущих каналов, разработка плана, настройка и регулярная аналитика результата.</p></div></div><div class="included-bottom"><div><b>КОМУ ПОДОЙДЕТ:</b><p>• Малому и среднему бизнесу без штатного отдела маркетинга<br>• Компаниям, которым нужны измеримые результаты</p></div><div><b>ЧТО ПОЛУЧАЕТ БИЗНЕС:</b><p>• Готовую систему привлечения клиентов<br>• Прозрачную отчётность и контроль стоимости лида</p></div></div><p class="format"><b>КАК ОРГАНИЗОВАНА РАБОТА:</b><br>• Регулярные созвоны каждые 2 недели · Дашборд в реальном времени</p></div></section>
    <section class="screen contact"><h2>Давайте обсудим маркетинг для вашего бизнеса.</h2><div class="actions"><a class="black-btn" :href="tg" @click="trackClick('click_telegram', { from_slug: '/services/' })">Написать в Telegram →</a><a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: '/services/' })">Написать в MAX →</a></div></section>
  </main>
</div></template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;--accent:#2457ff;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif;overflow:hidden}
.header{max-width:1180px;margin:auto;position:relative;height:72px;border-bottom:1px solid var(--ink);display:flex;align-items:center;justify-content:space-between;padding:0;font-size:12px}
.back-link{font-weight:800;color:inherit;text-decoration:none}
.header span{color:#666}
.screen{max-width:1180px;margin:auto;position:relative;padding:42px 0 75px;border-bottom:1px solid var(--line);box-sizing:border-box}
.meta{font-size:12px;color:#666;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:55px}
.screen label{font-size:12px;display:block;margin-bottom:18px}
.screen h1{font-size:52px;line-height:1.02;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}
.lead{font-size:17px;line-height:1.45;max-width:760px}
.micro{font-size:12px;color:var(--muted);margin:18px 0 38px}
.actions{display:flex;gap:14px;flex-wrap:wrap}
.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:24px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px}
.black-btn{background:var(--ink);color:#fff}
.complex-screen .price{font-size:42px;margin:28px 0 0}
.included{margin-top:48px;border-top:1px solid var(--ink);border-bottom:1px solid var(--line)}
.included>h3{font-size:16px;border-bottom:1px solid var(--ink);padding:16px 0;margin:0}
.included-row{display:grid;grid-template-columns:58px 1fr;gap:0;border-bottom:1px solid var(--line);padding:10px 0}
.included-row>b{font-size:24px}
.included-row strong{font-size:13px}
.included-row p,.included-bottom p,.format{font-size:11px;margin:2px 0;color:var(--muted)}
.included-bottom{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-top:0}
.included-bottom>div{padding:14px;border-right:1px solid var(--line)}
.included-bottom>div:last-child{border:0}
.included-bottom b,.format b{font-size:11px}
.format{padding:12px;border:1px solid var(--line);margin:0}
.contact h2{font-size:52px;line-height:1.02;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}
@media(max-width:800px){.header,.screen{margin-left:18px;margin-right:18px}.screen{padding-top:28px;padding-bottom:48px}.screen h1,.contact h2{font-size:34px}.lead{font-size:15px}.meta{margin-bottom:35px}.complex-screen .price{font-size:32px}}
@media(max-width:480px){.screen h1,.contact h2{font-size:30px}.actions{flex-direction:column;align-items:stretch}.actions a{text-align:center}}
</style>
