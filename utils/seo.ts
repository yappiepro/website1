export const siteUrl = 'https://artemselifanov.ru'

export const personSchema = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: 'Артём Селифанов',
  url: `${siteUrl}/`,
  image: `${siteUrl}/main2/portrait-studio.webp`,
  jobTitle: 'Маркетинговый консультант, контент-стратег',
  description:
    'Маркетинговый консультант и контент-стратег, основатель студии веб-разработки Yappie. Веб- и мобильная разработка, ИИ-автоматизация бизнеса, личный бренд и контент-маркетинг. Опыт в маркетинге и разработке с 2018 года.',
  knowsAbout: [
    'Контент-маркетинг',
    'Личный бренд',
    'Веб-разработка',
    'SEO',
    'ИИ-автоматизация',
    'Telegram-маркетинг',
  ],
  sameAs: [
    'https://t.me/artemselifanov',
    'https://vk.ru/artselifanov',
    'https://www.youtube.com/@artemselifanov',
    'https://tenchat.ru/artselifanov',
    'https://set.ki/ecaPSPa',
    'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk',
  ],
}

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'Артём Селифанов',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicons/android-chrome-512x512.png`,
  founder: { '@id': `${siteUrl}/#person` },
  sameAs: [
    'https://t.me/artemselifanov',
    'https://vk.ru/artselifanov',
    'https://www.youtube.com/@artemselifanov',
    'https://tenchat.ru/artselifanov',
    'https://set.ki/ecaPSPa',
    'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk',
  ],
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
