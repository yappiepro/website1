<template>
  <div class="reading-page">
    <ArticleScrollProgress />
    <header class="masthead">
      <NuxtLink to="/blog/" class="brand">Артём Селифанов <span>/ Блог</span></NuxtLink>
      <nav aria-label="Навигация блога">
        <NuxtLink to="/blog/#topics" class="topics"><LayoutGrid :size="16" aria-hidden="true" /> Все темы</NuxtLink>
        <NuxtLink to="/blog/#archive" class="all-posts">Все статьи</NuxtLink>
      </nav>
      <div class="actions">
        <NuxtLink to="/blog/#archive" class="search" aria-label="Поиск по блогу"><Search :size="20" /></NuxtLink>
        <a class="contact" href="https://t.me/artemselifanov" target="_blank" rel="noopener noreferrer">Связаться</a>
      </div>
    </header>

    <main>
      <article>
        <header class="article-header">
          <h1>{{ article.h1 || article.title }}</h1>
          <div class="meta">
            <NuxtLink class="category meta-item" :to="`/blog/?topic=${article.cluster}#archive`">{{ article.category }}</NuxtLink>
            <time v-if="article.date" class="meta-item" :datetime="article.date">Опубликовано {{ formatDate(article.date) }}</time>
            <time v-if="article.updated && article.updated !== article.date" class="meta-item" :datetime="article.updated">Обновлено {{ formatDate(article.updated) }}</time>
            <span class="meta-item">{{ minutes }} мин чтения</span>
            <span class="meta-item views" :title="viewsTitle" :aria-label="viewsTitle">
              <Eye :size="16" aria-hidden="true" /> {{ visits === undefined ? '' : '≈ ' }}{{ formatViewCount(visits ?? demoVisits) }}
            </span>
          </div>
          <figure v-if="heroImage" class="cover-figure">
            <div class="cover">
              <img :src="heroSources.src" :srcset="heroSources.srcset" sizes="(max-width: 700px) calc(81vw - 29px), 520px"
                :style="heroSources.style" :alt="heroSources.alt || article.imageAlt || ''" fetchpriority="high" />
            </div>
          </figure>
        </header>

        <div class="column">
          <div id="article-reading-body" class="article-reading-body" @click="onReadingClick">
            <span id="article-contents" class="contents-target" tabindex="-1"></span>
            <div v-if="readingHeadings.length" class="contents-rail">
              <ArticleReadingNav :items="readingHeadings" />
            </div>
            <div class="ad-rail">
              <ArticleServiceBanner :offer="servicePromo" compact />
            </div>
            <details v-if="quickAnswer" class="quick-answer">
              <summary>Короткий ответ</summary>
              <div class="quick-text" v-html="quickAnswer"></div>
            </details>
            <details v-if="takeaways.length" class="takeaways">
              <summary>Главное в статье <span>{{ takeaways.length }} тезиса</span></summary>
              <ul>
                <li v-for="item in takeaways" :key="item.id">
                  <a :href="'#' + encodeURIComponent(item.id)">{{ item.text }}</a>
                </li>
              </ul>
            </details>
            <template v-if="siteParts">
              <template v-for="(part, index) in siteParts" :key="index">
                <div class="prose-content" v-html="part.html"></div>
                <section v-for="tool in part.tools" :key="tool.id" :aria-labelledby="tool.id">
                  <h2 :id="tool.id" class="site-tool-heading" tabindex="-1">{{ tool.title }}</h2>
                  <DeferredSiteTool :kind="tool.kind" :selected-type="selectedSiteType" :selection-version="siteSelectionVersion" @select="selectSiteType" />
                </section>
              </template>
            </template>
            <template v-else v-for="(part, index) in parts" :key="index">
              <div class="prose-content" v-html="part"></div>
              <ArticleServiceBanner v-if="index === 0" class="inline-service" :offer="servicePromo" />
            </template>
            <section v-if="faqItems.length" class="faq" :aria-labelledby="faqId">
              <div class="faq-label">FAQ</div>
              <h2 :id="faqId">Частые вопросы</h2>
              <details v-for="item in faqItems" :key="item.question">
                <summary>{{ item.question }}</summary>
                <p>{{ item.answer }}</p>
              </details>
            </section>
            <span class="sr-only" role="status" aria-live="polite">{{ copyStatus }}</span>
          </div>
          <a class="back-to-contents" href="#article-contents"><ArrowUp :size="16" aria-hidden="true" /> К содержанию</a>
          <PushSubscribeButton />
        </div>
      </article>

      <section v-if="related.length" class="column related" aria-labelledby="related-title">
        <div class="related-heading">
          <h2 id="related-title">Читайте похожее</h2>
          <NuxtLink :to="`/blog/cluster/${article.cluster}/`" class="related-all">
            Все статьи по теме <ArrowUpRight :size="16" aria-hidden="true" />
          </NuxtLink>
        </div>
        <div class="related-grid">
          <NuxtLink v-for="item in related" :key="item.slug" :to="`/blog/${item.slug}/`" class="related-card" :prefetch="false">
            <div v-if="item.coverImage || item.image" class="related-image">
              <img :src="getBlog2ImageSources(item.slug, item.coverImage || item.image).src"
                :srcset="getBlog2ImageSources(item.slug, item.coverImage || item.image).srcset"
                :style="getBlog2ImageSources(item.slug).style" sizes="(max-width: 480px) 30vw, (max-width: 850px) 45vw, 240px" alt="" loading="lazy" decoding="async" />
            </div>
            <div class="related-copy">
              <span>{{ item.category }}</span>
              <h3>{{ item.title }}</h3>
              <p v-if="item.description">{{ item.description }}</p>
            </div>
          </NuxtLink>
        </div>
      </section>
      <nav v-if="previousArticle || nextArticle" class="column article-pagination" aria-label="Другие статьи">
        <NuxtLink v-if="previousArticle" :to="`/blog/${previousArticle.slug}/`">
          <span><ArrowLeft :size="16" aria-hidden="true" /> Предыдущая статья</span>
          <strong>{{ previousArticle.title }}</strong>
        </NuxtLink>
        <NuxtLink v-if="nextArticle" :to="`/blog/${nextArticle.slug}/`">
          <span>Следующая статья <ArrowRight :size="16" aria-hidden="true" /></span>
          <strong>{{ nextArticle.title }}</strong>
        </NuxtLink>
      </nav>
    </main>
    <footer class="column">
      <NuxtLink to="/blog/"><ArrowLeft :size="16" aria-hidden="true" /> В блог</NuxtLink>
      <NuxtLink to="/">Артём Селифанов</NuxtLink>
    </footer>
  </div>
</template>

<script setup>
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Eye, LayoutGrid, Search } from 'lucide-vue-next'
import { articles, formatDate, getRelatedArticles } from '~/data/blog-meta.js'
import { articleVisits, statsUpdatedAt } from '~/data/blog-reading-stats.js'
import { loadArticleBySlug } from '~/data/blog-loaders.js'
import ArticleReadingNav from '~/components/blog/ArticleReadingNav.vue'
import ArticleServiceBanner from '~/components/blog/ArticleServiceBanner.vue'
import ArticleScrollProgress from '~/components/blog/ArticleScrollProgress.vue'
import DeferredSiteTool from '~/components/blog/DeferredSiteTool.vue'
import { getSiteArticleParts } from '~/utils/siteArticleTools'
import { getBlog2ImageSources } from '~/utils/blog2ImageSources.js'
import { extractQuickAnswer, preparePreviewArticle } from '~/utils/blogPreviewArticle'
import { getBlogServicePromo } from '~/utils/blogServicePromo'
import { getDemoVisitCount } from '~/utils/blogVisitCount'
import { enhanceReadingHtml, getArticleTakeaways } from '~/utils/blogReadingEnhancements'
import { siteUrl } from '~/utils/seo'

defineOptions({ name: 'BlogReadingPage' })
definePageMeta({ key: route => route.path })

const route = useRoute()
const slug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug
const article = await loadArticleBySlug(slug)
if (!article) throw createError({ statusCode: 404, statusMessage: 'Статья не найдена' })

const knownSlugs = new Set(articles.map(item => item.slug))
const prepared = preparePreviewArticle(article.content, knownSlugs)
const { html: articleHtml, quickAnswer } = extractQuickAnswer(prepared.html)
const takeaways = getArticleTakeaways(articleHtml)
const enhancedHtml = enhanceReadingHtml(articleHtml)
// Split only at section boundaries so the banner never interrupts a paragraph or table.
const chunks = enhancedHtml.split(/(?=<h2\b)/i)
const splitAt = Math.min(3, chunks.length - 1)
const parts = splitAt > 0 ? [chunks.slice(0, splitAt).join(''), chunks.slice(splitAt).join('')] : [enhancedHtml]
const rawFaq = article.faqs || article.faq
const faqItems = (Array.isArray(rawFaq) ? rawFaq : [])
  .map(item => ({ question: item.question || item.q || '', answer: item.answer || item.a || '' }))
  .filter(item => item.question && item.answer)
if (!faqItems.length && article.schema_question && article.schema_answer) {
  faqItems.push({ question: article.schema_question, answer: article.schema_answer })
}
let faqId = 'chastye-voprosy'
let faqSuffix = 2
while (prepared.headings.some(heading => heading.id === faqId)) faqId = `chastye-voprosy-${faqSuffix++}`
const mainHeadings = prepared.headings.filter(heading => heading.level === 2)
const siteParts = slug === 'skolko-stoit-razrabotka-sayta' ? getSiteArticleParts(enhancedHtml, prepared.headings) : null
const readingHeadings = siteParts
  ? siteParts.flatMap(part => {
    const ids = [...part.html.matchAll(/<h2\b[^>]*\bid="([^"]+)"/gi)].map(match => match[1])
    return [...mainHeadings.filter(heading => ids.includes(heading.id)), ...part.tools.map(tool => ({ id: tool.id, text: tool.title, level: 2 }))]
  }).concat(faqItems.length ? [{ id: faqId, text: 'Частые вопросы', level: 2 }] : [])
  : faqItems.length ? [...mainHeadings, { id: faqId, text: 'Частые вопросы', level: 2 }] : mainHeadings
const selectedSiteType = ref('landing')
const siteSelectionVersion = ref(0)
function selectSiteType(type) {
  selectedSiteType.value = type
  siteSelectionVersion.value++
  if (import.meta.client) {
    const target = document.getElementById('site-estimate')
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    target?.focus({ preventScroll: true })
  }
}
const heroImage = articles.find(item => item.slug === slug)?.coverImage || article.coverImage || article.image
const heroSources = getBlog2ImageSources(slug, heroImage)
const minutes = Math.max(1, Math.ceil(prepared.wordCount / 200))
const visits = articleVisits[slug]
const demoVisits = visits === undefined ? getDemoVisitCount(slug) : null
const formatVisits = value => new Intl.NumberFormat('ru-RU').format(value)
const formatViewCount = value => {
  const form = new Intl.PluralRules('ru-RU').select(value)
  return `${formatVisits(value)} ${({ one: 'просмотр', few: 'просмотра', many: 'просмотров' })[form] || 'просмотра'}`
}
const viewsTitle = visits === undefined
  ? `Тестовое число просмотров — ${formatVisits(demoVisits)}`
  : `Приблизительное число просмотров по визитам Яндекс Метрики${statsUpdatedAt ? `, срез ${statsUpdatedAt}` : ''}`
const related = getRelatedArticles(slug, article.cluster, 4)
const servicePromo = getBlogServicePromo(article.cluster)
const articleIndex = articles.findIndex(item => item.slug === slug)
const previousArticle = articleIndex > 0 ? articles[articleIndex - 1] : null
const nextArticle = articleIndex >= 0 ? articles[articleIndex + 1] : null
const copyStatus = ref('')
let copyTimer
let lastCopyButton
async function onReadingClick(event) {
  const button = event.target.closest('button[data-copy]')
  if (!button) return
  const block = button.closest('.copy-block')
  const text = block?.querySelector(button.dataset.copy === 'code' ? 'pre' : 'ul, ol')?.innerText
  if (!text) return
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
    else {
      const field = document.createElement('textarea')
      field.value = text
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      field.remove()
      button.focus()
      if (!copied) throw new Error('Copy failed')
    }
    if (lastCopyButton) lastCopyButton.textContent = lastCopyButton.dataset.copy === 'code' ? 'Скопировать' : 'Скопировать чек-лист'
    clearTimeout(copyTimer)
    lastCopyButton = button
    button.textContent = 'Скопировано'
    copyStatus.value = 'Скопировано в буфер обмена'
    copyTimer = setTimeout(() => {
      button.textContent = button.dataset.copy === 'code' ? 'Скопировать' : 'Скопировать чек-лист'
      copyStatus.value = ''
      lastCopyButton = null
    }, 2000)
  } catch {
    copyStatus.value = 'Не удалось скопировать. Выделите текст вручную.'
  }
}
onUnmounted(() => clearTimeout(copyTimer))

useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/blog/${slug}/` }] })
useSeoMeta({
  title: article.title,
  description: article.description,
  ogTitle: article.title,
  ogDescription: article.description,
  ogType: 'article',
  ogUrl: `${siteUrl}/blog/${slug}/`,
  ogImage: heroImage ? `${siteUrl}${heroSources.src}` : undefined,
  ogImageAlt: heroSources.alt || article.title,
  twitterCard: 'summary_large_image',
  twitterTitle: article.title,
  twitterDescription: article.description,
  twitterImage: heroImage ? `${siteUrl}${heroSources.src}` : undefined
})
</script>

<style>
/* Keep the viewport as the scroll container for the sticky contents rail. */
html:has(.reading-page), body:has(.reading-page) {
  overflow-x: clip !important;
  overflow-y: visible !important;
}
</style>

<style scoped>
.reading-page {
  --accent: #d44100;
  --line: #deded9;
  --muted: #585853;
  --gutter: clamp(18px, 3.5vw, 50px);
  background: #fff;
  color: #141412;
  font-family: Manrope, Arial, sans-serif;
  min-height: 100vh;
  padding-inline: var(--gutter);
}
.reading-page :is(a, button, summary):focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.masthead, .masthead nav, .actions, .masthead a, .meta, footer, footer a { display: flex; align-items: center; }
.masthead { max-width: 1320px; min-height: 68px; margin: auto; justify-content: space-between; gap: 12px; border-bottom: 1px solid var(--line); font-size: 14px; font-weight: 680; }
.brand { white-space: nowrap; gap: .24em; font-weight: 850; font-size: clamp(16px, 1.4vw, 21px); letter-spacing: -.055em; }
.brand span { color: #d44100; }
.masthead nav { gap: 22px; }
.topics { gap: 7px; color: var(--accent); padding: 7px 11px; background: #fff0e6; font-size: 13px; border-radius: 32px; }
.actions { gap: 10px; }
.search { padding: 8px; }
.contact { color: white; font-weight: 700; background: #141412; padding: 9px 14px; border-radius: 32px; }
.contact:hover, .topics:hover { background: #9e3000; color: white; }
.search:hover, .all-posts:hover, footer a:hover { color: var(--accent); }

.article-header { max-width: 860px; margin: clamp(26px, 3vw, 44px) auto 0; text-align: center; }
.category { color: var(--accent); font-size: 14px; font-weight: 730; }
.category:hover { text-decoration: underline; text-underline-offset: 3px; }
h1 { margin: 10px auto 12px; max-width: 830px; font-size: clamp(32px, 3.8vw, 52px); line-height: 1.11; font-weight: 810; letter-spacing: -.055em; text-wrap: balance; overflow-wrap: anywhere; }
.meta { justify-content: center; flex-wrap: wrap; gap: 5px 12px; color: var(--muted); font-size: 13px; line-height: 1.4; }
.meta-item { display: inline-flex; align-items: center; gap: 5px; }
.meta-item + .meta-item::before { content: ''; width: 3px; height: 3px; flex: none; margin-right: 5px; border-radius: 50%; background: #9298a2; }
.meta .category { font-size: inherit; color:#b63700 }
@media(max-width:520px) { .meta .category { width:100%; justify-content:center } .meta time::before { display:none } }
.views svg { flex: none; }
.meta :deep(.contents-trigger) { margin-left: 4px; }
.cover-figure { margin: 21px auto 0; width: min(100%, 800px); }
.cover { aspect-ratio: 2.32; overflow: hidden; border-radius: 16px; background: #f5f5f2; }
.cover img { display: block; width: 100%; height: 100%; object-fit: cover; }
.column { max-width: 700px; margin-inline: auto; overflow-wrap: anywhere; }
article .column { position: relative; margin-top: clamp(24px, 2.4vw, 36px); font-family: Manrope, Arial, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.65; letter-spacing: 0; color: #242831; }
.article-reading-body { position: relative; }
.contents-target { position: absolute; top: 0; left: 0; scroll-margin-top: 12px; }
.contents-rail, .ad-rail { position: absolute; top: 0; width: min(250px, calc((100vw - 700px) / 2 - 80px)); }
.contents-rail { right: calc(100% + clamp(24px, 3vw, 48px)); bottom: 0; }
.ad-rail { left: calc(100% + clamp(24px, 3vw, 48px)); }
.inline-service { margin-block: 32px; }
@media (max-width: 1150px) {
  .contents-rail { position: sticky; top: 0; width: auto; margin-bottom: 18px; z-index: 5; background: white; border-bottom: 1px solid var(--line); padding-block: 4px; }
  .ad-rail { display: none; }
}
.prose-content :deep(> * + *) { margin-top: 1.08em; }
.prose-content :deep(> p:first-child) { font-size: 1.06em; line-height: 1.58; font-weight: 500; color: #141412; }
.prose-content :deep(h2), h2 { font-family: Manrope, Arial, sans-serif; font-size: clamp(25px, 2.3vw, 31px); font-weight: 800; line-height: 1.2; margin: 1.6em 0 .58em; letter-spacing: -.038em; color: #141412; text-wrap: pretty; }
.prose-content :deep(h3) { font-family: Manrope, Arial, sans-serif; margin: 1.45em 0 .55em; font-size: 1.24em; font-weight: 770; letter-spacing: -.027em; line-height: 1.3; }
.prose-content :deep(:is(h2,h3) + *) { margin-top: 0; }
.prose-content :deep(:first-child:is(h2,h3)) { margin-top: 0; }
.prose-content :deep(:is(h2,h3)), .faq h2 { scroll-margin-top: 60px; }
.prose-content :deep(a) { color: #b63700; text-decoration: underline; text-decoration-color: #f4bca3; text-underline-offset: .17em; }
.prose-content :deep(a:hover) { text-decoration-color: currentColor; }
.prose-content :deep(strong) { font-weight: 760; }
.prose-content :deep(ul), .prose-content :deep(ol) { padding-left: 1.4em; margin-top: .65em; }
.prose-content :deep(ul) { list-style: disc; }
.prose-content :deep(ol) { list-style: decimal; }
.prose-content :deep(li) { padding-left: .25em; }
.prose-content :deep(li + li) { margin-top: .42em; }
.prose-content :deep(li::marker) { color: var(--accent); font-weight: 700; }
.prose-content :deep(blockquote) { background: #fff0e6; padding: 18px 22px; margin: 1.5em 0; border-radius: 12px; font-weight: 550; line-height: 1.55; }
.prose-content :deep(cite) { display: block; margin-top: 8px; font-size: .87em; color: var(--muted); }
.prose-content :deep(hr) { border: 0; border-top: 1px solid var(--line); margin-block: 2em; }
.prose-content :deep(.table-wrapper), .prose-content :deep(pre) { max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain; border-radius: 10px; margin-block: 1.4em; }
.prose-content :deep(table) { border-collapse: collapse; width: 100%; font-size: .88em; line-height: 1.45; letter-spacing: 0; overflow-wrap: normal; }
.prose-content :deep(:is(th,td)) { text-align: left; vertical-align: top; border-bottom: 1px solid var(--line); padding: 12px 14px; min-width: 8em; }
.prose-content :deep(th) { background: #f5f5f2; font-weight: 740; }
.prose-content :deep(tbody tr:hover) { background: #fff0e6; }
.prose-content :deep(code) { font: .88em/1.6 ui-monospace, monospace; background: #f5f5f2; padding: .12em .26em; border-radius: 4px; }
.prose-content :deep(pre) { padding: 17px; background: #141412; color: #f8faff; line-height: 1.48; tab-size: 2; }
.prose-content :deep(pre code) { background: none; padding: 0; }
.prose-content :deep(.section-link) { display: inline-block; margin-left: .35em; color: var(--accent); text-decoration: none; opacity: 0; font-size: .75em; }
.prose-content :deep(h2:hover .section-link), .prose-content :deep(.section-link:focus-visible) { opacity: 1; }
.prose-content :deep(.reading-callout) { padding: 14px 18px; border-left: 3px solid #d44100; background: #fff0e6; border-radius: 0 10px 10px 0; }
.prose-content :deep(.reading-callout.warning) { border-color: #b97012; background: #fff5e5; }
.prose-content :deep(.reading-callout.example) { border-color: #d44100; background: #fff0e6; }
.prose-content :deep(.copy-block) { position: relative; margin-block: 1.4em; }
.prose-content :deep(.copy-block button) { display: block; margin: 0 0 6px auto; padding: 5px 10px; border: 1px solid var(--line); border-radius: 7px; color: var(--accent); background: white; font: 650 12px/1.4 Manrope, Arial, sans-serif; cursor: pointer; }
.prose-content :deep(.copy-block button:hover) { background: #fff0e6; }
.prose-content :deep(.copy-block pre) { margin: 0; }
.prose-content :deep(.table-wrapper:focus-visible), .prose-content :deep(.copy-block button:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
.takeaways { margin-bottom: 26px; border: 1px solid var(--line); border-radius: 12px; padding: 12px 16px; font-family: Manrope, Arial, sans-serif; font-size: 15px; line-height: 1.5; }
.takeaways summary { cursor: pointer; font-weight: 750; }
.takeaways summary span { color: var(--muted); font-size: 12px; font-weight: 550; margin-left: 6px; }
.takeaways ul { list-style: disc; padding-left: 20px; margin: 12px 0 4px; }
.takeaways li + li { margin-top: 8px; }
.takeaways a:hover, .back-to-contents:hover { color: var(--accent); text-decoration: underline; }
.back-to-contents { display: inline-flex; align-items: center; gap: 6px; margin-top: 24px; color: var(--accent); font: 700 14px/1.4 Manrope, Arial, sans-serif; }
.article-pagination { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 32px; font-family: Manrope, Arial, sans-serif; }
.article-pagination a { padding: 14px; border: 1px solid var(--line); border-radius: 10px; }
.article-pagination a:hover { background: #fff0e6; }
.article-pagination span { display: flex; align-items: center; gap: 5px; color: var(--accent); font-size: 12px; margin-bottom: 6px; }
.article-pagination strong { font-size: 15px; line-height: 1.35; }
.quick-answer { margin-bottom: 28px; padding: 18px 22px; background: #fff0e6; border-left: 3px solid var(--accent); border-radius: 0 12px 12px 0; font-family: Manrope, Arial, sans-serif; font-size: 16px; line-height: 1.55; }
.quick-answer summary, .faq-label { color: var(--accent); font-family: Manrope, Arial, sans-serif; font-size: 13px; font-weight: 780; }
.quick-answer summary { cursor: pointer; }
.quick-text { margin-top: 6px; }
.faq { margin-top: 38px; border-top: 1px solid var(--line); padding-top: 18px; }
.faq h2 { margin-top: 4px; }
.faq details { border-bottom: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 15px 0; line-height: 1.42; font-weight: 690; cursor: pointer; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: '+'; color: var(--accent); font-size: 22px; }
.faq details[open] summary::after { content: '−'; }
.faq p { padding-bottom: 18px; }
.faq summary:hover { color: var(--accent); }
.related { max-width: 1000px; margin-top: clamp(40px, 5vw, 72px); border-top: 1px solid var(--line); padding-top: 18px; font-family: Manrope, Arial, sans-serif; }
.related-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 8px 18px; margin-bottom: 18px; }
.related-heading h2 { margin: 0; font-size: clamp(24px, 2.5vw, 32px); }
.related-all { display: inline-flex; align-items: center; gap: 4px; color: var(--accent); font-size: 14px; font-weight: 700; }
.related-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.related-card { display: flex; flex-direction: column; min-width: 0; border-radius: 12px; overflow: hidden; background: #f5f5f2; transition: background .16s, box-shadow .16s; }
.related-card:hover { background: #fff0e6; box-shadow: 0 0 0 2px var(--accent); }
.related-image { aspect-ratio: 1.8; overflow: hidden; }
.related-image img { display: block; width: 100%; height: 100%; object-fit: cover; }
.related-copy { padding: 13px 15px 17px; }
.related-copy span { color: var(--accent); font-size: 12px; font-weight: 700; }
.related-copy h3 { margin: 5px 0 0; font-size: 16px; line-height: 1.3; font-weight: 760; }
.related-copy p { margin: 7px 0 0; color: var(--muted); font-size: 13px; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
@media (max-width: 850px) {
  .related-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
}
@media (max-width: 480px) {
  .related-grid { grid-template-columns: 1fr; }
  .related-card { flex-direction: row; align-items: stretch; }
  .related-image { width: 30%; flex: none; aspect-ratio: auto; }
  .related-copy { padding: 10px 12px; }
  .related-copy p { display: none; }
}
footer { justify-content: space-between; padding-block: 26px 42px; color: var(--muted); font-size: 14px; font-weight: 650; }
footer a { gap: 6px; }
@media (max-width: 700px) {
  .masthead { min-height: 58px; gap: 6px; }
  .masthead .all-posts, .masthead .contact { display: none; }
  .masthead nav { margin-left: auto; }
  .brand { font-size: clamp(13px, 3.8vw, 16px); }
  .topics { padding: 7px 9px; font-size: 12px; gap: 5px; }
  .search { padding: 8px 3px; }
  .category { font-size: 13px; }
  h1 { font-size: clamp(26px, 6.9vw, 36px); line-height: 1.14; margin-block: 9px; }
  .meta { font-size: 12px; column-gap: 9px; }
  .cover-figure { margin-top: 15px; }
  .cover { aspect-ratio: 1.85; border-radius: 12px; }
  article .column { font-size: 18px; line-height: 1.62; }
  .prose-content :deep(blockquote) { padding: 15px 16px; }
  .quick-answer { padding: 14px 16px; font-size: 15px; }
  .prose-content :deep(.table-wrapper::before) { content: 'Прокрутите таблицу вправо при необходимости →'; display: block; padding: 6px 0; color: var(--muted); font: 12px/1.4 Manrope, Arial, sans-serif; }
  .prose-content :deep(.section-link) { opacity: .65; }
  .article-pagination { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .related-card { transition: none; }
}
@media (max-width: 360px) {
  .topics svg { display: none; }
  .meta { column-gap: 6px; font-size: 11px; }
}
</style>
