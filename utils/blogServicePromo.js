const offers = {
  sites: {
    title: 'Создание сайтов для бизнеса',
    description: 'Разработка сайта под задачи бизнеса, от структуры до запуска.',
    href: '/services/sozdanie-sajtov/'
  },
  content: {
    title: 'Контент-маркетинг и соцсети',
    description: 'Контент-стратегия и системное развитие площадок бизнеса.',
    href: '/services/kontent-marketing-i-socseti/'
  },
  seo: {
    title: 'SEO-продвижение',
    description: 'Оптимизация сайта и привлечение аудитории из поиска.',
    href: '/services/seo-prodvizhenie/'
  },
  ads: {
    title: 'Интернет-реклама',
    description: 'Настройка и ведение рекламных кампаний для бизнеса.',
    href: '/services/internet-reklama/'
  },
  automation: {
    title: 'Автоматизация и чат-боты',
    description: 'Автоматизация обработки обращений и бизнес-процессов.',
    href: '/services/avtomatizaciya-i-chat-boty/'
  },
  brand: {
    title: 'Продвижение личного бренда',
    description: 'Позиционирование и развитие экспертного бренда.',
    href: '/services/personal-brand-promotion/'
  },
  complex: {
    title: 'Комплексный маркетинг',
    description: 'Единая система продвижения бизнеса, контента и аналитики.',
    href: '/services/kompleksnyj-marketing/'
  },
  networking: {
    title: 'Нескучный Нетворкинг',
    description: 'Сообщество для деловых знакомств и развития профессиональных связей.',
    href: '/networking/'
  },
  consultation: {
    title: 'Консультация по маркетингу',
    description: 'Разбор текущих задач бизнеса и поиск точек роста.',
    href: '/consultation/'
  }
}

const byCluster = {
  'razrabotka-saytov': 'sites', 'sozdanie-saytov': 'sites', 'veb-razrabotka': 'sites',
  'ux-ui': 'sites', nocode: 'sites', 'mobilnye-prilozheniya': 'sites',
  'kontent-marketing': 'content', smm: 'content', 'telegram-marketing': 'content',
  'email-marketing': 'content', seo: 'seo', 'kontekstnaya-reklama': 'ads',
  'iskusstvennyy-intellekt': 'automation', 'chat-boty': 'automation',
  'lichnyy-brend': 'brand', 'monetizatsiya-ekspertnosti': 'brand',
  networking: 'networking', analitika: 'consultation', 'upravlenie-proektami': 'consultation'
}

export function getBlogServicePromo(cluster) {
  return offers[byCluster[cluster] || 'complex']
}
