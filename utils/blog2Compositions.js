// Each line represents six equal columns. Repeated letters form one card.
export const freshComposition = {
  areas: ['a a a b b b', 'a a a c d e'],
  variants: ['hero', 'wide', 'tile', 'tile', 'tile'],
  accents: [1]
}

export const blog2Promos = {
  'veb-razrabotka': {
    kind: 'strip', to: '/services/sozdanie-sajtov/', label: 'Услуга',
    title: 'Создание сайтов для бизнеса', description: 'От структуры и дизайна до запуска сайта.'
  },
  'kontekstnaya-reklama': {
    kind: 'line', to: '/services/kompleksnyj-marketing/', label: 'Услуга',
    title: 'Комплексный маркетинг', description: 'Стратегия, контент, реклама и аналитика для бизнеса.'
  },
  'monetizatsiya-ekspertnosti': {
    kind: 'panel', to: '/services/personal-brand-promotion/', label: 'Услуга',
    title: 'Продвижение личного бренда', description: 'Позиционирование и развитие экспертного присутствия.'
  },
  networking: {
    kind: 'photo', to: '/networking/', label: 'Спецпроект', title: 'Нескучный Нетворкинг',
    description: 'Деловые знакомства и профессиональное сообщество.', image: '/main2/networking-group.webp'
  }
}

export const blog2Compositions = {
  'razrabotka-saytov': {
    areas: ['a a a b b b', 'a a a c c c', 'd d e e f f'],
    variants: ['hero', 'wide', 'row', 'tile', 'tile', 'text'], accents: [2]
  },
  'sozdanie-saytov': {
    areas: ['a a b b c c', 'a a d d e e'],
    variants: ['portrait', 'tile', 'tile', 'row', 'row'], accents: [0]
  },
  'veb-razrabotka': {
    areas: ['a a a b b b', 'c c c d d d'],
    variants: ['wide', 'wide', 'row', 'text'], accents: []
  },
  'mobilnye-prilozheniya': {
    areas: ['a a a a b b', 'a a a a c c'],
    variants: ['hero', 'row', 'text'], accents: []
  },
  'ux-ui': {
    areas: ['a a b b c c'],
    variants: ['portrait', 'tile', 'text'], accents: []
  },
  'nocode': {
    areas: ['a a a a b b'],
    variants: ['wide', 'portrait'], accents: [1]
  },
  'kontent-marketing': {
    areas: ['a a a b b b', 'a a a c d e', 'f f g g h h', 'i i i j j j'],
    variants: ['hero', 'wide', 'tile', 'text', 'tile', 'tile', 'tile', 'text', 'wide', 'wide'],
    accents: [1, 6]
  },
  'seo': {
    areas: ['a a a b b b', 'a a a c c c'],
    variants: ['hero', 'row', 'text'], accents: []
  },
  'smm': {
    areas: ['a a a b b b'],
    variants: ['wide', 'text'], accents: []
  },
  'telegram-marketing': {
    areas: ['a a b b b b', 'a a c c c c'],
    variants: ['portrait', 'wide', 'row'], accents: []
  },
  'email-marketing': {
    areas: ['a a a a a a', 'b b b b b b'],
    variants: ['wide', 'text'], accents: []
  },
  'kontekstnaya-reklama': {
    areas: ['a a a b b b', 'c c c c c c'],
    variants: ['wide', 'tile', 'row'], accents: [0]
  },
  'lichnyy-brend': {
    areas: ['a a a a b b', 'c c c c b b', 'd d e e f f'],
    variants: ['wide', 'portrait', 'row', 'tile', 'tile', 'text'], accents: [1]
  },
  'monetizatsiya-ekspertnosti': {
    areas: ['a a a a b b', 'c c c c b b'],
    variants: ['wide', 'portrait', 'row'], accents: []
  },
  'networking': {
    areas: ['a a b b b b', 'a a c c d d'],
    variants: ['portrait', 'wide', 'row', 'text'], accents: [0]
  },
  'iskusstvennyy-intellekt': {
    areas: ['a a a a b b', 'a a a a c c', 'd d e e f f'],
    variants: ['hero', 'row', 'row', 'tile', 'tile', 'text'], accents: [2, 4]
  },
  'chat-boty': {
    areas: ['a a b b c c', 'a a b b c c'],
    variants: ['portrait', 'tile', 'tile'], accents: []
  },
  'analitika': {
    columns: 8, areas: ['a a a b b b b b'],
    variants: ['text', 'wide'], accents: [1]
  },
  'upravlenie-proektami': {
    areas: ['a a a a a a', 'b b b c c c'],
    variants: ['wide', 'tile', 'text'], accents: []
  }
}

export const blog2Tones = {
  'razrabotka-saytov': 'blue', 'sozdanie-saytov': 'orange', 'veb-razrabotka': 'blue',
  'mobilnye-prilozheniya': 'purple', 'ux-ui': 'purple', nocode: 'green',
  'kontent-marketing': 'green', seo: 'blue', smm: 'orange', 'telegram-marketing': 'blue',
  'email-marketing': 'purple', 'kontekstnaya-reklama': 'orange',
  'lichnyy-brend': 'purple', 'monetizatsiya-ekspertnosti': 'orange', networking: 'green',
  'iskusstvennyy-intellekt': 'blue', 'chat-boty': 'green', analitika: 'blue', 'upravlenie-proektami': 'purple'
}

export function compositionAreas(composition) {
  return composition.areas.map(row => `"${row}"`).join(' ')
}

export function compositionSlot(index) {
  return String.fromCharCode(97 + index)
}

export function getBlog2Composition(cluster, available) {
  const composition = blog2Compositions[cluster]
  if (composition && composition.variants.length <= available) return composition
  const count = Math.min(available, 3)
  return {
    areas: [Array.from({ length: 6 }, (_, index) => compositionSlot(Math.floor(index * count / 6))).join(' ')],
    variants: Array.from({ length: count }, () => 'tile'),
    accents: []
  }
}
