function textContent(html) {
  return html.replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, ' ').trim()
}

export function getArticleTakeaways(html) {
  const items = []
  for (const match of html.matchAll(/<h2\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>\s*<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
    if (/^(?:источники|ссылки|литература|частые вопросы)/i.test(textContent(match[2]))) continue
    const paragraph = textContent(match[3])
    const sentence = paragraph.match(/^(.{35,220}?[.!?…])(?:\s|$)/)?.[1]
    if (sentence) items.push({ id: match[1], text: sentence })
    if (items.length === 4) break
  }
  return items.length >= 3 ? items : []
}

export function enhanceReadingHtml(html) {
  let result = html.replace(/<h2\b([^>]*\bid="([^"]+)"[^>]*)>([\s\S]*?)<\/h2>/gi,
    (_, attrs, id, inner) => `<h2${attrs}>${inner}<a class="section-link" href="#${encodeURIComponent(id)}" aria-label="Ссылка на раздел">#</a></h2>`)

  result = result.replace(/<p\b([^>]*)>\s*<strong\b[^>]*>\s*(Важно|Совет|Пример|Ошибка|Ошибки|Подсказка)\s*[:.!]\s*<\/strong>([\s\S]*?)<\/p>/gi,
    (match, attrs, label, body) => {
      const tone = /ошибк/i.test(label) ? 'warning' : /пример/i.test(label) ? 'example' : 'tip'
      return `<div class="reading-callout ${tone}"><p${attrs}><strong>${label}:</strong>${body}</p></div>`
    })

  result = result.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, block =>
    `<div class="copy-block"><button type="button" data-copy="code">Скопировать</button>${block}</div>`)
  result = result.replace(/<([uo]l)\b[^>]*>[\s\S]*?<\/\1>/gi, block =>
    /<li\b[^>]*>\s*(?:☐|☑|□|\[ \])/i.test(block)
      ? `<div class="copy-block"><button type="button" data-copy="list">Скопировать чек-лист</button>${block}</div>`
      : block)
  result = result.replace(/<div class="table-wrapper">/g,
    '<div class="table-wrapper" tabindex="0" role="region" aria-label="Таблица с прокруткой">')
  return result
}
