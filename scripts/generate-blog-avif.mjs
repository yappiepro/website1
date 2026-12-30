import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { blogAvifSlugs } from '../data/blog-avif-variants.js'

const directory = resolve('public/images/blog/editorial-hq')
const output = resolve(directory, 'responsive')
await mkdir(output, { recursive: true })
for (const slug of [...blogAvifSlugs, 'web-project', 'community']) {
  for (const width of [480, 640, 960, 1536]) {
    await sharp(resolve(directory, `${slug}.webp`)).resize({ width, withoutEnlargement: true })
      .avif({ quality: 50, effort: 4 }).toFile(resolve(output, `${slug}-${width}.avif`))
  }
}
console.log(`Generated AVIF variants for ${blogAvifSlugs.size} blog covers and 2 banners.`)
