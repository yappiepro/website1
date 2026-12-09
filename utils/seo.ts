export const siteUrl = 'https://artemselifanov.ru'

export const personSchema = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Артём Селифанов',
  url: `${siteUrl}/`,
  jobTitle: 'Контент-стратег и предприниматель',
  sameAs: ['https://t.me/artemselifanov', 'https://vk.com/karelbusiness'],
}

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Артём Селифанов',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicons/android-chrome-512x512.png`,
  founder: { '@id': `${siteUrl}/#person` },
  sameAs: ['https://t.me/artemselifanov', 'https://vk.com/karelbusiness'],
}

export function jsonLd(value: Record<string, unknown>) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}

export function breadcrumbSchema(items: Array<{ label: string; href?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: item.href } : {}),
    })),
  }
}
