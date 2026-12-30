import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { articles } from '../data/blog-meta.js'
import { mobileBlogCover } from '../utils/blogCoverImage.js'

const output = resolve('.cache/blog-mobile-images')
await mkdir(output, { recursive: true })
let count = 0
for (const article of articles) {
  const target = mobileBlogCover(article.slug, article.coverImage)
  if (!target) continue
  await sharp(resolve('public', `.${article.coverImage}`))
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 76, effort: 4 })
    .toFile(resolve(output, `${article.slug}.webp`))
  count++
}
console.log(`✓ Generated ${count} mobile blog covers`)
