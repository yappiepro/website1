import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'

// Keep this list aligned with the locally installed Iconify collections.
const collections = ['fa-brands', 'fa-regular', 'fa-solid', 'lucide']
const iconPattern = new RegExp(`\\b(${collections.join('|')}):([a-z0-9-]+)`, 'g')
const known = new Map()
for (const collection of collections) {
  const data = JSON.parse(await readFile(`node_modules/@iconify-json/${collection}/icons.json`, 'utf8'))
  known.set(collection, new Set([...Object.keys(data.icons), ...Object.keys(data.aliases || {})]))
}

async function vueFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return vueFiles(path)
    return entry.isFile() && path.endsWith('.vue') ? [path] : []
  }))
  return files.flat()
}

const files = ['app.vue', ...await vueFiles('pages'), ...await vueFiles('components')]
const missing = []
const used = new Set()
for (const file of files) {
  const source = await readFile(file, 'utf8')
  for (const match of source.matchAll(iconPattern)) {
    const [, collection, icon] = match
    used.add(`${collection}:${icon}`)
    if (!known.get(collection)?.has(icon)) missing.push(`${file}: ${collection}:${icon}`)
  }
  if (/class=["'][^"']*\biconify\s+i-fa-/.test(source)) {
    missing.push(`${file}: unsupported Iconify CSS class; use the Icon component`)
  }
}
if (missing.length) {
  console.error(`Invalid or unsupported icons:\n${missing.join('\n')}`)
  process.exitCode = 1
} else {
  console.log(`Validated ${used.size} local icons in ${files.length} Vue files.`)
}
