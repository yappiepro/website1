<script setup>
import { jsonLd, siteUrl } from '~/utils/seo'
import { trackClick } from '~/utils/analytics'
const tg = 'https://t.me/artemselifanov'
const services = [
  { num: '01', icon: 'content', title: 'Контент-маркетинг и соцсети', desc: 'Ведение социальных сетей, контент-стратегия и системное привлечение аудитории.', price: 'От 60 000 ₽', href: '/services/kontent-marketing-i-socseti/' },
  { num: '02', icon: 'site', title: 'Создание сайтов', desc: 'Разработка сайтов, которые презентуют компанию, формируют доверие и приводят заявки.', price: 'От 50 000 ₽', href: '/services/sozdanie-sajtov/' },
  { num: '03', icon: 'seo', title: 'SEO-продвижение', desc: 'Оптимизация сайта и работа с поисковым трафиком для привлечения потенциальных клиентов.', price: 'От 50 000 ₽', href: '/services/seo-prodvizhenie/' },
  { num: '04', icon: 'ads', title: 'Интернет-реклама', desc: 'Настройка и ведение рекламных кампаний для привлечения целевой аудитории.', price: 'От 40 000 ₽', href: '/services/internet-reklama/' },
  { num: '05', icon: 'auto', title: 'Автоматизация и чат-боты', desc: 'Чат-боты, воронки и автоматизация коммуникации с клиентами.', price: 'Стоимость по запросу', href: '/services/avtomatizaciya-i-chat-boty/' },
  { num: '06', icon: 'complex', title: 'Комплексный маркетинг', desc: 'Стратегия и управление системой онлайн-продвижения бизнеса: от контента до привлечения заявок.', price: '125 000 ₽ / месяц', href: '/services/kompleksnyj-marketing/', featured: true },
]
useSeoMeta({
  title: 'Услуги | Артём Селифанов',
  description: 'Каталог услуг по продвижению бизнеса: контент-маркетинг и соцсети, создание сайтов, SEO-продвижение, интернет-реклама, автоматизация и чат-боты, комплексный маркетинг под ключ.',
  robots: 'index, follow',
})
useHead({
  link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/services/' }],
  script: [{ key: 'services-list-schema', type: 'application/ld+json', innerHTML: jsonLd({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Услуги', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${siteUrl}${s.href}` })) }) }],
})
</script>
<template><div class="editorial">
  <header class="header">
    <a class="brand" href="/">АРТЁМ СЕЛИФАНОВ /<br>МАРКЕТИНГОВЫЙ КОНСУЛЬТАНТ<span>› СИСТЕМНЫЙ МАРКЕТИНГ</span></a>
    <nav class="nav"><a href="/">Главная</a><a href="/services/">Услуги [+]</a><a href="/main2/#cases">Кейсы</a><a href="/main2/#contacts">Контакты</a></nav>
    <div class="header-right"><span class="route">ROUTE:<br>/services</span><a class="contact-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: '/services/', to: 'telegram' })">[ СВЯЗАТЬСЯ › ]</a></div>
  </header>
  <main>
    <section class="screen">
      <div class="crumbs">01 // SERVICES</div>
      <div class="crumbs-sub">КАТАЛОГ УСЛУГ // ИНСТРУМЕНТЫ</div>
      <h1>ИНСТРУМЕНТЫ<br>ДЛЯ РОСТА<br>ВАШЕГО БИЗНЕСА.</h1>
      <p class="lead">Маркетинг, контент и цифровые решения, которые помогают привлекать клиентов и развивать бизнес.</p>
      <div class="directions"><span>— 6 НАПРАВЛЕНИЙ РАБОТЫ // СИСТЕМНЫЙ ПОДХОД</span><span class="line"></span><span>[ 2026 ]</span></div>
      <div class="tiles">
        <a v-for="s in services" :key="s.num" class="tile" :class="{ featured: s.featured }" :href="s.href" @click="trackClick('click_service_tile', { from_slug: '/services/', to: s.href })">
          <span class="tile-top"><span class="tile-num">{{ s.num }}</span>
            <svg v-if="s.icon === 'content'" class="tile-icon" viewBox="0 0 64 44" fill="none" stroke="#111" stroke-width="1.5"><path d="M12 10v24"/><circle cx="12" cy="8" r="2.5"/><circle cx="12" cy="22" r="2.5"/><circle cx="12" cy="36" r="2.5"/><rect x="24" y="5" width="34" height="15"/><path d="M24 12.5h10M28 29h30M28 37h22"/></svg>
            <svg v-else-if="s.icon === 'site'" class="tile-icon" viewBox="0 0 64 52" fill="none" stroke="#111" stroke-width="1.5"><rect x="8" y="8" width="48" height="30"/><path d="M8 16h48"/><circle cx="13" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/><rect x="14" y="21" width="36" height="11"/><path d="M32 42v5M28 44l4 4 4-4"/></svg>
            <svg v-else-if="s.icon === 'seo'" class="tile-icon" viewBox="0 0 64 44" fill="none" stroke="#111" stroke-width="1.5"><path d="M8 38h48"/><path d="M8 32l14-9 10 6 16-16"/><path d="M40 13h8v8"/><circle cx="32" cy="29" r="4.5"/></svg>
            <svg v-else-if="s.icon === 'ads'" class="tile-icon" viewBox="0 0 64 44" fill="none" stroke="#111" stroke-width="1.5"><path d="M12 8h40l-16 18v11l-8 4V26z"/><circle cx="32" cy="16" r="6"/><circle cx="32" cy="16" r="1.6" fill="#111"/></svg>
            <svg v-else-if="s.icon === 'auto'" class="tile-icon" viewBox="0 0 64 44" fill="none" stroke="#111" stroke-width="1.5"><rect x="6" y="6" width="20" height="10"/><rect x="38" y="17" width="20" height="10"/><rect x="6" y="28" width="20" height="10"/><path d="M26 11h18a6 6 0 0 1 6 6"/><path d="M38 33H24a6 6 0 0 1-6-6"/></svg>
            <svg v-else class="tile-icon" viewBox="0 0 72 44" fill="none" stroke="#111" stroke-width="1.2"><rect x="2" y="5" width="26" height="13"/><rect x="42" y="5" width="26" height="13"/><rect x="2" y="26" width="26" height="13"/><rect x="42" y="26" width="26" height="13"/><text x="15" y="14.5" text-anchor="middle" font-size="7.5" fill="#111" stroke="none">Контент</text><text x="55" y="14.5" text-anchor="middle" font-size="7.5" fill="#111" stroke="none">Сайт</text><text x="15" y="35.5" text-anchor="middle" font-size="7.5" fill="#111" stroke="none">Трафик</text><text x="55" y="35.5" text-anchor="middle" font-size="7.5" fill="#111" stroke="none">Лид</text><path d="M28 11.5h10M46 22v4M15 18v8M28 32.5h10"/></svg>
          </span>
          <strong>{{ s.title }}</strong>
          <span class="tile-desc">{{ s.desc }}</span>
          <span class="tile-foot"><span>{{ s.price }}</span><span v-if="s.featured">• Ключевое направление&nbsp;&nbsp;•&nbsp;&nbsp;Подробнее →</span><span v-else>Подробнее →</span></span>
        </a>
      </div>
      <div class="cta">
        <h2>НЕ ЗНАЕТЕ, С ЧЕГО НАЧАТЬ?</h2>
        <p>Разберём текущие показатели вашего бизнеса, найдём точки роста и подберём оптимальные инструменты.</p>
        <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: '/services/', to: 'telegram' })">Обсудить проект →</a>
        <div class="contact-line">Telegram: <a href="https://t.me/artemselifanov">t.me/artemselifanov</a> • MAX: <a href="https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk">max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk</a></div>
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
.contact-btn{background:var(--ink);color:#fff;padding:9px 14px;text-decoration:none;font-weight:700;font-size:11px}
.screen{max-width:1180px;margin:auto;position:relative;padding:42px 0 60px;box-sizing:border-box}
.crumbs{font-size:12px;font-weight:700}
.crumbs-sub{font-size:11px;color:#666;margin:6px 0 30px}
.screen h1{font-size:64px;line-height:1.02;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}
.lead{font-size:17px;line-height:1.45;max-width:560px;margin:0}
.directions{display:flex;align-items:center;gap:16px;font-size:12px;color:#444;margin:34px 0 30px}
.directions .line{flex:1;border-top:1px solid #9a9a94}
.tiles{display:grid;grid-template-columns:repeat(12,1fr);gap:14px}
.tile{display:flex;flex-direction:column;background:#fff;border:1px solid #d8d8d2;padding:24px;color:inherit;text-decoration:none;transition:background .2s ease,border-color .2s ease}
.tile:hover{background:#e8efff;border-color:var(--accent)}
.tile:nth-child(1){grid-column:span 7}
.tile:nth-child(2){grid-column:span 5}
.tile:nth-child(3){grid-column:span 4}
.tile:nth-child(4){grid-column:span 8}
.tile:nth-child(5){grid-column:span 5}
.tile:nth-child(6){grid-column:span 7}
.tile.featured{border:2px solid var(--ink)}
.tile-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:26px}
.tile-num{font-size:34px;line-height:1;font-weight:500}
.tile-icon{width:64px;height:44px;flex:none}
.tile:nth-child(6) .tile-icon{width:72px}
.tile strong{display:block;font-size:19px;line-height:1.25;margin-bottom:8px}
.tile-desc{display:block;font-size:13px;line-height:1.5;color:#333;margin-bottom:28px}
.tile-foot{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding-top:14px;margin-top:auto;font-size:13px}
.cta{margin-top:56px}
.cta h2{font-size:32px;letter-spacing:-.03em;margin:0 0 12px;font-weight:800}
.cta p{font-size:15px;line-height:1.5;max-width:560px;margin:0 0 22px}
.black-btn{display:inline-block;background:var(--ink);border:1px solid var(--ink);border-radius:4px;padding:12px 22px;text-decoration:none;color:#fff;font-size:14px;font-weight:700}
.contact-line{font-size:12px;color:var(--muted);margin-top:20px}
.contact-line a{color:inherit;text-decoration:none}
.contact-line a:hover{color:var(--accent)}
.footer{max-width:1180px;margin:auto;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px 24px;border-top:1px solid var(--line);padding:22px 0 30px;font-size:11px;color:#666}
.footer a{color:inherit;text-decoration:none}
.footer a:hover{color:var(--accent)}
@media(max-width:900px){.nav,.route{display:none}.tile:nth-child(n){grid-column:span 6}}
@media(max-width:800px){.header,.screen,.footer{margin-left:18px;margin-right:18px}.screen{padding-top:28px;padding-bottom:48px}.screen h1{font-size:38px}.tile:nth-child(n){grid-column:span 12}}
</style>
