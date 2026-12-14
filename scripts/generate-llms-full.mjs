// Генерация llms-full.txt: единый структурированный Markdown для ИИ-краулеров.
// Подключён в конце scripts/generate-sitemap.mjs (вызывается при npm run generate).
// Пишет public/llms-full.txt (исходник для коммита) и dist/llms-full.txt (отдаваемый файл).
import { writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { articles, clusterNames } from '../data/blog.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const baseUrl = 'https://artemselifanov.ru'

const byCluster = {}
for (const a of articles) {
  const c = a.cluster || 'prochee'
  ;(byCluster[c] = byCluster[c] || []).push(a)
}

const clusterSections = Object.keys(clusterNames)
  .filter((c) => byCluster[c]?.length)
  .map((c) => {
    const items = byCluster[c]
      .map((a) => `- [${a.h1 || a.title}](${baseUrl}/blog/${a.slug}/): ${a.description || ''}`)
      .join('\n')
    return `### ${clusterNames[c]} — ${baseUrl}/blog/cluster/${c}/\n\n${items}`
  })
  .join('\n\n')

const content = `# Артём Селифанов — личный бренд, контент-маркетинг и веб-разработка (Yappie)

> Артём Селифанов — маркетинговый консультант и контент-стратег, основатель студии веб-разработки Yappie и деловых сообществ «Нескучный Нетворкинг» и «Бизнес Сетка». Опыт в маркетинге и разработке с 2018 года. Помогает экспертам и предпринимателям строить личный бренд и контент-систему, которая приводит клиентов без рекламы, и разрабатывает сайты, мобильные приложения и ИИ-решения для бизнеса.

Сайт на русском языке. Карта сайта: ${baseUrl}/sitemap.xml. Полный индекс статей блога (${articles.length}) — ниже по кластерам. Связаться: https://t.me/artemselifanov

## Услуги и цены

- [Главная](${baseUrl}/): услуги по личному бренду, кейсы и система привлечения клиентов через контент
- [Комплексный маркетинг](${baseUrl}/services/kompleksnyj-marketing/): комплексный маркетинг для бизнеса под ключ — **125 000 ₽/месяц**, минимальный срок от 3 месяцев. Анализ бизнеса и конкурентов, маркетинговая стратегия и позиционирование, контент-маркетинг и ведение одной соцсети, работа с сайтом и точками конверсии, реклама, аналитика и прозрачная отчётность.
- [Веб-разработка и AI (Yappie)](${baseUrl}/yappie/): разработка сайтов, Telegram-ботов, CRM и веб-приложений с искусственным интеллектом. Создание сайтов — от 50 000 ₽.
- [Консультация по запуску и продвижению блога](${baseUrl}/consultation/): конкретный план блога на 14 дней за одну 60-минутную сессию — **5 500 ₽**.
- [Менторская программа](${baseUrl}/mentorship/): персональное сопровождение по запуску блога, 5 сессий один на один.
- [SEO-продвижение](${baseUrl}/yappie/): продвижение сайтов в поисковых системах — от 50 000 ₽.
- [Интернет-реклама](${baseUrl}/yappie/): настройка и ведение рекламных кампаний — от 40 000 ₽.
- [Сообщество «Нескучный Нетворкинг»](${baseUrl}/networking/): сообщество предпринимателей и экспертов для роста личного бренда и партнёрств.
- [Закрытый клуб «Бизнес Сетка»](${baseUrl}/business/): мастермайнд-группы, бизнес-разборы и нетворкинг для предпринимателей.
- [Мероприятия MICE](${baseUrl}/mice/): организация деловых мероприятий в Карелии.
- [Тест на позиционирование «Фокус»](${baseUrl}/study/): бесплатный тест, который определяет сильные стороны личного бренда.
- [Публичная оферта](${baseUrl}/offer/): условия оказания услуг и договор оферты.
- [Блог](${baseUrl}/blog/): ${articles.length} практических статей по разработке сайтов, ИИ, личному бренду, SEO и контент-маркетингу.

## Кластеры блога

${Object.entries(clusterNames)
  .map(([slug, name]) => `- [${name}](${baseUrl}/blog/cluster/${slug}/)`)
  .join('\n')}

## Все статьи блога по кластерам

${clusterSections}
`

writeFileSync(join(root, 'public', 'llms-full.txt'), content)
mkdirSync(join(root, 'dist'), { recursive: true })
writeFileSync(join(root, 'dist', 'llms-full.txt'), content)
console.log('✓ Generated llms-full.txt with', articles.length, 'articles')
