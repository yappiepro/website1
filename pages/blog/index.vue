<template>
  <div class="blog-page">
    <div class="shell">
      <header id="topics" class="masthead" @keydown.esc="closeTopics" @focusout="onHeaderBlur">
        <div class="top-line">
          <a href="#fresh" class="brand" @click="menuOpen = false">Артём Селифанов <span>/ Блог</span></a>
          <nav class="topic-menu" aria-label="Разделы блога">
            <button ref="menuTrigger" type="button" class="all-topics" :aria-expanded="menuOpen" aria-controls="topic-directory" @click="menuOpen = !menuOpen">
              <LayoutGrid :size="16" /> Все темы <ChevronDown :size="14" />
            </button>
            <a v-for="topic in topics" :key="topic.id" :href="'#' + topic.id" @click="menuOpen = false">{{ topic.label }}</a>
          </nav>
          <div class="header-actions">
            <button id="archive" type="button" class="icon-button" aria-label="Поиск по блогу" @click="openSearch()"><Search :size="20" /></button>
            <a class="contact" href="https://t.me/artemselifanov" target="_blank" rel="noopener noreferrer">Связаться</a>
          </div>
        </div>
        <nav v-show="menuOpen" id="topic-directory" aria-label="Все темы блога">
          <div v-for="topic in topics" :key="topic.id" class="directory-group">
            <a :href="'#' + topic.id" @click="menuOpen = false">{{ topic.label }} <ArrowUpRight :size="15" /></a>
            <button v-for="cluster in topic.clusters" :key="cluster" type="button" @click="openSearch([cluster])">
              {{ getClusterName(cluster) }} <span>{{ counts[cluster] }}</span>
            </button>
          </div>
        </nav>
      </header>

      <main>
        <NuxtLink class="headline" :to="`/blog/${highlight.slug}/`">
          <div>
            <h1>Сколько стоит <span>разработка сайта<svg viewBox="0 0 480 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17 Q 180 -3 474 9 Q 257 6 46 20" /></svg></span></h1>
            <p>Сравниваем цены на лендинг, корпоративный сайт и интернет-магазин. Разбираем, за что вы платите и где можно сэкономить.</p>
            <strong>Читать разбор <ArrowUpRight :size="18" /></strong>
          </div>
          <picture>
            <source v-if="cover.avifSrcset" type="image/avif" :srcset="cover.avifSrcset" sizes="(max-width: 700px) 72vw, 40vw" />
            <img :src="cover.src" :style="cover.style" :srcset="cover.srcset" sizes="(max-width: 700px) 72vw, 40vw" :alt="cover.alt" fetchpriority="high" />
          </picture>
        </NuxtLink>
        <section id="fresh" class="fresh" aria-labelledby="fresh-title">
          <h2 id="fresh-title" class="sr-only">Избранные публикации</h2>
          <div class="fresh-grid">
            <MobileRail label="Избранные публикации" :count="lead.length">
              <Blog2Card v-for="(article, index) in lead" :key="article.slug" :article="article"
                :class="'slot-' + index" :variant="'tile'"
                :tone="['white', 'purple', 'cream', 'white'][index]"
                :priority="index < 2" />
            </MobileRail>
          </div>
          <aside class="reading-list" aria-label="Подборки статей">
            <div class="list-controls">
              <button type="button" :aria-pressed="!showLatest" @click="showLatest = false">Самое интересное</button>
              <button type="button" :aria-pressed="showLatest" @click="showLatest = true">Новое</button>
            </div>
            <ol>
              <li v-for="(article, index) in showLatest ? latest : picks" :key="article.slug">
                <NuxtLink :to="`/blog/${article.slug}/`">
                  <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
                  {{ article.title }}
                </NuxtLink>
              </li>
            </ol>
            <button class="section-link" type="button" @click="openSearch()">Все материалы <ArrowUpRight :size="16" /></button>
          </aside>
        </section>

        <template v-for="(topic, index) in topics" :key="topic.id">
          <section :id="topic.id" class="topic-section" :aria-labelledby="topic.id + '-title'">
            <div class="section-heading">
              <h2 :id="topic.id + '-title'">{{ topic.label }}</h2>
              <button type="button" class="section-link" @click="openSearch(topic.clusters)">Все материалы <ArrowUpRight :size="16" /></button>
            </div>
            <nav class="subtopics" :aria-label="'Темы раздела «' + topic.label + '»'">
              <button v-for="cluster in topic.clusters" :key="cluster" type="button" @click="openSearch([cluster])">{{ getClusterName(cluster) }}</button>
            </nav>
            <div class="topic-grid" :class="'grid-' + topic.id">
              <Blog2Card v-for="(article, cardIndex) in topic.articles" :key="article.slug" :article="article"
                :class="'slot-' + cardIndex" :variant="topic.variants[cardIndex]" :tone="topic.tones[cardIndex]"
                :excerpt="cardIndex === 0" />
              <ul v-if="topic.id === 'marketing'" class="quick-links">
                <li v-for="article in marketingLinks" :key="article.slug">
                  <NuxtLink :to="`/blog/${article.slug}/`">{{ article.title }} <ArrowUpRight :size="16" /></NuxtLink>
                </li>
              </ul>
            </div>
          </section>

          <aside v-if="index === 0" class="project-banner web-banner">
            <div>
              <p>Проект</p>
              <h2>Веб-разработка</h2>
              <span>Создаём сайты для бизнеса</span>
            </div>
            <NuxtLink to="/services/sozdanie-sajtov/">Подробнее <ArrowUpRight :size="17" /></NuxtLink>
            <picture>
              <source type="image/avif" srcset="/images/blog/editorial-hq/responsive/web-project-480.avif 480w, /images/blog/editorial-hq/responsive/web-project-960.avif 960w, /images/blog/editorial-hq/responsive/web-project-1536.avif 1536w" sizes="(max-width: 650px) 28vw, 26vw" />
              <img src="/images/blog/editorial-hq/web-project.webp" srcset="/images/blog/editorial-hq/responsive/web-project-480.webp 480w, /images/blog/editorial-hq/responsive/web-project-960.webp 960w" sizes="(max-width: 650px) 28vw, 26vw" alt="" loading="lazy" />
            </picture>
          </aside>
          <aside v-if="index === 1" class="project-banner network-banner">
            <div>
              <p>Спецпроект</p>
              <h2>Нескучный Нетворкинг</h2>
              <span>Сообщество для предпринимателей</span>
            </div>
            <NuxtLink to="/networking/">Подробнее <ArrowUpRight :size="17" /></NuxtLink>
            <picture>
              <source type="image/avif" srcset="/images/blog/editorial-hq/responsive/community-480.avif 480w, /images/blog/editorial-hq/responsive/community-960.avif 960w, /images/blog/editorial-hq/responsive/community-1536.avif 1536w" sizes="(max-width: 650px) 28vw, 26vw" />
              <img src="/images/blog/editorial-hq/community.webp" srcset="/images/blog/editorial-hq/responsive/community-480.webp 480w, /images/blog/editorial-hq/responsive/community-960.webp 960w" sizes="(max-width: 650px) 28vw, 26vw" alt="" loading="lazy" />
            </picture>
          </aside>
        </template>

        <section class="topic-section" aria-labelledby="guide-title">
          <div class="section-heading">
            <h2 id="guide-title">Статьи по задачам</h2>
            <button type="button" class="section-link" @click="openSearch()">Все материалы <ArrowUpRight :size="16" /></button>
          </div>
          <table class="guide" aria-labelledby="guide-title">
            <thead><tr><th scope="col">Задача</th><th scope="col">Тема</th><th scope="col">Что почитать</th></tr></thead>
            <tbody>
              <tr v-for="{ task, article } in guide" :key="article.slug">
                <th scope="row">{{ task }}</th>
                <td>{{ getClusterName(article.cluster) }}</td>
                <td><NuxtLink :to="`/blog/${article.slug}/`">{{ article.title }} <ArrowUpRight :size="16" /></NuxtLink></td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <footer class="footer">
        <div><strong>Артём Селифанов / Блог</strong><p>Маркетинг и развитие бизнеса</p></div>
        <nav aria-label="Разделы в подвале"><a v-for="topic in topics" :key="topic.id" :href="'#' + topic.id">{{ topic.label }}</a></nav>
        <div><a href="https://t.me/artemselifanov" target="_blank" rel="noopener noreferrer">Telegram</a><NuxtLink to="/">Обо мне</NuxtLink></div>
      </footer>
    </div>

    <dialog ref="searchDialog" aria-labelledby="search-title" class="search-dialog" @close="searchOpen = false" @click.self="closeSearch">
      <div class="dialog-inner">
        <div class="dialog-heading"><h2 id="search-title">{{ searchTitle }}</h2><button class="icon-button" type="button" aria-label="Закрыть" @click="closeSearch"><X :size="22" /></button></div>
        <input ref="searchInput" v-model="query" type="search" placeholder="Название или тема" aria-label="Название или тема" />
        <div v-if="searchOpen" class="search-results">
          <NuxtLink v-for="article in results" :key="article.slug" :to="`/blog/${article.slug}/`" @click="closeSearch">
            <span>{{ article.category }}</span><strong>{{ article.title }}</strong>
          </NuxtLink>
          <p v-if="!results.length">Материалы не найдены.</p>
        </div>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import MobileRail from '~/components/ui/MobileRail.vue'
import { computed, nextTick, onMounted, ref } from 'vue'
import { ArrowUpRight, ChevronDown, LayoutGrid, Search, X } from 'lucide-vue-next'
import { articles, getClusterName } from '~/data/blog-meta.js'
import { getBlog2ImageSources } from '~/utils/blog2ImageSources.js'
import Blog2Card from '~/components/blog/Blog2Card.vue'

defineOptions({ name: 'BlogPreview' })

const sorted = [...articles].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
const counts = Object.create(null)
for (const article of articles) counts[article.cluster] = (counts[article.cluster] || 0) + 1
const bySlug = new Map(articles.map(article => [article.slug, article]))
const selectArticles = slugs => slugs.map(slug => bySlug.get(slug)).filter(Boolean)
const lead = selectArticles([
  'skolko-stoit-razrabotka-sayta', 'kak-zakazat-razrabotku-sayta',
  'kak-pisat-stati', 'kontent-marketing-dlya-privlecheniya-klientov', 'ii-dlya-analitiki'
])
const highlight = lead.shift()
const cover = getBlog2ImageSources(highlight.slug, highlight.coverImage || highlight.image)
const picks = selectArticles([
  'kak-prodat-svoi-uslugi', 'klyuchevye-metriki-biznesa', 'ii-dlya-sozdaniya-sayta',
  'kak-razvit-set-kontaktov', 'kak-vesti-blog', 'kak-sozdat-onlayn-kurs'
])
const marketingLinks = selectArticles(['seo-dlya-biznesa', 'smm-dlya-biznesa', 'kak-vesti-telegram-kanal'])
const guide = [
  ['Проверить идею', 'mvp-mobilnogo-prilozheniya'],
  ['Спланировать сайт', 'prototip-sayta'],
  ['Привлечь клиентов', 'yandex-direct-dlya-biznesa'],
  ['Запустить рассылку', 'kak-sobrat-bazu-podpischikov'],
  ['Автоматизировать ответы', 'chat-bot-v-telegram'],
  ['Организовать работу', 'sistema-zadach']
].map(([task, slug]) => ({ task, article: bySlug.get(slug) })).filter(row => row.article)
const definitions = [
  {
    id: 'sites', label: 'Создание сайтов', clusters: ['razrabotka-saytov', 'sozdanie-saytov', 'veb-razrabotka', 'ux-ui', 'nocode', 'mobilnye-prilozheniya'],
    slugs: ['tehnicheskoe-zadanie-na-razrabotku-sayta', 'kak-vybrat-domen-i-hosting', 'sozdanie-sayta-dlya-biznesa', 'razrabotka-internet-magazina', 'platformy-dlya-sozdaniya-saytov'],
    variants: ['feature', 'tile', 'tile', 'row', 'text'], tones: ['white', 'purple', 'white', 'white', 'cream']
  },
  {
    id: 'marketing', label: 'Маркетинг и контент', clusters: ['kontent-marketing', 'seo', 'smm', 'telegram-marketing', 'email-marketing', 'kontekstnaya-reklama'],
    slugs: ['strategiya-kontent-marketinga', 'chto-takoe-kontent-marketing', 'kontent-dlya-b2b'],
    variants: ['wide', 'tile', 'text'], tones: ['white', 'coral', 'cream']
  },
  {
    id: 'personal', label: 'Личный бренд', clusters: ['lichnyy-brend', 'monetizatsiya-ekspertnosti', 'networking'],
    slugs: ['lichnyy-brend-v-socsetyah', 'kak-sozdat-lichnyy-brend', 'upakovka-lichnogo-brenda', 'pozitsionirovanie-eksperta'],
    variants: ['feature', 'row', 'row', 'text'], tones: ['white', 'lilac', 'white', 'cream']
  },
  {
    id: 'ai', label: 'ИИ и автоматизация', clusters: ['iskusstvennyy-intellekt', 'chat-boty', 'analitika', 'upravlenie-proektami'],
    slugs: ['avtomatizatsiya-biznesa-ii', 'ii-dlya-biznesa', 'ii-agenty-dlya-biznesa', 'chat-bot-dlya-biznesa', 'prompt-inzhiniring'],
    variants: ['feature', 'side', 'text', 'text', 'text'], tones: ['white', 'purple', 'lilac', 'cream', 'white']
  }
]
const used = new Set([highlight, ...lead, ...marketingLinks, ...guide.map(row => row.article)].map(article => article.slug))
const topics = definitions.map(topic => {
  const preferred = selectArticles(topic.slugs)
  const pool = [...preferred, ...sorted.filter(article => topic.clusters.includes(article.cluster))]
  const selected = []
  for (const article of pool) {
    if (used.has(article.slug)) continue
    selected.push(article)
    used.add(article.slug)
    if (selected.length === topic.variants.length) break
  }
  return { ...topic, articles: selected }
})

const latest = sorted.slice(0, 6)
const showLatest = ref(false)
const menuOpen = ref(false)
const menuTrigger = ref(null)
function closeTopics() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menuTrigger.value?.focus()
}
function onHeaderBlur(event) {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) menuOpen.value = false
}
const searchDialog = ref(null)
const searchOpen = ref(false)
const searchInput = ref(null)
const query = ref('')
const selectedClusters = ref([])
const searchTitle = computed(() => {
  const clusters = selectedClusters.value
  if (clusters.length === 1) return getClusterName(clusters[0])
  return topics.find(topic => topic.clusters[0] === clusters[0])?.label || 'Поиск материалов'
})
const results = computed(() => {
  const term = query.value.trim().toLocaleLowerCase('ru')
  return sorted.filter(article =>
    (!selectedClusters.value.length || selectedClusters.value.includes(article.cluster)) &&
    (!term || [article.title, article.category, article.description].some(value => value?.toLocaleLowerCase('ru').includes(term)))
  )
})
async function openSearch(clusters = []) {
  closeTopics()
  searchOpen.value = true
  selectedClusters.value = clusters
  query.value = ''
  await nextTick()
  searchDialog.value?.showModal()
  searchInput.value?.focus()
}
function closeSearch() { searchDialog.value?.close() }

// Article navigation also links directly to the directory and filtered results.
const route = useRoute()
onMounted(() => {
  if (route.hash === '#topics') menuOpen.value = true
  if (route.hash !== '#archive') return
  const key = route.query.topic
  const group = topics.find(topic => topic.id === key)
  openSearch(typeof key === 'string' && counts[key] ? [key] : group?.clusters)
})

useHead({ link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/blog/' }] })
useSeoMeta({
  title: 'Блог Артёма Селифанова',
  description: 'Практика маркетинга, создания сайтов и развития бизнеса.',
  ogTitle: 'Блог Артёма Селифанова',
  ogDescription: 'Практика маркетинга, создания сайтов и развития бизнеса.',
  ogUrl: 'https://artemselifanov.ru/blog/',
  ogImage: 'https://artemselifanov.ru/images/blog/editorial-hq/web-project.webp',
  twitterCard: 'summary_large_image'
})
</script>

<style scoped>
.blog-page { background: #fff; color: #141412; font-family: Manrope, Arial, sans-serif; min-height: 100vh; }
.blog-page * { box-sizing: border-box; }
.blog-page :where(h1,h2,h3,p) { margin: 0; }
.blog-page a { color: inherit; text-decoration: none; }
.blog-page button { font-family: inherit; cursor: pointer; }
.blog-page :where(a,button,input):focus-visible { outline: 2px solid #d44100; outline-offset: 3px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.shell { width: min(100% - clamp(32px, 7vw, 100px), 1180px); margin-inline: auto; }
#archive { scroll-margin-top: 80px; }
.top-line { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 68px; border-bottom: 1px solid #deded9; }
.brand { font-size: clamp(16px, 1.4vw, 21px); font-weight: 850; letter-spacing: -.055em; white-space: nowrap; }
.brand span { color: #d44100; }
.topic-menu, .header-actions { display: flex; align-items: center; gap: clamp(12px, 1.5vw, 24px); }
.topic-menu { flex-wrap: wrap; }
.topic-menu a { font-size: 14px; font-weight: 650; white-space: nowrap; }
.topic-menu a:hover, .section-link:hover { color: #d44100; }
.header-actions { gap: 10px; }
.icon-button { border: 0; background: transparent; padding: 8px; display: grid; place-items: center; color: inherit; }
.header-actions .contact { background: #141412; color: white; border-radius: 32px; padding: 9px 14px; font-size: 14px; font-weight: 700; white-space: nowrap; }
.header-actions .contact:hover { background: #9e3000; }
.all-topics, .subtopics button { font-weight: 700; font-size: 13px; padding: 7px 11px; border-radius: 32px; background: #f5f5f2; line-height: 1.35; }
.all-topics { display: inline-flex; gap: 7px; align-items: center; background: #fff0e6; color: #b63700; white-space: nowrap; }
.all-topics[aria-expanded=true] svg:last-child { transform: rotate(180deg); }
.all-topics[aria-expanded=true], .all-topics:hover, .subtopics button:hover { color: white; background: #d44100; }
#topic-directory { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.5vw; padding: 20px 0; border-bottom: 1px solid #deded9; }
.directory-group a, .directory-group button { display: flex; align-items: center; gap: 6px; font-size: 14px; padding: 7px 6px; line-height: 1.35; text-align: left; }
.directory-group a { font-weight: 800; color: #d44100; margin-bottom: 3px; }
.directory-group button { width: 100%; justify-content: space-between; font-weight: 600; }
.directory-group span { color: #646d81; font-size: 12px; font-variant-numeric: tabular-nums; }
.subtopics { display: flex; flex-wrap: wrap; gap: 6px; margin: -2px 0 16px; }
.fresh { padding-top: 20px; display: grid; grid-template-columns: minmax(0, 1fr) clamp(284px, 24vw, 350px); gap: clamp(20px, 2vw, 32px); scroll-margin-top: 80px; }
.reading-list { display: flex; flex-direction: column; min-width: 0; }
.list-controls { display: flex; align-items: center; gap: 20px; border-bottom: 1px solid #deded9; }
.list-controls button { font-size: clamp(16px, 1.32vw, 20px); font-weight: 780; letter-spacing: -.035em; padding: 4px 0 11px; color: #585853; border-bottom: 3px solid transparent; margin-bottom: -1px; }
.list-controls button[aria-pressed=true] { border-color: #d44100; color: #141412; }
.list-controls button:hover { color: #d44100; }
.reading-list ol, .quick-links { display: grid; list-style: none; margin: 0; padding: 0; }
.reading-list ol { flex: 1; grid-template-rows: repeat(6, auto); }
.reading-list li, .quick-links li { display: flex; border-bottom: 1px solid #deded9; }
.reading-list li a, .quick-links a { flex: 1; display: flex; align-items: center; gap: 14px; padding: 11px 5px; font-size: clamp(14px, 1.1vw, 16px); line-height: 1.33; font-weight: 690; letter-spacing: -.02em; }
.reading-list li span { font-size: 16px; color: #d44100; font-variant-numeric: tabular-nums; font-weight: 750; }
.reading-list .section-link { margin-top: 14px; align-self: flex-start; color: #d44100; }
.quick-links { grid-area: d; }
.quick-links svg, .guide svg { flex: none; color: #d44100; }
.quick-links a, .guide a { justify-content: space-between; }
.reading-list li a:hover, .quick-links a:hover, .directory-group :is(a,button):hover, .guide tbody tr:is(:hover,:focus-within) { color: #b63700; background: #f0f4ff; }
.fresh-grid, .topic-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: clamp(12px, 1.2vw, 18px); }
.fresh-grid { grid-template-areas: "a a a a a a b b b b b b" "c c c c c c d d d d d d"; }
.slot-0 { grid-area: a; } .slot-1 { grid-area: b; } .slot-2 { grid-area: c; } .slot-3 { grid-area: d; } .slot-4 { grid-area: e; }
.topic-section { margin-top: clamp(30px, 3.4vw, 50px); border-top: 1px solid #deded9; padding-top: 26px; scroll-margin-top: 12px; }
.section-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 14px; }
.section-heading h2 { font-size: clamp(25px, 3vw, 42px); line-height: 1.15; font-weight: 800; letter-spacing: -.05em; }
.section-link { display: inline-flex; align-items: center; gap: 4px; background: none; border: 0; padding: 0; font-size: 14px; font-weight: 700; white-space: nowrap; }
.grid-sites { grid-template-areas: "a a a a a a b b b c c c" "a a a a a a d d d d e e"; }
.grid-marketing { grid-template-areas: "a a a a a b b b d d d d" "a a a a a c c c d d d d"; }
.grid-personal { grid-template-areas: "a a a a a a b b b b b b" "a a a a a a c c c c c c" "a a a a a a d d d d d d"; }
.grid-ai { grid-template-areas: "a a a a a a a a b b b b" "c c c c d d d d e e e e"; }
.topic-grid :deep(.variant-feature .story-link) { height: 100%; }
.topic-grid :deep(.variant-feature .story-image) { flex: 1; min-height: 145px; }
.grid-personal .slot-0 :deep(img) { object-position: center 23%; }
@media (min-width: 881px) {
  .grid-personal .slot-0 :deep(.story-image) { min-height: clamp(180px, 17vw, 240px); }
  .grid-ai .slot-0 :deep(.story-image) { min-height: clamp(190px, 19vw, 265px); }
}
.project-banner { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(150px, 26%); align-items: center; gap: 18px; padding-left: clamp(16px, 1.8vw, 26px); overflow: hidden; border-radius: 14px; margin-top: clamp(22px, 2.5vw, 36px); color: white; }
.project-banner > div { padding: 14px 0; }
.project-banner picture { display: block; min-width: 0; }
.project-banner img { width: 100%; height: clamp(100px, 9vw, 135px); object-fit: contain; background: #f6eddb; display: block; }
.web-banner { background: #d44100; }
.network-banner { background: #141412; }
.project-banner p { font-size: 12px; font-weight: 700; opacity: .85; }
.project-banner h2 { font-size: clamp(21px, 2.2vw, 32px); letter-spacing: -.045em; line-height: 1.15; }
.project-banner span { font-size: 15px; }
.project-banner a { display: inline-flex; align-items: center; gap: 6px; background: white; color: #141412; padding: 9px 13px; border-radius: 8px; font-size: 14px; font-weight: 700; white-space: nowrap; }
.guide { border-collapse: collapse; width: 100%; text-align: left; font-size: 15px; line-height: 1.4; }
.guide th, .guide td { padding: 13px 12px; border-bottom: 1px solid #deded9; }
.guide thead { color: #565e6c; background: #f5f5f2; font-size: 13px; }
.guide tbody tr { position: relative; }
.guide td:first-of-type { font-size: 13px; color: #565e6c; }
.guide a { display: flex; align-items: center; gap: 12px; font-weight: 620; }
.guide a::after { content: ''; position: absolute; inset: 0; }
.project-banner h2 { font-weight: 780; }
.project-banner a:hover { background: #fff0e6; }
.footer { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 20px; margin-top: 32px; padding: 24px 0; border-top: 1px solid #deded9; }
.footer strong { font-size: 19px; letter-spacing: -.04em; }
.footer p, .footer a { color: #585853; font-size: 14px; }
.footer a { display: block; padding: 3px 0; }
.search-dialog { border: 1px solid #dfe1e4; border-radius: 16px; width: min(600px, calc(100% - 32px)); max-height: 80vh; padding: 0; color: #141412; background: white; margin: auto; }
.search-dialog::backdrop { background: #10172580; }
.dialog-inner { padding: 22px; }
.dialog-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dialog-heading h2 { font-size: 24px; font-weight: 800; }
.dialog-inner input { width: 100%; margin: 14px 0; padding: 12px; border: 1px solid #aeb3bd; border-radius: 8px; font: inherit; }
.search-results { max-height: 48vh; overflow-y: auto; }
.search-results a { display: block; padding: 10px 0; border-bottom: 1px solid #e4e6e9; }
.search-results span, .search-results strong { display: block; }
.search-results span { font-size: 12px; color: #585853; }
@media (max-width: 1190px) {
  .top-line { flex-wrap: wrap; gap: 0 16px; padding: 10px 0; }
  .topic-menu { order: 3; width: 100%; padding-top: 10px; gap: 8px 18px; }
  .grid-sites { grid-template-areas: "a a a a a b b b b c c c" "a a a a a d d d d e e e"; }
}
@media (max-width: 1000px) {
  .fresh { grid-template-columns: minmax(0, 1fr); }
  .reading-list ol { grid-template-rows: auto; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 22px; }
  #topic-directory { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid-marketing { grid-template-areas: "a a a a a a a b b b b b" "a a a a a a a c c c c c" "d d d d d d d d d d d d"; }
}
@media (max-width: 850px) {
  .fresh-grid, .topic-grid { grid-template-areas: none; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fresh-grid .story, .topic-grid > * { grid-area: auto; }
  .topic-grid > .slot-0, .topic-grid > .quick-links, .grid-personal > .slot-3 { grid-column: 1 / -1; }
  .topic-grid :deep(.variant-feature .story-image) { flex: none; height: 190px; }
  .grid-personal > .variant-row { grid-column: 1 / -1; }
  .guide tr { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 5px; padding: 12px 4px; border-bottom: 1px solid #deded9; }
  .guide td, .guide th { padding: 0; border: 0; }
  .guide td:last-child { grid-column: 1/-1; }
  .guide thead { display: none; }
}
@media (max-width: 650px) {
  .shell { width: calc(100% - 28px); }
  .brand { font-size: 15px; }
  .header-actions { gap: 3px; }
  .header-actions .contact { padding: 8px; font-size: 12px; }
  .topic-menu { display: grid; grid-template-columns: auto 1fr 1fr; gap: 6px 12px; }
  .all-topics { grid-row: span 2; padding: 10px 8px; gap: 4px; }
  .all-topics svg:first-child { display: none; }
  .topic-menu a { font-size: 13px; white-space: normal; line-height: 1.3; }
  .directory-group a, .directory-group button { font-size: 13px; padding: 9px 3px; overflow-wrap: anywhere; }
  .fresh-grid, .topic-grid { gap: 10px; }
  .topic-grid > .variant-row, .grid-ai > .slot-1, .grid-ai > .slot-4 { grid-column: 1 / -1; }
  .grid-sites > .slot-4 { grid-column: 1 / -1; }
  .reading-list ol { grid-template-columns: 1fr; }
  .section-link { font-size: 12px; }
  .subtopics button { font-size: 12px; padding: 6px 9px; }
  .project-banner { grid-template-columns: minmax(0, 1fr) 28%; gap: 10px; padding-left: 14px; }
  .project-banner a { grid-column: 1; grid-row: 2; justify-self: start; margin-bottom: 12px; }
  .project-banner picture { grid-column: 2; grid-row: 1 / 3; align-self: stretch; }
  .project-banner img { height: 100%; min-height: 100px; }
  .footer { grid-template-columns: 1fr 1fr; }
  .footer > div:first-child { grid-column: 1 / -1; }
}
@media (max-width: 390px) {
  .brand { font-size: 13px; }
  .top-line { column-gap: 4px; }
  .topic-menu { gap: 6px 8px; }
  .topic-menu a { font-size: 12px; }
  .section-heading { align-items: center; }
  .section-heading h2 { font-size: 20px; }
  #topic-directory { grid-template-columns: 1fr; }
  .directory-group button { padding: 8px; }
}
@media (max-width: 355px) {
  .fresh-grid, .topic-grid { grid-template-columns: minmax(0, 1fr); }
  .fresh-grid > * :deep(.story-link) { flex-direction: row; align-items: center; }
  .fresh-grid > * :deep(.story-image) { height: auto; width: 31%; align-self: stretch; min-height: 84px; }
}
.headline { display:grid; grid-template-columns:1fr 1.08fr; gap:4%; align-items:center; padding:34px 0; border-bottom:1px solid #141412 }
.headline picture { display:block; min-width:0 }
.headline img { width:100%; aspect-ratio:1.75; object-fit:cover; border-radius:15px }
.headline h1 { font-size:clamp(36px,4.35vw,62px); font-weight:800; letter-spacing:-.06em; line-height:1.06 }
.headline h1 span { display:inline-block; position:relative }
.headline svg:not(.lucide) { position:absolute; left:0; bottom:-.22em; height:.27em; width:100%; fill:#d44100 }
.headline p { font-size:clamp(15px,1.3vw,18px); max-width:48ch; color:#494944; line-height:1.5; margin:28px 0 18px }
.headline strong { display:inline-flex; align-items:center; gap:10px; background:#141412; color:white; border-radius:32px; padding:12px 20px; font-size:15px }
.headline:hover strong { background:#d44100 }
.fresh { padding-top:28px }
.fresh-grid :deep(.story-image) { height:clamp(128px,11vw,165px) }
.fresh-grid :deep(h3) { font-weight:800; letter-spacing:-.04em }
.topic-menu .all-topics,.project-banner a { border-radius:30px }
@media(max-width:700px) {
  .headline { grid-template-columns:1fr; gap:16px; padding:20px 0 }
  .headline picture { grid-row:1 }
  .headline img { aspect-ratio:2 }
  .headline h1 { font-size:clamp(30px,8.9vw,44px); text-wrap:balance }
  .headline p { margin:20px 0 12px }
  .fresh-grid :deep(.story-image) { height:clamp(92px,27vw,140px) }
  .fresh-grid :deep(.story-copy) { padding:12px 10px }
  .fresh-grid :deep(h3) { font-size:15px }
}
@media(max-width:355px) {
  .fresh-grid :deep(.story-image) { height:auto }
}
@media (max-width:760px) {
  .fresh-grid { display:block; --rail-edge:14px }
  .fresh-grid .story { border:1px solid #e8e8e4; border-radius:16px }
  .fresh-grid .story :deep(.story-link) { flex-direction:column; align-items:stretch }
  .fresh-grid .story :deep(.story-image) { width:100%; height:clamp(155px,46vw,250px); border-radius:0 }
  .fresh-grid .story :deep(.story-copy) { padding:16px 18px 20px }
  .fresh-grid .story :deep(h3) { font-size:clamp(20px,5.5vw,25px); line-height:1.17 }
}
@media (max-width:650px) {
  .topic-menu,.subtopics { display:flex; flex-wrap:nowrap; overflow-x:auto; scrollbar-width:none; overscroll-behavior-x:contain; gap:8px }
  .topic-menu a,.topic-menu button,.subtopics button { flex:none; display:flex; align-items:center; min-height:44px; font-size:14px; white-space:nowrap; padding-inline:12px }
  .topic-menu a { padding-inline:6px }
  .reading-list li a,.quick-links a { font-size:16px; padding-block:14px }
  .section-link,.icon-button { min-height:44px; font-size:14px }
  .section-heading { align-items:center; flex-wrap:wrap; gap:0 12px; margin-bottom:10px }
  .section-heading h2 { font-size:24px }
  .topic-grid { grid-template-columns:minmax(0,1fr) }
  .topic-grid .story:not(.slot-0) :deep(.story-link) { flex-direction:row; align-items:stretch }
  .topic-grid .story:not(.slot-0) :deep(.story-image) { width:31%; height:auto; min-height:92px }
  .topic-grid .story:not(.slot-0) :deep(.story-copy) { align-self:center; padding:14px }
  .topic-grid .story:not(.slot-0) :deep(h3) { font-size:17px }
  .topic-grid .story.slot-0 :deep(.story-image) { height:clamp(155px,46vw,230px) }
}
</style>
