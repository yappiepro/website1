import { calculatorConfig } from '../data/calculator.js'

export const siteTypes = [
  { id: 'landing', title: 'Лендинг', purpose: 'Одна услуга или продукт и сбор заявок', base: calculatorConfig.site.landing.base },
  { id: 'multipage', title: 'Многостраничный сайт', purpose: 'Несколько услуг, кейсы и информация о компании', base: calculatorConfig.site.multipage.base },
  { id: 'shop', title: 'Интернет-магазин', purpose: 'Каталог, корзина и оформление заказов', base: calculatorConfig.site.shop.base }
]

export function calculateSiteEstimate(site) {
  const cfg = calculatorConfig.site
  const type = siteTypes.find(item => item.id === site.type)
  if (!type) return null
  const rows = [{ name: type.title, price: type.base }]
  if (site.type === 'landing') {
    const extra = Math.max(0, site.screens - cfg.landing.baseScreens)
    if (extra) rows.push({ name: `Дополнительные экраны: ${extra}`, price: extra * cfg.landing.perScreen })
  } else if (site.type === 'multipage') {
    const extra = Math.max(0, site.pages - cfg.multipage.basePages)
    if (extra) rows.push({ name: `Дополнительные страницы: ${extra}`, price: extra * cfg.multipage.perPage })
  } else {
    const extra = Math.max(0, site.products - cfg.shop.baseProducts)
    if (extra) rows.push({ name: `Дополнительные товары: ${extra}`, price: extra * cfg.shop.perProduct })
    for (const item of cfg.shopExtras) {
      if (site.extras?.[item.id]) rows.push({ name: item.name, price: item.price })
    }
  }
  return { rows, total: rows.reduce((sum, row) => sum + row.price, 0) }
}

export const formatRubles = amount => `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`
