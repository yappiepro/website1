<script setup>
import { ref } from 'vue'
import { trackClick } from '~/utils/analytics'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'

defineProps({ page: { type: Object, required: true } })
const openFaq = ref(-1)
const route = useRoute()
const track = (to) => trackClick('click_service_cta', { from_slug: route.path, to })
const sectionTitle = (section) => section.title || ({ cards: 'Основные направления работы.', rows: 'Сначала разобраться в ситуации.', steps: 'От задачи к результату.', columns: 'Связанные направления.' }[section.type] || '')
</script>

<template>
  <div class="service-editorial">
    <SiteHeader />
    <main>
      <section class="service-section hero">
        <div class="hero-copy">
          <div class="eyebrow">{{ page.eyebrow }}</div>
          <h1>{{ page.title }}</h1>
          <p class="hero-lead">{{ page.description }}</p>
          <p v-if="page.subline" class="hero-subline">{{ page.subline }}</p>
          <div class="hero-actions"><a class="button primary" :href="page.telegram" @click="track('telegram')">{{ page.cta || 'Обсудить задачу' }} — Telegram →</a><a class="button" :href="page.max" @click="track('max')">Написать в MAX →</a></div>
          <div class="contact-note">Telegram: <a :href="page.telegram">t.me/artemselifanov</a><span>•</span> MAX: <a :href="page.max">Написать в MAX</a></div>
        </div>
        <div class="hero-visual" :aria-label="page.visualLabel || page.title">
          <div class="visual-center">{{ page.visualCenter }}</div>
          <span v-for="(node, index) in page.nodes" :key="node" class="visual-node" :class="`node-${index + 1}`">{{ node }}</span>
          <span v-for="n in 6" :key="`arrow-${n}`" class="visual-arrow" :class="`arrow-${n}`">{{ n < 4 ? '↓' : '→' }}</span>
        </div>
      </section>

      <section v-for="(section, index) in page.sections" :key="section.title" class="service-section content-section" :class="[`kind-${section.type}`, { dark: section.dark }]">
        <div class="section-heading">
          <div><div class="eyebrow">{{ section.eyebrow || `0${index + 1} // ${page.sectionLabel || 'ПОДХОД И РЕЗУЛЬТАТ'}` }}</div><h2>{{ sectionTitle(section) }}</h2></div>
          <p v-if="section.lead" class="section-lead">{{ section.lead }}</p>
        </div>

        <div v-if="section.type === 'cards' || section.type === 'channels'" class="card-grid" :class="`cols-${section.columns || 3}`">
          <article v-for="(item, i) in section.items" :key="item.title" class="info-card">
            <span class="item-number">{{ item.number || `0${i + 1}` }}</span><h3>{{ item.title }}</h3><p>{{ item.text }}</p><small v-if="item.note">{{ item.note }}</small>
          </article>
        </div>
        <div v-else-if="section.type === 'steps'" class="step-grid">
          <article v-for="(item, i) in section.items" :key="item.title" class="step-card"><span>{{ item.number || `0${i + 1}` }}</span><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></article>
        </div>
        <div v-else-if="section.type === 'rows'" class="row-list">
          <article v-for="(item, i) in section.items" :key="item.title" class="row-item"><span>{{ item.number || `0${i + 1}` }}</span><div><h3>{{ item.title }}</h3><p>{{ item.text }}</p></div></article>
        </div>
        <div v-else-if="section.type === 'columns'" class="text-columns" :class="`cols-${section.columns || 2}`">
          <article v-for="item in section.items" :key="item.title"><h3>{{ item.title }}</h3><p>{{ item.text }}</p></article>
        </div>
        <div v-else-if="section.type === 'pricing'" class="price-panel"><div><span>{{ section.priceLabel || 'СТОИМОСТЬ УСЛУГИ' }}</span><strong>{{ section.price }}</strong><p>{{ section.text }}</p></div><p v-if="section.note" class="price-note">{{ section.note }}</p></div>
        <div v-else-if="section.type === 'faq'" class="faq-list"><article v-for="(item, i) in section.items" :key="item.title" class="faq-item"><button type="button" :aria-expanded="openFaq === i" @click="openFaq = openFaq === i ? -1 : i"><span>{{ item.title }}</span><b>{{ openFaq === i ? '−' : '+' }}</b></button><p v-if="openFaq === i">{{ item.text }}</p></article></div>
        <div v-else-if="section.type === 'callout'" class="callout"><h3>{{ section.calloutTitle }}</h3><p>{{ section.text }}</p><span v-if="section.note">{{ section.note }}</span></div>
      </section>
      <section class="service-section final-cta"><div><div class="eyebrow">ОБСУДИТЬ ПРОЕКТ // СВЯЗЬ</div><h2>{{ page.finalTitle || 'Начнём с вашей задачи.' }}</h2><p>{{ page.finalText || 'Расскажите, что хотите изменить в продвижении. Обсудим задачу, приоритеты и подходящий формат работы.' }}</p></div><div class="hero-actions"><a class="button primary" :href="page.telegram" @click="track('telegram')">Написать в Telegram →</a><a class="button" :href="page.max" @click="track('max')">Написать в MAX →</a></div></section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.service-editorial{--ink:#111;--muted:#666;--line:#d5d9df;background:#fff;color:var(--ink);font-family:Manrope,Arial,sans-serif}.service-section{max-width:1180px;margin:0 auto;box-sizing:border-box}.hero{min-height:510px;padding:74px 0 64px;display:grid;grid-template-columns:1.05fr .95fr;gap:50px;align-items:center}.eyebrow{font-size:11px;line-height:1.5;letter-spacing:.035em;text-transform:uppercase;color:var(--muted);margin-bottom:15px}.hero h1{font-size:clamp(50px,6.2vw,80px);line-height:.98;letter-spacing:-.06em;margin:0 0 24px;font-weight:800}.hero-lead{font-size:18px;line-height:1.55;max-width:620px;margin:0 0 15px}.hero-subline{font-size:14px;line-height:1.5;max-width:590px;margin:0 0 20px;color:#444}.hero-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}.button{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 15px;border:1px solid #111;color:#111;background:#fff;text-decoration:none;font-size:13px;font-weight:700}.button.primary{color:#fff;background:#111}.contact-note{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:#666;font-size:11px;margin-top:13px}.contact-note a{color:inherit;text-decoration:none}.hero-visual{height:320px;position:relative;border:1px solid var(--line);background:#fff;overflow:hidden}.hero-visual:before,.hero-visual:after{content:'';position:absolute;background:#777;opacity:.65}.hero-visual:before{left:18%;right:18%;top:50%;height:1px}.hero-visual:after{top:18%;bottom:18%;left:50%;width:1px}.visual-center,.visual-node{position:absolute;z-index:1;display:grid;place-items:center;text-align:center;background:#fff;border:1px solid #222;padding:10px 12px;font-size:12px;line-height:1.35}.visual-center{left:50%;top:50%;transform:translate(-50%,-50%);width:146px;min-height:62px;font-weight:800}.visual-node{width:128px;min-height:42px}.node-1{top:8%;left:50%;transform:translateX(-50%)}.node-2{right:5%;top:22%}.node-3{right:5%;bottom:22%}.node-4{bottom:8%;left:50%;transform:translateX(-50%)}.node-5{left:5%;bottom:22%}.node-6{left:5%;top:22%}.visual-arrow{position:absolute;z-index:2;background:#fff;font-size:17px;line-height:1}.arrow-1{top:23%;left:49%}.arrow-2{top:49%;right:28%}.arrow-3{bottom:24%;left:49%}.arrow-4{top:49%;left:28%}.arrow-5{display:none}.arrow-6{display:none}.content-section{padding:58px 0;border-top:1px solid var(--line)}.section-heading{display:flex;align-items:end;justify-content:space-between;gap:40px;margin-bottom:28px}.section-heading h2{font-size:clamp(30px,4vw,48px);line-height:1.08;letter-spacing:-.045em;max-width:820px;margin:0}.section-lead{max-width:380px;color:#444;font-size:15px;line-height:1.55;margin:0}.card-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.card-grid.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.card-grid.cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.card-grid.cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.info-card{padding:19px;border:1px solid var(--line);min-width:0}.item-number{font-size:12px;color:#666;display:block;margin-bottom:17px}.info-card h3,.text-columns h3,.row-item h3,.step-card h3{font-size:16px;line-height:1.35;margin:0 0 9px}.info-card p,.text-columns p,.row-item p,.step-card p{font-size:14px;line-height:1.55;color:#444;margin:0}.info-card small{display:block;color:#666;font-size:12px;line-height:1.5;margin-top:12px}.step-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:20px}.step-card{border-top:1px solid #222;padding-top:13px}.step-card>span{display:block;font-size:34px;font-weight:800;letter-spacing:-.05em;margin-bottom:14px}.row-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:35px}.row-item{display:grid;grid-template-columns:42px 1fr;gap:13px;border-top:1px solid var(--line);padding:16px 0}.row-item>span{font-size:13px;color:#666}.text-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.text-columns.cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.text-columns.cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.text-columns article{border-top:1px solid #222;padding-top:14px}.price-panel{border:1px solid #222;background:#fafafa;padding:25px;display:flex;justify-content:space-between;align-items:end;gap:30px}.price-panel span{display:block;color:#666;font-size:11px;letter-spacing:.04em;text-transform:uppercase;margin-bottom:9px}.price-panel strong{display:block;font-size:clamp(42px,6vw,72px);line-height:1;letter-spacing:-.06em}.price-panel p{max-width:570px;font-size:15px;line-height:1.5;margin:12px 0 0}.price-panel .price-note{max-width:340px;padding-left:22px;border-left:1px solid var(--line);color:#555}.faq-list{max-width:900px}.faq-item{border-bottom:1px solid var(--line)}.faq-item button{width:100%;display:flex;justify-content:space-between;gap:20px;border:0;background:none;color:inherit;padding:15px 0;text-align:left;font:inherit;font-size:15px;font-weight:700;cursor:pointer}.faq-item button b{font-size:18px;font-weight:400}.faq-item>p{font-size:14px;line-height:1.55;color:#444;max-width:760px;margin:0 0 15px}.callout{border:1px solid var(--line);padding:26px 30px;position:relative}.callout:before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:#111}.callout h3{font-size:20px;margin:0 0 10px}.callout p{font-size:15px;line-height:1.55;max-width:800px;margin:0}.callout span{display:block;color:#666;font-size:12px;line-height:1.5;margin-top:13px}.content-section.dark{background:#111;color:#fff;padding-left:28px;padding-right:28px}.dark .eyebrow{color:#aaa}.dark .info-card{border-color:#555}.dark .info-card p{color:#ccc}.dark .item-number{color:#aaa}.final-cta{padding:56px 28px 62px;background:#f5f5f5;display:flex;align-items:end;justify-content:space-between;gap:40px}.final-cta h2{font-size:clamp(38px,5vw,62px);line-height:1.02;letter-spacing:-.055em;max-width:760px;margin:0 0 14px}.final-cta p{max-width:620px;font-size:15px;line-height:1.55;margin:0}.final-cta .hero-actions{flex:none}.final-cta .button{white-space:nowrap}
@media(max-width:900px){.hero,.content-section,.final-cta{margin-left:20px;margin-right:20px}.hero{gap:26px;padding-top:54px}.card-grid.cols-5{grid-template-columns:repeat(3,minmax(0,1fr))}.step-grid{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:25px}}
@media(max-width:650px){.hero{grid-template-columns:1fr;padding:40px 0 42px;gap:22px;min-height:0}.hero h1{font-size:44px}.hero-lead{font-size:16px}.hero-visual{height:255px}.visual-node{width:100px;padding:7px;font-size:10px}.visual-center{width:118px;font-size:11px}.content-section{padding:40px 0}.section-heading{display:block;margin-bottom:22px}.section-heading h2{font-size:32px}.section-lead{margin-top:12px}.card-grid,.card-grid.cols-2,.card-grid.cols-4,.card-grid.cols-5,.step-grid,.row-list,.text-columns,.text-columns.cols-3,.text-columns.cols-4{grid-template-columns:1fr}.info-card{padding:16px}.item-number{margin-bottom:10px}.price-panel{display:block;padding:18px}.price-panel strong{font-size:42px}.price-panel .price-note{border-left:0;border-top:1px solid var(--line);padding:15px 0 0;margin-top:16px}.final-cta{display:block;padding:40px 18px}.final-cta h2{font-size:38px}.final-cta .hero-actions{flex-direction:column;align-items:stretch}.content-section.dark{padding-left:18px;padding-right:18px}}
.service-editorial .hero h1{font-size:clamp(42px,4.2vw,56px);line-height:1.02}
</style>
