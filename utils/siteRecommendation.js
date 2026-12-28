export function recommendSite(answers) {
  const [goal, directions, order, content] = answers
  if (goal === 'shop' || order === 'checkout' || content === 'catalog') {
    return { type: 'shop', reason: 'Вы планируете показывать товары или принимать заказы на сайте. Магазин подходит для каталога и оформления заказа.' }
  }
  if (goal === 'company' || directions !== 'one' || content === 'company') {
    return { type: 'multipage', reason: 'Несколько направлений удобнее раскрыть на отдельных страницах с услугами, кейсами и информацией о компании.' }
  }
  return { type: 'landing', reason: 'Для одного предложения и получения заявок достаточно одной последовательной страницы.' }
}
