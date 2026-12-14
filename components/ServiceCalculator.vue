<script setup>
import { computed, reactive, ref } from 'vue'
import { calculatorConfig as cfg } from '~/data/calculator'

const tgUrl = 'https://t.me/artemselifanov'
const maxUrl = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const fmt = n => `${new Intl.NumberFormat('ru-RU').format(n)} ₽`

const socials = reactive(Object.fromEntries(cfg.socials.platforms.map(p => [p, { on: false, posts: cfg.socials.postsRange.default }])))
const botType = ref('')
const ads = reactive(cfg.ads.systems.map(name => ({ name, on: false, campaigns: cfg.ads.campaignsRange.default })))
const adBudget = ref(cfg.ads.budgetRange.default)
const channels = reactive({ createTg: false, createMax: false, maintain: false, posts: cfg.channels.postsRange.default })
const site = reactive({ type: '', screens: cfg.site.landing.range.default, pages: cfg.site.multipage.range.default, products: cfg.site.shop.range.default, extras: Object.fromEntries(cfg.site.shopExtras.map(e => [e.id, false])) })
const seo = reactive({ type: '', pages: cfg.seo.pagesRange.default })
const copied = ref(false)

const lines = computed(() => {
  const out = []
  for (const p of cfg.socials.platforms) {
    const s = socials[p]
    if (!s.on) continue
    out.push({ name: `Соцсети: ${p}`, detail: `${s.posts} публикаций/мес`, once: 0, monthly: cfg.socials.baseMonthly + Math.max(0, s.posts - cfg.socials.basePosts) * cfg.socials.extraPostMonthly })
  }
  const bot = cfg.bots.types.find(b => b.id === botType.value)
  if (bot) out.push({ name: bot.name, detail: bot.desc, once: bot.price, monthly: 0 })
  for (const a of ads) {
    if (!a.on) continue
    out.push({ name: `Реклама: ${a.name}`, detail: `${a.campaigns} камп.`, once: cfg.ads.setupPerSystem, monthly: cfg.ads.monthlyPerSystem + Math.max(0, a.campaigns - 1) * cfg.ads.extraCampaignMonthly })
  }
  if (channels.createTg) out.push({ name: 'Канал Telegram', detail: 'Создание и оформление', once: cfg.channels.createPrice, monthly: 0 })
  if (channels.createMax) out.push({ name: 'Канал MAX', detail: 'Создание и оформление', once: cfg.channels.createPrice, monthly: 0 })
  if (channels.maintain) {
    const count = Math.max(1, (channels.createTg ? 1 : 0) + (channels.createMax ? 1 : 0))
    const per = cfg.channels.monthlyBase + Math.max(0, channels.posts - cfg.channels.basePosts) * cfg.channels.extraPostMonthly
    out.push({ name: 'Ведение канала', detail: `${count} кан., ${channels.posts} публикаций/мес`, once: 0, monthly: count * per })
  }
  if (site.type === 'landing') {
    out.push({ name: 'Лендинг', detail: `${site.screens} экранов`, once: cfg.site.landing.base + Math.max(0, site.screens - cfg.site.landing.baseScreens) * cfg.site.landing.perScreen, monthly: 0 })
  } else if (site.type === 'multipage') {
    out.push({ name: 'Многостраничный сайт', detail: `${site.pages} страниц`, once: cfg.site.multipage.base + Math.max(0, site.pages - cfg.site.multipage.basePages) * cfg.site.multipage.perPage, monthly: 0 })
  } else if (site.type === 'shop') {
    const extras = cfg.site.shopExtras.filter(e => site.extras[e.id])
    out.push({ name: 'Интернет-магазин', detail: `${site.products} товаров${extras.length ? `, ${extras.map(e => e.name).join(', ')}` : ''}`, once: cfg.site.shop.base + Math.max(0, site.products - cfg.site.shop.baseProducts) * cfg.site.shop.perProduct + extras.reduce((sum, e) => sum + e.price, 0), monthly: 0 })
  }
  if (seo.type === 'base') {
    out.push({ name: 'SEO: базовая оптимизация', detail: 'Первоначальная оптимизация', once: cfg.seo.baseOneTime, monthly: 0 })
  } else if (seo.type === 'complex') {
    out.push({ name: 'SEO: комплексное продвижение', detail: `${seo.pages} страниц в работе`, once: 0, monthly: cfg.seo.complexMonthlyBase + Math.max(0, seo.pages - cfg.seo.basePages) * cfg.seo.perPageMonthly })
  }
  return out
})

const totals = computed(() => ({
  once: lines.value.reduce((s, l) => s + l.once, 0),
  monthly: lines.value.reduce((s, l) => s + l.monthly, 0),
  budget: ads.some(a => a.on) ? adBudget.value : 0,
}))

const hasOverlap = computed(() => cfg.socials.platforms.some(p => socials[p].on) || ads.some(a => a.on) || seo.type !== '' || channels.maintain)
const showComplexHint = computed(() => hasOverlap.value && totals.value.monthly > 0)

const shareText = computed(() => {
  const parts = ['Здравствуйте! Хочу обсудить проект. Собрал состав в калькуляторе на сайте:', '']
  for (const l of lines.value) {
    const price = [l.once ? `разово ${fmt(l.once)}` : '', l.monthly ? `${fmt(l.monthly)}/мес` : ''].filter(Boolean).join(', ')
    parts.push(`• ${l.name} (${l.detail}) — ${price || 'по запросу'}`)
  }
  parts.push('', `Разовые работы: ${fmt(totals.value.once)}`, `Ежемесячное сопровождение: ${fmt(totals.value.monthly)}`)
  if (totals.value.budget) parts.push(`Рекламный бюджет: ${fmt(totals.value.budget)}/мес (оплачивается отдельно)`)
  return parts.join('\n')
})
const tgHref = computed(() => `${tgUrl}?text=${encodeURIComponent(shareText.value)}`)

function reset() {
  for (const p of cfg.socials.platforms) { socials[p].on = false; socials[p].posts = cfg.socials.postsRange.default }
  botType.value = ''
  for (const a of ads) { a.on = false; a.campaigns = cfg.ads.campaignsRange.default }
  adBudget.value = cfg.ads.budgetRange.default
  channels.createTg = false; channels.createMax = false; channels.maintain = false; channels.posts = cfg.channels.postsRange.default
  site.type = ''; site.screens = cfg.site.landing.range.default; site.pages = cfg.site.multipage.range.default; site.products = cfg.site.shop.range.default
  for (const e of cfg.site.shopExtras) site.extras[e.id] = false
  seo.type = ''; seo.pages = cfg.seo.pagesRange.default
  copied.value = false
}

async function copyText() {
  try {
    await navigator.clipboard.writeText(shareText.value)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = shareText.value
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>
<template>
  <div class="calc">
    <div class="calc-head">
      <div class="calc-label">КОНСТРУКТОР // КАЛЬКУЛЯТОР УСЛУГ</div>
      <h2>Соберите систему продвижения для своего бизнеса</h2>
      <p>Выберите необходимые инструменты и узнайте, сколько будет стоить их запуск и сопровождение.</p>
    </div>
    <div class="calc-grid">
      <div class="calc-groups">
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">01</span><h3>Социальные сети</h3></div>
          <p class="calc-hint">Можно выбрать несколько площадок. От 60 000 ₽/мес за одну площадку.</p>
          <div class="chips">
            <button v-for="p in cfg.socials.platforms" :key="p" type="button" class="chip" :class="{ on: socials[p].on }" :aria-pressed="socials[p].on" @click="socials[p].on = !socials[p].on">{{ p }}</button>
          </div>
          <div v-for="p in cfg.socials.platforms" :key="`${p}-range`" v-show="socials[p].on" class="range-row">
            <span>{{ p }} — публикаций в месяц</span>
            <input v-model.number="socials[p].posts" type="range" :min="cfg.socials.postsRange.min" :max="cfg.socials.postsRange.max" :step="cfg.socials.postsRange.step" :aria-label="p">
            <b>{{ socials[p].posts }}</b>
          </div>
        </section>
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">02</span><h3>Чат-боты и автоматизация</h3></div>
          <div class="opts">
            <button v-for="b in cfg.bots.types" :key="b.id" type="button" class="opt" :class="{ on: botType === b.id }" :aria-pressed="botType === b.id" @click="botType = botType === b.id ? '' : b.id"><b>{{ b.name }}</b><span>{{ b.desc }}</span></button>
          </div>
        </section>
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">03</span><h3>Реклама</h3></div>
          <p class="calc-hint">Стоимость работы специалиста — от 40 000 ₽/мес. Рекламный бюджет оплачивается отдельно площадкам.</p>
          <div class="chips">
            <button v-for="a in ads" :key="a.name" type="button" class="chip" :class="{ on: a.on }" :aria-pressed="a.on" @click="a.on = !a.on">{{ a.name }}</button>
          </div>
          <div v-for="a in ads" :key="`${a.name}-range`" v-show="a.on" class="range-row">
            <span>{{ a.name }} — рекламных кампаний</span>
            <input v-model.number="a.campaigns" type="range" :min="cfg.ads.campaignsRange.min" :max="cfg.ads.campaignsRange.max" :step="cfg.ads.campaignsRange.step" :aria-label="a.name">
            <b>{{ a.campaigns }}</b>
          </div>
          <div v-show="ads.some(a => a.on)" class="range-row">
            <span>Рекламный бюджет, ₽/мес</span>
            <input v-model.number="adBudget" type="range" :min="cfg.ads.budgetRange.min" :max="cfg.ads.budgetRange.max" :step="cfg.ads.budgetRange.step" aria-label="Рекламный бюджет">
            <b>{{ fmt(adBudget) }}</b>
          </div>
        </section>
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">04</span><h3>Мессенджеры и каналы</h3></div>
          <div class="chips">
            <button type="button" class="chip" :class="{ on: channels.createTg }" :aria-pressed="channels.createTg" @click="channels.createTg = !channels.createTg">Канал Telegram — создать</button>
            <button type="button" class="chip" :class="{ on: channels.createMax }" :aria-pressed="channels.createMax" @click="channels.createMax = !channels.createMax">Канал MAX — создать</button>
            <button type="button" class="chip" :class="{ on: channels.maintain }" :aria-pressed="channels.maintain" @click="channels.maintain = !channels.maintain">Ведение канала</button>
          </div>
          <div v-show="channels.maintain" class="range-row">
            <span>Публикаций в месяц</span>
            <input v-model.number="channels.posts" type="range" :min="cfg.channels.postsRange.min" :max="cfg.channels.postsRange.max" :step="cfg.channels.postsRange.step" aria-label="Публикации в канале">
            <b>{{ channels.posts }}</b>
          </div>
        </section>
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">05</span><h3>Сайт</h3></div>
          <p class="calc-hint">Создание сайтов — от 50 000 ₽ (разовая работа).</p>
          <div class="opts">
            <button type="button" class="opt" :class="{ on: site.type === 'landing' }" :aria-pressed="site.type === 'landing'" @click="site.type = site.type === 'landing' ? '' : 'landing'"><b>Лендинг</b><span>Одностраничный сайт под задачу</span></button>
            <button type="button" class="opt" :class="{ on: site.type === 'multipage' }" :aria-pressed="site.type === 'multipage'" @click="site.type = site.type === 'multipage' ? '' : 'multipage'"><b>Многостраничный сайт</b><span>Структура, тексты и страницы</span></button>
            <button type="button" class="opt" :class="{ on: site.type === 'shop' }" :aria-pressed="site.type === 'shop'" @click="site.type = site.type === 'shop' ? '' : 'shop'"><b>Интернет-магазин</b><span>Каталог и оформление заказов</span></button>
          </div>
          <div v-show="site.type === 'landing'" class="range-row">
            <span>Количество экранов</span>
            <input v-model.number="site.screens" type="range" :min="cfg.site.landing.range.min" :max="cfg.site.landing.range.max" :step="cfg.site.landing.range.step" aria-label="Экраны лендинга">
            <b>{{ site.screens }}</b>
          </div>
          <div v-show="site.type === 'multipage'" class="range-row">
            <span>Количество страниц</span>
            <input v-model.number="site.pages" type="range" :min="cfg.site.multipage.range.min" :max="cfg.site.multipage.range.max" :step="cfg.site.multipage.range.step" aria-label="Страницы сайта">
            <b>{{ site.pages }}</b>
          </div>
          <div v-show="site.type === 'shop'">
            <div class="range-row">
              <span>Количество товаров</span>
              <input v-model.number="site.products" type="range" :min="cfg.site.shop.range.min" :max="cfg.site.shop.range.max" :step="cfg.site.shop.range.step" aria-label="Товары магазина">
              <b>{{ site.products }}</b>
            </div>
            <div class="chips">
              <button v-for="e in cfg.site.shopExtras" :key="e.id" type="button" class="chip" :class="{ on: site.extras[e.id] }" :aria-pressed="site.extras[e.id]" @click="site.extras[e.id] = !site.extras[e.id]">{{ e.name }}</button>
            </div>
          </div>
        </section>
        <section class="calc-group">
          <div class="calc-group-head"><span class="calc-num">06</span><h3>SEO</h3></div>
          <div class="opts">
            <button type="button" class="opt" :class="{ on: seo.type === 'base' }" :aria-pressed="seo.type === 'base'" @click="seo.type = seo.type === 'base' ? '' : 'base'"><b>Базовая оптимизация</b><span>Первоначальная настройка</span></button>
            <button type="button" class="opt" :class="{ on: seo.type === 'complex' }" :aria-pressed="seo.type === 'complex'" @click="seo.type = seo.type === 'complex' ? '' : 'complex'"><b>Комплексное SEO</b><span>Ежемесячное продвижение</span></button>
          </div>
          <div v-show="seo.type === 'complex'" class="range-row">
            <span>Страниц в продвижении</span>
            <input v-model.number="seo.pages" type="range" :min="cfg.seo.pagesRange.min" :max="cfg.seo.pagesRange.max" :step="cfg.seo.pagesRange.step" aria-label="Страницы SEO">
            <b>{{ seo.pages }}</b>
          </div>
        </section>
      </div>
      <aside class="calc-result">
        <h3>Ваш расчёт</h3>
        <p v-if="!lines.length" class="calc-empty">Выберите услуги слева — здесь появится состав проекта и стоимость.</p>
        <ul v-else class="calc-lines">
          <li v-for="l in lines" :key="l.name">
            <span class="calc-line-name">{{ l.name }}<small>{{ l.detail }}</small></span>
            <span class="calc-line-price"><span v-if="l.once">{{ fmt(l.once) }} разово</span><span v-if="l.monthly">{{ fmt(l.monthly) }}/мес</span></span>
          </li>
        </ul>
        <div class="calc-totals">
          <div><span>Разовые работы</span><b>{{ totals.once ? fmt(totals.once) : '—' }}</b></div>
          <div><span>Ежемесячное сопровождение</span><b>{{ totals.monthly ? `${fmt(totals.monthly)}/мес` : '—' }}</b></div>
          <div><span>Рекламный бюджет (отдельно)</span><b>{{ totals.budget ? `${fmt(totals.budget)}/мес` : '—' }}</b></div>
          <div class="calc-grand"><span>Общая стоимость запуска</span><b>{{ totals.once ? fmt(totals.once) : '—' }}</b></div>
          <div class="calc-grand"><span>Общая ежемесячная стоимость</span><b>{{ totals.monthly ? `${fmt(totals.monthly)}/мес` : '—' }}</b></div>
        </div>
        <div v-if="showComplexHint" class="calc-complex">
          <b>Сравнение с комплексным маркетингом</b>
          <p v-if="totals.monthly > cfg.complexMonthly">Ваш набор уже дороже комплексного сопровождения — {{ fmt(cfg.complexMonthly) }}/мес под ключ со стратегией, контентом, сайтом, рекламой и аналитикой в единой системе.</p>
          <p v-else>Комплексный маркетинг — {{ fmt(cfg.complexMonthly) }}/мес: те же инструменты в единой системе со стратегией и аналитикой. Экономия не учитывается автоматически — сравните состав и обсудите со мной.</p>
          <a href="/services/kompleksnyj-marketing/">Подробнее о комплексном маркетинге →</a>
        </div>
        <div class="calc-cta">
          <a class="calc-tg" :href="tgHref" target="_blank" rel="noopener">Обсудить мой проект</a>
          <a class="calc-line-btn" :href="maxUrl" target="_blank" rel="noopener">Обсудить в MAX</a>
          <div class="calc-cta-row">
            <button type="button" class="calc-copy" @click="copyText">{{ copied ? 'Скопировано ✓' : 'Скопировать расчёт' }}</button>
            <button v-if="lines.length" type="button" class="calc-reset" @click="reset">Сбросить настройки</button>
          </div>
          <p class="calc-note">Предварительный расчёт. Точную стоимость зафиксируем в КП под вашу задачу; рекламный бюджет оплачивается площадкам отдельно.</p>
        </div>
      </aside>
    </div>
  </div>
</template>
<style scoped>
.calc{--ink:#111;--muted:#656565;--line:#c8c8c3;--accent:#2457ff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.calc-label{font-size:11px;color:var(--muted);margin-bottom:16px}
.calc-head h2{font-size:44px;line-height:1.08;letter-spacing:-.04em;margin:0 0 14px;font-weight:800;max-width:760px}
.calc-head p{font-size:16px;line-height:1.5;color:#333;margin:0 0 36px;max-width:640px}
.calc-grid{display:grid;grid-template-columns:1fr 340px;gap:36px;align-items:start}
.calc-group{border-top:1px solid var(--ink);padding:24px 0 30px}
.calc-group-head{display:flex;align-items:baseline;gap:16px;margin-bottom:8px}
.calc-num{font-size:20px;font-weight:500}
.calc-group-head h3{font-size:20px;margin:0;font-weight:800}
.calc-hint{font-size:13px;color:var(--muted);margin:0 0 16px}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:6px}
.chip{border:1px solid var(--ink);background:#fff;color:var(--ink);border-radius:999px;padding:9px 16px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:background .15s ease,color .15s ease}
.chip:hover{border-color:var(--accent);color:var(--accent)}
.chip.on{background:var(--ink);color:#fff}
.opts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.opt{text-align:left;border:1px solid var(--line);background:#fff;color:var(--ink);padding:16px;font:inherit;cursor:pointer;transition:border-color .15s ease,background .15s ease}
.opt b{display:block;font-size:15px;margin-bottom:6px}
.opt span{display:block;font-size:12px;line-height:1.45;color:var(--muted)}
.opt:hover{border-color:var(--accent)}
.opt.on{border:2px solid var(--ink);padding:15px}
.range-row{display:flex;align-items:center;gap:16px;margin-top:16px;font-size:13px}
.range-row span{flex:0 0 210px;color:#333}
.range-row input[type=range]{flex:1;accent-color:var(--ink);min-width:90px}
.range-row b{flex:0 0 92px;text-align:right;font-size:14px}
.calc-result{position:sticky;top:24px;border:1px solid var(--ink);background:#fff;padding:24px}
.calc-result h3{font-size:20px;margin:0 0 16px;font-weight:800}
.calc-empty{font-size:14px;line-height:1.55;color:var(--muted);margin:0 0 18px}
.calc-lines{list-style:none;margin:0 0 18px;padding:0}
.calc-lines li{display:flex;justify-content:space-between;gap:14px;border-top:1px solid var(--line);padding:10px 0;font-size:13px}
.calc-line-name small{display:block;color:var(--muted);font-size:11px;margin-top:2px}
.calc-line-price{text-align:right;font-weight:700;white-space:nowrap}
.calc-line-price span{display:block}
.calc-totals{border-top:2px solid var(--ink);padding-top:14px;margin-bottom:18px}
.calc-totals div{display:flex;justify-content:space-between;gap:14px;font-size:13px;padding:5px 0}
.calc-totals div span{color:#333}
.calc-grand{font-weight:800;font-size:14px}
.calc-complex{border:1px solid var(--line);background:#f4f3ef;padding:16px;margin-bottom:18px;font-size:13px;line-height:1.55}
.calc-complex b{display:block;margin-bottom:8px}
.calc-complex p{margin:0 0 10px}
.calc-complex a{color:var(--ink);font-weight:700;text-decoration:none}
.calc-complex a:hover{color:var(--accent)}
.calc-cta{display:flex;flex-direction:column;gap:10px}
.calc-tg{display:block;text-align:center;background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:999px;padding:13px 20px;text-decoration:none;font-weight:700;font-size:14px}
.calc-line-btn{display:block;text-align:center;border:1px solid var(--ink);color:var(--ink);border-radius:999px;padding:13px 20px;text-decoration:none;font-weight:700;font-size:14px;background:#fff}
.calc-tg:hover,.calc-line-btn:hover{border-color:var(--accent);color:var(--accent)}
.calc-tg:hover{background:var(--accent);color:#fff}
.calc-cta-row{display:flex;justify-content:space-between;gap:12px}
.calc-copy,.calc-reset{background:none;border:0;padding:4px 0;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.calc-copy:hover,.calc-reset:hover{color:var(--accent)}
.calc-note{font-size:11px;line-height:1.5;color:var(--muted);margin:6px 0 0}
@media(max-width:1000px){.opts{grid-template-columns:1fr 1fr}}
@media(max-width:900px){.calc-grid{grid-template-columns:1fr}.calc-result{position:static}}
@media(max-width:600px){.calc-head h2{font-size:32px}.opts{grid-template-columns:1fr}.range-row{flex-wrap:wrap}.range-row span{flex:1 0 100%}.range-row b{flex:0 0 auto}}
</style>
