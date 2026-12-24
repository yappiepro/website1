import { articles } from '../data/blog.js'
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const distDir = join(__dirname, '..', 'dist')

// Генерация маршрутов
const blogSlugs = articles.map((article) => article.slug).filter(Boolean)
const blogRoutes = blogSlugs.map((slug) => `/blog/${slug}`)
const blogClusters = Array.from(
  new Set(articles.map((article) => article.cluster).filter(Boolean))
).map((cluster) => `/blog/cluster/${cluster}`)

// Страницы
// Раздел /knowledge/ намеренно исключён из sitemap: страницы закрыты noindex,follow,
// чтобы не размывать краулинговый бюджет (ссылки с них продолжают передавать вес на /blog/).
// /offer/ также закрыта noindex,follow и не включается в sitemap.
const pages = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/networking', priority: '0.8', changefreq: 'weekly' },
  { path: '/business', priority: '0.8', changefreq: 'weekly' },
  { path: '/yappie', priority: '0.8', changefreq: 'weekly' },
  { path: '/study', priority: '0.8', changefreq: 'weekly' },
  { path: '/consultation', priority: '0.8', changefreq: 'weekly' },
  { path: '/mentorship', priority: '0.8', changefreq: 'weekly' },
  { path: '/mice', priority: '0.8', changefreq: 'weekly' },
  { path: '/services', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/kompleksnyj-marketing', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/sozdanie-sajtov', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/seo-prodvizhenie', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/internet-reklama', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/kontent-marketing-i-socseti', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/avtomatizaciya-i-chat-boty', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/marketing-strategy', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/marketing-audit', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/personal-brand-promotion', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/sozdanie-sajtov-petrozavodsk', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/vk-advertising', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/sales-funnel', priority: '0.8', changefreq: 'weekly' },
  { path: '/services/avtomatizaciya-biznes-processov', priority: '0.8', changefreq: 'weekly' },
  { path: '/networking-rules', priority: '0.6', changefreq: 'monthly' },
]

// Блог
const blogPages = ['/blog', ...blogClusters, ...blogRoutes]

const baseUrl = 'https://artemselifanov.ru'
const lastmod = new Date().toISOString().split('T')[0]
// GitHub Pages serves prerendered directories at URLs ending in a slash.
// Emit that final URL directly to avoid one-hop redirects from the sitemap.
const sitemapPath = (path) => (path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`)

// Генерация sitemap-pages.xml
const pagesXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${baseUrl}${sitemapPath(page.path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`

// Генерация sitemap-blog.xml
const blogXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${blogPages.map(path => `  <url>
    <loc>${baseUrl}${sitemapPath(path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`).join('\n')}
</urlset>`

// Генерация sitemap.xml — sitemap index, ссылающийся на оба файла
const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap-pages.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${baseUrl}/sitemap-blog.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>`

// Запись файлов
writeFileSync(join(distDir, 'sitemap-pages.xml'), pagesXml)
writeFileSync(join(distDir, 'sitemap-blog.xml'), blogXml)
writeFileSync(join(distDir, 'sitemap.xml'), sitemapIndexXml)

console.log('✓ Generated sitemap-pages.xml with', pages.length, 'URLs')
console.log('✓ Generated sitemap-blog.xml with', blogPages.length, 'URLs')
console.log('✓ Generated sitemap.xml (sitemap index)')

// llms-full.txt для ИИ-краулеров (public/ + dist/) — после записи sitemap, чтобы dist гарантированно существовал.
await import('./generate-llms-full.mjs')
