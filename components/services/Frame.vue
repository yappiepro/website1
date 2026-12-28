<script setup>
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import Journey from './Journey.vue'
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-vue-next'
import { trackClick } from '~/utils/analytics'

defineOptions({ name: 'ServiceFrame' })

const props = defineProps({
  guide: Object,
  menu: { type: Array, required: true },
  finalTitle: String,
  finalText: String,
  priceLink: String
})
const route = useRoute()
const contacts = [
  ['Telegram', 'https://t.me/artemselifanov'],
  ['MAX', 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk']
]
const navigation = computed(() => [...props.menu, ['contacts', 'Контакты']])
const track = to => trackClick('click_service_cta', { from_slug: route.path, to: to.toLowerCase() })
</script>

<template>
  <div class="service-guide" id="top">
    <SiteHeader :sections="navigation">
      <template #compact-action><a class="sv-mobile" href="#contacts">Обсудить <ArrowUpRight :size="16" /></a></template>
      <template #menu-links="{ links }">
        <div class="sv-mobile-links">
          <NuxtLink v-for="link in links" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
        </div>
      </template>
    </SiteHeader>
    <main>
      <section v-if="guide" class="sv-hero">
        <div>
          <NuxtLink v-if="guide.steps" class="sv-back" to="/services/"><ArrowLeft :size="17" /> Все услуги</NuxtLink>
          <h1>{{ guide.heading[0] }} <span>{{ guide.heading[1] }}<svg viewBox="0 0 480 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17 Q 180 -3 474 9 Q 257 6 46 20" /></svg></span></h1>
          <p>{{ guide.lead }}</p>
          <div v-if="guide.price" class="sv-price">
            <strong>{{ guide.price }}</strong>
            <a v-if="priceLink" :href="priceLink">{{ priceLink === '#scope' ? 'Что входит' : priceLink === '#formats' ? 'Форматы' : 'Условия' }} <ArrowDown :size="17" /></a>
          </div>
          <div class="sv-actions">
            <a v-for="[name, url] in contacts" :key="name" :href="url" @click="track(name)">Обсудить в {{ name }} <ArrowUpRight :size="17" /></a>
          </div>
        </div>
        <Journey v-if="guide.steps" :steps="guide.steps" />
        <img v-else class="sv-photo" src="/main2/portrait-desk.webp" width="900" height="900" alt="Артём Селифанов" fetchpriority="high">
      </section>
      <slot />
      <section id="contacts" class="sv-end">
        <div>
          <h2>{{ finalTitle || 'Обсудим вашу задачу' }}</h2>
          <p>{{ finalText || 'Напишите, чем занимается ваша компания и что хотите изменить. Обсудим, с чего начать и какой объём работ потребуется.' }}</p>
        </div>
        <div class="sv-actions">
          <a v-for="[name, url] in contacts" :key="name" :href="url" @click="track(name)">Написать в {{ name }} <ArrowUpRight :size="17" /></a>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style>
.service-guide {
  --ink:#141412; --line:#deded9; --muted:#64645f; --soft:#f5f5f2; --accent:#d44100;
  --mobile-title:clamp(26px,6.8vw,36px);
  color:var(--ink); background:white; font:16px/1.53 Manrope,Arial,sans-serif;
}
.service-guide main { width:min(1180px,100% - 48px); margin:auto }
.service-guide main :is(section,[id]) { scroll-margin-top:92px }
.service-guide main :is(h1,h2,h3) { font-weight:800; letter-spacing:-.052em; line-height:1.07; overflow-wrap:anywhere; text-wrap:balance }
.service-guide main h1 { font-size:clamp(41px,5vw,71px); letter-spacing:-.062em; line-height:1.04; text-wrap:wrap }
.service-guide main h1 span { display:inline-block; position:relative }
.service-guide main h1 svg { position:absolute; bottom:-.23em; width:100%; height:.27em; fill:var(--accent); left:0 }
.service-guide main h2 { font-size:clamp(36px,3.8vw,52px); max-width:940px; margin-bottom:30px }
.service-guide main h3 { font-size:clamp(21px,1.9vw,26px); letter-spacing:-.04em; line-height:1.15 }
.service-guide main p { text-wrap:pretty }
.service-guide main :is(a,button,summary) { cursor:pointer }
.service-guide main :focus-visible { outline:3px solid currentColor; outline-offset:3px }
.service-guide .sv-hero { display:grid; grid-template-columns:1.45fr 1fr; gap:4%; align-items:center; padding:44px 0 }
.service-guide .sv-hero>div { min-width:0 }
.service-guide .sv-hero>div:first-child>p { margin:36px 0 24px; max-width:550px; font-size:clamp(17px,1.4vw,19px); color:#454541 }
.service-guide .sv-photo { width:100%; height:clamp(400px,34vw,485px); object-fit:cover; object-position:50% 30%; border-radius:14px }
.service-guide .sv-back,.service-guide .sv-price a { display:inline-flex; gap:7px; align-items:center; font-weight:700; font-size:15px; color:var(--accent); min-height:44px }
.service-guide .sv-back { margin-bottom:12px; color:var(--muted) }
.service-guide .sv-back:hover { color:var(--accent) }
.service-guide .sv-price { display:flex; flex-wrap:wrap; align-items:center; gap:4px 20px; font-size:23px; letter-spacing:-.04em }
.service-guide .sv-price a { letter-spacing:normal }
.service-guide .sv-price a:hover { color:var(--ink) }
.service-guide .sv-actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:22px }
.service-guide .sv-actions a { display:inline-flex; align-items:center; justify-content:center; gap:9px; border-radius:42px; border:1px solid #b9b9b4; min-height:50px; padding:12px 20px; font-size:15px; font-weight:700 }
.service-guide .sv-actions a:first-child { color:white; background:var(--ink); border-color:var(--ink) }
.service-guide .sv-actions a:hover { background:var(--accent); color:white; border-color:var(--accent) }
.service-guide .sv-block { padding:clamp(48px,5vw,74px) 0; border-top:1px solid var(--line) }
.service-guide .sv-end { display:grid; grid-template-columns:1fr auto; align-items:center; gap:28px; padding:clamp(24px,4vw,52px); border-radius:20px; background:var(--accent); color:white; margin-bottom:60px }
.service-guide .sv-end h2 { margin-bottom:18px }
.service-guide .sv-end p { max-width:62ch; font-size:17px }
.service-guide .sv-end .sv-actions { flex-direction:column; margin-top:0 }
.service-guide .sv-end a { border-color:white }
.service-guide .sv-end a:first-child { color:var(--ink); background:white; border-color:white }
.service-guide .sv-end a:hover { background:var(--ink); color:white; border-color:var(--ink) }
.service-guide .sv-mobile,.service-guide .sv-mobile-links { display:none }
@media(prefers-reduced-motion:no-preference) {
  .service-guide main :is(a,button,summary) { transition:background-color .18s,color .18s,border-color .18s,transform .15s ease-out }
  .service-guide main h1 svg { animation:service-underline .5s .1s ease-out backwards }
  .service-guide main :is(.answer,.explanation p) { animation:service-arrive .23s ease-out }
  @keyframes service-underline { from { clip-path:inset(0 100% 0 0) } }
  @keyframes service-arrive { from { opacity:0; transform:translateY(6px) } }
  .service-guide main button:active,.service-guide .sv-actions a:active { transform:scale(.98) }
}
@media(max-width:1000px) {
  .service-guide .sv-hero { grid-template-columns:1.2fr 1fr }
  .service-guide .sv-actions a { font-size:14px; padding-inline:13px }
  .service-guide .site-header { gap:10px; padding:10px 16px; background:white; min-height:64px }
  .service-guide .site-header-shell { height:64px }
  .service-guide .site-header :is(.site-nav,.site-header-contact) { display:none }
  .service-guide .site-header .site-name { max-width:none; font-size:clamp(11px,3.35vw,15px); letter-spacing:-.03em }
  .service-guide .site-header .site-menu-button { width:44px; height:44px; font-size:26px }
  .service-guide .sv-mobile { display:flex; align-items:center; gap:4px; background:var(--ink); color:white; border-radius:30px; padding:10px 12px; font-weight:700; font-size:13px; min-height:44px; margin-left:auto }
  .service-guide .site-menu { background:white; overscroll-behavior:contain }
  .service-guide .sv-mobile-links { display:grid; padding-top:12px }
  .service-guide .sv-mobile-links a { display:flex; align-items:center; min-height:44px; font-size:15px }
}
@media(max-width:800px) {
  .service-guide main { width:min(620px,100% - 36px) }
  .service-guide main h1 { font-size:clamp(31px,8.65vw,52px) }
  .service-guide main h2 { font-size:var(--mobile-title); line-height:1.12; margin-bottom:22px; letter-spacing:-.045em }
  .service-guide .sv-hero { grid-template-columns:100%; gap:24px; padding:22px 0 30px }
  .service-guide .sv-photo { height:clamp(288px,80vw,420px); object-position:50% 21% }
  .service-guide .sv-hero>div:first-child>p { font-size:16px; margin:24px 0 12px }
  .service-guide .sv-back { margin:-10px 0 6px; font-size:14px }
  .service-guide .sv-price { gap:0 12px; font-size:20px }
  .service-guide .sv-price a { font-size:14px }
  .service-guide .sv-block { padding:38px 0 }
  .service-guide .sv-end { grid-template-columns:1fr; margin-bottom:32px; border-radius:16px }
  .service-guide .sv-end p { font-size:16px }
  .service-guide .sv-actions { margin-top:14px; gap:8px }
  .service-guide .sv-actions a { min-height:46px; gap:4px; flex:auto; font-size:13px; padding-inline:10px }
}
@media(max-width:374px) {
  .service-guide .site-header { padding-inline:10px; gap:5px }
  .service-guide .sv-actions { flex-direction:column }
}
</style>
