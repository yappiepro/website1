export const calculatorConfig = {
  socials: {
    baseMonthly: 60000,
    basePosts: 10,
    extraPostMonthly: 2000,
    platforms: ['VK', 'Дзен', 'Telegram', 'MAX', 'TenChat', 'Сетка'],
    postsRange: { min: 4, max: 30, step: 2, default: 10 },
  },
  bots: {
    types: [
      { id: 'simple', name: 'Простой бот', desc: 'Меню, ответы, сбор контактов', price: 50000 },
      { id: 'funnel', name: 'Бот с воронкой', desc: 'Сценарии, анкетирование, квалификация заявок', price: 70000 },
      { id: 'complex', name: 'Сложный бот', desc: 'Ветвления, интеграции, уведомления, автоматизация', price: 150000 },
    ],
  },
  ads: {
    setupPerSystem: 20000,
    monthlyPerSystem: 40000,
    extraCampaignMonthly: 10000,
    systems: ['VK Ads', 'Яндекс Директ'],
    campaignsRange: { min: 1, max: 5, step: 1, default: 1 },
    budgetRange: { min: 50000, max: 1000000, step: 25000, default: 150000 },
  },
  channels: {
    createPrice: 15000,
    monthlyBase: 20000,
    basePosts: 10,
    extraPostMonthly: 1500,
    postsRange: { min: 4, max: 30, step: 2, default: 10 },
  },
  site: {
    landing: { base: 50000, baseScreens: 5, perScreen: 6000, range: { min: 1, max: 15, step: 1, default: 5 } },
    multipage: { base: 80000, basePages: 5, perPage: 10000, range: { min: 1, max: 50, step: 1, default: 10 } },
    shop: { base: 150000, baseProducts: 200, perProduct: 35, range: { min: 10, max: 10000, step: 10, default: 100 } },
    shopExtras: [
      { id: 'pay', name: 'Онлайн-оплата', price: 20000 },
      { id: 'filters', name: 'Фильтры каталога', price: 25000 },
      { id: 'cabinet', name: 'Личные кабинеты', price: 30000 },
    ],
  },
  seo: {
    baseOneTime: 50000,
    complexMonthlyBase: 50000,
    basePages: 50,
    perPageMonthly: 500,
    pagesRange: { min: 10, max: 200, step: 10, default: 50 },
  },
  complexMonthly: 125000,
}
