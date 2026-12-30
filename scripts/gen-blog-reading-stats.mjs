import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const source = new URL('../data/seo-pages.json', import.meta.url)
const output = new URL('../data/blog-reading-stats.js', import.meta.url)
const snapshot = JSON.parse(readFileSync(source, 'utf8'))
const visits = {}

for (const row of snapshot.rows || []) {
  if (!row.url || !Number.isInteger(row.visits) || row.visits < 0) continue
  let url
  try { url = new URL(row.url) } catch { continue }
  if (url.hostname !== 'artemselifanov.ru') continue
  const match = url.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/)
  if (match) visits[match[1]] = row.visits
}

const content = `// Generated from data/seo-pages.json by scripts/gen-blog-reading-stats.mjs.
export const statsUpdatedAt = ${JSON.stringify(snapshot.updatedAt || null)}
export const articleVisits = ${JSON.stringify(visits, null, 2)}
`
writeFileSync(fileURLToPath(output), content, 'utf8')
