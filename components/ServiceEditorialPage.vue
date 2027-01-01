<script setup>
import MobileRail from '~/components/ui/MobileRail.vue'
import Frame from './services/Frame.vue'
import Estimate from './services/Estimate.vue'
import { ArrowUpRight, Plus } from 'lucide-vue-next'
import { serviceGuide } from '~/data/service-guide'
import { trackClick } from '~/utils/analytics'

const props = defineProps({ page: { type: Object, required: true } })
const route = useRoute()
const slug = route.path.split('/').filter(Boolean).at(-1)
const guide = serviceGuide[slug]
const related = {
  'marketing-audit': ['marketing-strategy', 'sales-funnel'],
  'marketing-strategy': ['marketing-audit', 'kompleksnyj-marketing'],
  'vk-advertising': ['internet-reklama', 'kontent-marketing-i-socseti'],
  'sozdanie-sajtov': ['seo-prodvizhenie', 'internet-reklama', 'kompleksnyj-marketing'],
  'sozdanie-sajtov-petrozavodsk': ['sozdanie-sajtov', 'seo-prodvizhenie'],
  'internet-reklama': ['vk-advertising', 'sales-funnel'],
  'seo-prodvizhenie': ['sozdanie-sajtov', 'kontent-marketing-i-socseti'],
  'personal-brand-promotion': ['kontent-marketing-i-socseti', 'marketing-strategy'],
  'kontent-marketing-i-socseti': ['personal-brand-promotion', 'vk-advertising'],
  'sales-funnel': ['marketing-audit', 'avtomatizaciya-i-chat-boty'],
  'avtomatizaciya-i-chat-boty': ['sales-funnel', 'avtomatizaciya-biznes-processov'],
  'avtomatizaciya-biznes-processov': ['avtomatizaciya-i-chat-boty', 'marketing-audit']
}
const links = computed(() => props.page.related || related[slug].map(key => ({
  href: '/services/' + key + '/', title: serviceGuide[key].heading.join(' ')
})))
const sections = computed(() => props.page.sections.map((s, i) => ({
  ...s,
  id: s.id || ({ pricing:'pricing', steps:'process', faq:'faq' }[s.type] || (i === 0 ? 'overview' : 'part-' + (i + 1))),
  title: s.title || (s.type === 'steps' ? 'Этапы работы' : 'Что входит в работу')
})))
const priceLink = computed(() => {
  const section = sections.value.find(s => s.id === 'formats' || s.id === 'scope' || s.type === 'pricing')
  return section ? '#' + section.id : ''
})
const menu = computed(() => sections.value.map((s, i) => [
  s.id, ({ overview:'Об услуге', pricing:'Стоимость', formats:'Форматы и цены', scope:'Состав работ',
    economics:'Окупаемость', estimate:'Калькулятор', results:'Пример работы', process:'Этапы работы', faq:'Вопросы' })[s.id] || (i === 0 ? 'Об услуге' : '')
]).filter(([, label]) => label))
const num = i => String(i + 1).padStart(2, '0')
const track = to => trackClick('click_service_related', { from_slug: route.path, to })
</script>

<template>
  <Frame :guide="guide" :menu="menu" :price-link="priceLink" :final-title="page.finalTitle" :final-text="page.finalText">
    <section v-for="section in sections" :id="section.id" :key="section.id" class="sv-block" :class="'kind-' + section.type">
      <slot v-if="section.type === 'slot'" :name="section.id" />
      <Estimate v-else-if="section.type === 'estimate'" :mode="section.mode" />
      <template v-else-if="section.type === 'results'">
        <h2>{{ section.title }}</h2>
        <div class="metrics">
          <div v-for="[value, label] in section.items" :key="label"><b>{{ value }}</b>{{ label }}</div>
        </div>
      </template>
      <div v-else-if="section.type === 'pricing'" class="terms">
        <div><h2>Стоимость работы</h2><strong>{{ section.price }}</strong></div>
        <div><p>{{ section.text }}</p><p v-if="section.note">{{ section.note }}</p></div>
      </div>
      <aside v-else-if="section.type === 'callout'">
        <h2>{{ section.calloutTitle || section.title }}</h2>
        <p>{{ section.text }}</p>
        <p v-if="section.note">{{ section.note }}</p>
      </aside>
      <template v-else>
        <div class="heading">
          <h2>{{ section.title }}</h2>
          <p v-if="section.lead">{{ section.lead }}</p>
        </div>
        <div v-if="section.type === 'faq' || section.type === 'rows'" class="accordion">
          <details v-for="(item,i) in section.items" :key="item.title" :open="section.type === 'rows' && i === 0">
            <summary>{{ item.title }} <Plus :size="22" /></summary>
            <p>{{ item.text }}</p>
          </details>
        </div>
        <div v-else-if="section.type === 'steps'" class="timeline" :style="{ '--count':section.items.length }">
          <MobileRail ordered :label="section.title" :count="section.items.length">
            <li v-for="(item,i) in section.items" :key="item.title">
              <b>{{ num(i) }}</b><h3>{{ item.title }}</h3><p>{{ item.text }}</p>
            </li>
          </MobileRail>
        </div>
        <div v-else-if="section.type === 'columns'" class="matrix">
          <div v-for="item in section.items" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div>
        </div>
        <div v-else class="features" :class="{ odd:section.items.length % 2, thirds:section.items.length % 3 === 0 }">
          <MobileRail :label="section.title" :count="section.items.length">
            <article v-for="(item,i) in section.items" :key="item.title">
              <span>{{ item.number || num(i) }}</span>
              <div>
                <h3>{{ item.title }}</h3>
                <p v-if="item.text">{{ item.text }}</p>
                <ul v-if="item.items"><li v-for="text in item.items" :key="text">{{ text }}</li></ul>
                <strong v-if="item.note">{{ item.note }}</strong>
              </div>
            </article>
          </MobileRail>
        </div>
        <p v-if="section.note" class="note">{{ section.note }}</p>
      </template>
    </section>
    <section class="sv-block related">
      <h2>Связанные услуги</h2>
      <div>
        <NuxtLink v-for="link in links" :key="link.href" :to="link.href" @click="track(link.href)">{{ link.title }} <ArrowUpRight /></NuxtLink>
      </div>
    </section>
  </Frame>
</template>

<style scoped>
.metrics { display:grid; grid-template-columns:repeat(3,1fr); background:var(--soft); padding:28px 0; border-radius:16px }
.metrics div { padding:0 clamp(18px,2.4vw,32px) }
.metrics div+div { border-left:1px solid var(--line) }
.metrics b { display:block; color:var(--accent); font-size:clamp(34px,3.8vw,54px); line-height:1.2; margin-bottom:6px; letter-spacing:-.055em }
.heading p,.note { margin:-10px 0 26px; font-size:17px; color:var(--muted); max-width:60ch }
.note { margin:22px 0 0; font-size:15px }
.features { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px }
.features.thirds { grid-template-columns:repeat(3,minmax(0,1fr)) }
.features article { display:flex; gap:18px; padding:clamp(22px,2.1vw,32px); background:var(--soft); border-radius:16px }
.features article span { color:var(--accent); font-weight:800; font-size:19px; line-height:1.55; letter-spacing:-.05em }
.features.odd:not(.thirds) article:first-child { grid-row:span 2; background:var(--ink); color:white; flex-direction:column; justify-content:space-between }
.features.odd:not(.thirds) article:first-child span { font-size:clamp(48px,5vw,76px); line-height:1; color:#ff6827 }
.features.odd:not(.thirds) article:first-child p { color:var(--line) }
.features p,.features ul,.matrix p,.timeline p,.accordion p { margin-top:10px; color:#52524e; max-width:62ch }
.features strong { display:block; font-size:22px; color:var(--accent); margin-top:18px }
.features li { margin-top:5px; list-style:disc; margin-left:18px }
.features li::marker { color:var(--accent) }
.kind-cards+.kind-cards .features article { background:white; border-top:1px solid var(--line); padding-inline:0; border-radius:0 }
.kind-cards+.kind-cards .features.odd:not(.thirds) article:first-child { background:var(--ink); padding:28px; border-radius:16px }
.kind-rows,.kind-faq,.related,.kind-columns { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.55fr); gap:0 6%; align-items:start }
.kind-rows .heading h2,.kind-columns .heading h2,.kind-faq .heading h2 { font-size:clamp(31px,3vw,44px) }
.accordion details,.related a { border-bottom:1px solid var(--line) }
.accordion summary,.related a { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:19px 0; font-size:clamp(17px,1.55vw,21px); font-weight:750; line-height:1.3; letter-spacing:-.03em }
.accordion summary::-webkit-details-marker { display:none }
.accordion details:first-child summary,.related a:first-child { padding-top:6px }
.accordion summary svg,.related svg { flex:none }
.accordion details[open] svg { transform:rotate(45deg) scale(.7) }
.accordion summary:hover,.accordion details[open] summary,.related a:hover { color:var(--accent) }
.accordion p { margin:0 0 22px; padding-right:22px }
.matrix { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:28px }
.matrix>div { border-top:2px solid var(--ink); padding-top:18px }
.matrix>div:first-child { border-color:var(--accent) }
.timeline { display:grid; grid-template-columns:repeat(var(--count), minmax(0,1fr)); margin:0 }
.timeline li { padding-right:20px; position:relative }
.timeline li:last-child { padding-right:0 }
.timeline b { display:block; position:relative; font-size:clamp(36px,4vw,60px); color:var(--accent); line-height:1; margin-bottom:40px; letter-spacing:-.06em }
.timeline b::before,.timeline b::after { content:''; position:absolute; bottom:-20px; left:0; height:1px; width:calc(100% + 20px); background:var(--line) }
.timeline li:last-child b::before { width:100% }
.timeline b::after { width:11px; height:11px; border-radius:50%; bottom:-25px; background:var(--accent) }
.timeline li h3 { font-size:clamp(19px,1.5vw,22px) }
.timeline p { font-size:15px }
.terms,aside { border-radius:18px; padding:clamp(24px,3.8vw,52px) }
.terms { display:grid; grid-template-columns:1fr 1.15fr; align-items:center; gap:5%; background:var(--ink); color:white }
.terms div h2 { color:#deded9; font-size:19px; letter-spacing:-.02em; margin-bottom:12px }
.terms strong { font-size:clamp(32px,4vw,55px); letter-spacing:-.055em; line-height:1.1 }
.terms p+p { color:#ff9767; margin-top:14px; font-weight:700 }
aside { background:var(--soft); border-left:6px solid var(--accent) }
.kind-callout aside h2 { font-size:clamp(26px,2.55vw,36px); margin-bottom:16px }
aside p { font-size:17px; max-width:70ch }
@media(max-width:1050px) {
  .features.thirds { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .features article { flex-direction:column; gap:10px }
  .kind-columns { grid-template-columns:1fr }
  .timeline { display:block }
  .timeline li { display:grid; grid-template-columns:64px 1fr; gap:0 20px; padding:0 0 27px }
  .timeline li:last-child { padding-bottom:0 }
  .timeline b { grid-row:span 2; font-size:31px; margin:0 }
  .timeline b::before { height:calc(100% + 27px); top:12px; left:100%; width:1px }
  .timeline li:last-child b::before { display:none }
  .timeline b::after { left:calc(100% - 5px); top:9px }
  .timeline p { margin-top:5px }
}
@media(max-width:800px) {
  .metrics { grid-template-columns:1fr; padding:0 16px }
  .metrics div { display:grid; grid-template-columns:30% 1fr; align-items:center; gap:14px; padding:16px 0; font-size:14px }
  .metrics div+div { border-left:0; border-top:1px solid var(--line) }
  .metrics b { margin:0; font-size:clamp(23px,7vw,34px); white-space:nowrap }
  .features,.features.thirds,.kind-rows,.kind-faq,.related,.terms { grid-template-columns:1fr; gap:12px }
  .kind-rows .heading h2,.kind-columns .heading h2,.kind-faq .heading h2 { font-size:var(--mobile-title) }
  .features article,.kind-cards+.kind-cards .features article { padding:18px 0; display:grid; grid-template-columns:auto 1fr; gap:14px; border-top:1px solid var(--line); background:white; border-radius:0 }
  .features { gap:0 }
  .features.odd:not(.thirds) article:first-child { padding:20px; display:flex; border-radius:14px; margin-bottom:12px }
  .features.odd:not(.thirds) article:first-child span { font-size:31px }
  .timeline li { grid-template-columns:50px 1fr; gap:0 18px }
  .timeline b { font-size:26px }
  .matrix { grid-template-columns:1fr; gap:20px }
  .matrix>div { border-top-width:1px }
  .accordion p { padding-right:0 }
  .terms,aside { padding:24px 20px }
}
@media(max-width:760px) {
  .features,.features.thirds { display:block }
  .sv-block .features article,
  .kind-cards+.kind-cards .features article,
  .features.odd:not(.thirds) article:first-child,
  .kind-cards+.kind-cards .features.odd:not(.thirds) article:first-child,
  .timeline li,.timeline li:last-child {
    display:flex; flex-direction:column; justify-content:flex-start; gap:14px;
    background:var(--soft); color:var(--ink); margin:0; border:0; border-radius:16px;
    padding:20px; overflow-wrap:anywhere;
  }
  .features.odd:not(.thirds) article:first-child p { color:#52524e }
  .features article span,.features.odd:not(.thirds) article:first-child span,.timeline b {
    color:var(--accent); font-size:26px; line-height:1; margin:0; font-weight:800;
  }
  .timeline b::before,.timeline b::after { display:none }
  .timeline p { margin:0 }
  .features h3,.timeline li h3 { font-size:21px; line-height:1.2 }
  .features p,.features li,.timeline p { font-size:16px; line-height:1.45 }
}
</style>
