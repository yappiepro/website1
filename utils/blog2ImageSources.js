import { articles } from '../data/blog-meta.js'
import { editorial640Slugs } from '../data/blog2-640-variants.js'
import { blogAvifSlugs } from '../data/blog-avif-variants.js'

const editorialCovers = new Map([
  ['kak-pisat-stati', 'Пишущая машинка с оранжевым листом'],
  ['kontent-marketing-dlya-privlecheniya-klientov', 'Бумажные самолёты вылетают из мегафона'],
  ['ii-dlya-analitiki', 'Лупа над графиком роста'],
  ['sozdanie-sayta-dlya-biznesa', 'Здание вырастает из экрана ноутбука'],
  ['strategiya-kontent-marketinga', 'Шахматный конь на извилистой дороге'],
  ['chto-takoe-kontent-marketing', 'Облако реплики над газетой'],
  ['lichnyy-brend-v-socsetyah', 'Спикер в свете прожектора'],
  ['kak-sozdat-lichnyy-brend', 'Портрет на фоне оранжевых лучей'],
  ['upakovka-lichnogo-brenda', 'Визитка с силуэтом человека'],
  ['avtomatizatsiya-biznesa-ii', 'Роботизированная рука вращает шестерню'],
  ['ii-dlya-biznesa', 'Мозг с электронными цепями'],
  ['chat-bot-dlya-biznesa', 'Дисковый телефон и сообщения']
])

const articleTitles = new Map(articles.map(article => [article.slug, article.title]))

export function getBlog2ImageSources(slug, original) {
  const alt = editorialCovers.get(slug) || articleTitles.get(slug)
  return {
    src: alt ? `/images/blog/editorial-hq/${slug}.webp` : original,
    style: { objectFit: 'contain', background: editorialCovers.has(slug) ? '#f3e8d6' : '#f6eddb' },
    alt,
    avifSrcset: blogAvifSlugs.has(slug) ? [480, 640, 960, 1536].map(width => `/images/blog/editorial-hq/responsive/${slug}-${width}.avif ${width}w`).join(', ') : undefined,
    srcset: alt ? [
      `/images/blog/editorial-hq/responsive/${slug}-480.webp 480w`,
      ...(editorial640Slugs.has(slug) ? [`/images/blog/editorial-hq/responsive/${slug}-640.webp 640w`] : []),
      `/images/blog/editorial-hq/responsive/${slug}-960.webp 960w`,
      `/images/blog/editorial-hq/${slug}.webp 1536w`
    ].join(', ') : undefined
  }
}
