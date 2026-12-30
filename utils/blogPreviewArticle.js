function plainText(html) {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, ' ')
    .trim()
}

function headingId(text) {
  return text.toLowerCase().replace(/[^а-яa-z0-9\s-]/gi, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
}

export function preparePreviewArticle(content = '', knownSlugs = new Set()) {
  const headings = []
  const usedIds = new Set()
  // These blocks are supplied by the main blog. The preview has its own end navigation.
  const body = content.replace(/<div class="(?:cta-block|article-nav)">[\s\S]*?<\/div>/gi, '')
  let html = body.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_, level, attributes, inner) => {
    const text = plainText(inner)
    const existingId = attributes.match(/\bid=["']([^"']+)["']/i)?.[1]
    const baseId = existingId || headingId(text) || 'section'
    let id = baseId
    let suffix = 2
    while (usedIds.has(id)) id = `${baseId}-${suffix++}`
    usedIds.add(id)
    headings.push({ id, text, level: Number(level) })
    const cleanAttributes = attributes.replace(/\s+id=["'][^"']*["']/i, '')
    return `<h${level}${cleanAttributes} id="${id}">${inner}</h${level}>`
  })

  html = html.replace(/href="\/blog\/([^"/#?]+)\/?([?#][^"]*)?"/g, (match, slug, tail = '') =>
    knownSlugs.has(slug) ? `href="/blog2/${slug}/${tail}"` : match
  )
  html = html.replace(/(?<![\w-])<table([^>]*)>([\s\S]*?)<\/table>/gi, (match, attrs, body, offset, source) =>
    source.slice(0, offset).trimEnd().endsWith('<div class="table-wrapper">')
      ? match
      : `<div class="table-wrapper"><table${attrs}>${body}</table></div>`
  )

  return { headings, html, wordCount: plainText(body).split(/\s+/).filter(Boolean).length }
}

// Move an explicitly marked answer into the preview's summary block.
export function extractQuickAnswer(html = '') {
  const marker = /<blockquote\b[^>]*>\s*<p\b[^>]*>\s*<strong\b[^>]*>\s*(?:Короткий ответ|Быстрый ответ|TL;?DR)\s*:?\s*<\/strong>\s*([\s\S]*?)<\/p>\s*<\/blockquote>/i
  const match = html.match(marker)
  if (!match || !match[1].trim()) return { html, quickAnswer: '' }
  return {
    html: html.replace(match[0], ''),
    quickAnswer: `<p>${match[1]}</p>`
  }
}
