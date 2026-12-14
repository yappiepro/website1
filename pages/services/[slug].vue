<script setup>
import { trackClick } from '~/utils/analytics'
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const services = {
  'kontent-marketing-i-socseti': { num: '01', title: 'Контент-маркетинг и соцсети', note: 'от 60 000 ₽' },
  'sozdanie-sajtov': { num: '02', title: 'Создание сайтов', note: 'от 50 000 ₽' },
  'seo-prodvizhenie': { num: '03', title: 'SEO-продвижение', note: 'от 50 000 ₽' },
  'internet-reklama': { num: '04', title: 'Интернет-реклама', note: 'от 40 000 ₽' },
  'avtomatizaciya-i-chat-boty': { num: '05', title: 'Автоматизация и чат-боты', note: 'Стоимость по запросу' },
}
const slug = String(useRoute().params.slug)
const service = services[slug]
if (!service) {
  throw createError({ statusCode: 404, statusMessage: 'Услуга не найдена' })
}
useSeoMeta({
  title: `${service.title} | Артём Селифанов`,
  description: `${service.title} — ${service.note}. Полное описание услуги скоро появится на этой странице. Обсудить задачу можно уже сейчас в Telegram или MAX.`,
  robots: 'noindex, follow',
})
useHead({ link: [{ rel: 'canonical', href: `https://artemselifanov.ru/services/${slug}/` }] })
</script>
<template>
  <div class="editorial">
    <header class="header"><a class="back-link" href="/services/">← Все услуги</a><span>{{ service.num }} // УСЛУГА</span></header>
    <main>
      <section class="screen">
        <div class="meta">{{ service.num }} // УСЛУГА</div>
        <label>• УСЛУГИ И СТОИМОСТЬ // SERVICES</label>
        <h1>{{ service.title }}</h1>
        <p class="note">{{ service.note }}</p>
        <p class="lead">Полное описание услуги скоро появится на этой странице. Если задача актуальна уже сейчас — напишите мне, обсудим проект, сроки и стоимость.</p>
        <div class="actions">
          <a class="black-btn" :href="tg" @click="trackClick('click_service_cta', { from_slug: `/services/${slug}/`, to: 'telegram' })">Обсудить проект →</a>
          <a class="line-btn" :href="max" @click="trackClick('click_max', { from_slug: `/services/${slug}/` })">Написать в MAX →</a>
          <a class="line-btn" href="/services/kompleksnyj-marketing/">Комплексный маркетинг — 125 000 ₽/месяц</a>
        </div>
      </section>
    </main>
  </div>
</template>
<style scoped>
.editorial{--ink:#111;--muted:#656565;--line:#d5d9df;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.header{max-width:1180px;margin:auto;height:72px;border-bottom:1px solid var(--ink);display:flex;align-items:center;justify-content:space-between;font-size:12px}
.back-link{font-weight:800;color:inherit;text-decoration:none}
.header span{color:#666}
.screen{max-width:1180px;margin:auto;padding:42px 0 75px;box-sizing:border-box}
.meta{font-size:12px;color:#666;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:55px}
.screen label{font-size:12px;display:block;margin-bottom:18px}
.screen h1{font-size:52px;line-height:1.02;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}
.note{font-size:20px;font-weight:700;margin:0 0 18px}
.lead{font-size:17px;line-height:1.45;max-width:760px;margin:0 0 30px}
.actions{display:flex;gap:14px;flex-wrap:wrap}
.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:24px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px}
.black-btn{background:var(--ink);color:#fff}
@media(max-width:800px){.screen{padding:32px 16px 60px}.header{padding:0 16px}.screen h1{font-size:36px}}
</style>
