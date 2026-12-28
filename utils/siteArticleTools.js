// Insert tools at section boundaries so HTML lists and tables remain intact.
export function getSiteArticleParts(html, headings) {
  const placements = [
    { before: 'Из чего складывается стоимость разработки сайта', tools: [
      { kind: 'explorer', id: 'site-types', title: 'Сравните типы сайтов' },
      { kind: 'quiz', id: 'site-quiz', title: 'Подберите сайт для бизнеса' }
    ] },
    { before: 'Скрытые расходы, о которых не предупреждают', tools: [
      { kind: 'builder', id: 'site-estimate', title: 'Рассчитайте стоимость своего сайта' }
    ] },
    { before: 'Сколько стоит поддержка сайта после запуска', tools: [
      { kind: 'checklist', id: 'site-checklist', title: 'Что подготовить перед заказом сайта' }
    ] }
  ]
  const parts = []
  let rest = html
  for (const placement of placements) {
    const heading = headings.find(item => item.level === 2 && item.text === placement.before)
    if (!heading) return null
    const marker = `id="${heading.id}"`
    const markerIndex = rest.indexOf(marker)
    if (markerIndex < 0) return null
    const start = rest.lastIndexOf('<h2', markerIndex)
    if (start < 0) return null
    parts.push({ html: rest.slice(0, start), tools: placement.tools })
    rest = rest.slice(start)
  }
  parts.push({ html: rest, tools: [] })
  return parts
}
