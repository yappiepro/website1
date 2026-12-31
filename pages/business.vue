<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import {
  ArrowRight,
  Users,
  Target,
  Lightbulb,
  MessageCircle,
  TrendingUp,
  CheckCircle,
  Menu,
  X,
  ChevronDown,
} from 'lucide-vue-next'
import gsap from 'gsap'
import MobileBottomNav from '~/components/layout/MobileBottomNav.vue'
import BaseMobileMenu from '~/components/layout/BaseMobileMenu.vue'
import Footer from '~/components/layout/Footer.vue'
import AuthModal from '~/components/auth/AuthModal.vue'
import BusinessDirectory from '~/components/business/BusinessDirectory.vue'

const { isAuthenticated, ensureUser } = useAuth()

// Принудительно проверяем сессию на клиенте
onMounted(async () => {
  await ensureUser()
})

// SEO для страницы
useSeoMeta({
  title: 'Бизнес Сетка — мастермайнд для предпринимателей | Артём Селифанов',
  description:
    'Закрытый клуб предпринимателей и экспертов. Мастермайнд-группы, бизнес-разборы, нетворкинг. 250 участников. Артём Селифанов — Бизнес Сетка.',
  keywords:
    'мастермайнд для предпринимателей, закрытый клуб бизнес, бизнес-разбор, нетворкинг предпринимателей, бизнес сообщество, Артём Селифанов',
  robots: 'index, follow',
  ogTitle: 'Бизнес Сетка — мастермайнд для предпринимателей',
  ogDescription:
    'Закрытый клуб предпринимателей и экспертов. Мастермайнд-группы, бизнес-разборы, нетворкинг.',
  ogType: 'website',
  ogUrl: 'https://artemselifanov.ru/business/',
  ogImage: 'https://artemselifanov.ru/reference/openGraph/business.webp',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Бизнес Сетка — мастермайнд для предпринимателей',
  twitterDescription:
    'Закрытый клуб предпринимателей и экспертов. Мастермайнд-группы, бизнес-разборы, нетворкинг.',
  twitterImage: 'https://artemselifanov.ru/reference/openGraph/business.webp',
})

import { breadcrumbSchema, jsonLd, siteUrl } from '~/utils/seo'

useHead({
  link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/business/' }],
  script: [
    {
      key: 'business-breadcrumbs-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd(
        breadcrumbSchema([
          { label: 'Главная', href: `${siteUrl}/` },
          { label: 'Бизнес Сетка' },
        ])
      ),
    },
    {
      key: 'business-service-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${siteUrl}/business/#service`,
        name: 'Бизнес Сетка — мастермайнд для предпринимателей',
        description:
          'Закрытый клуб предпринимателей: поддержка сообщества, бизнес-разборы и мастермайнд-группы для роста бизнеса и личного бренда.',
        url: `${siteUrl}/business/`,
        serviceType: [
          'Закрытый клуб предпринимателей',
          'Мастермайнд',
          'Бизнес-разборы',
        ],
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: { '@type': 'Country', name: 'Россия' },
        inLanguage: 'ru-RU',
      }),
    },
  ],
})

const isMobileMenuOpen = ref(false)

const isMenuOpen = ref(false)
const scrolled = ref(false)
const showAuthModal = ref(false)

// Меню для мобильных
const mobileMenuItems = [
  { href: '/', label: 'Главная' },
  { href: '#membership', label: 'Участие' },
  { href: '#events', label: 'События' },
  { href: '#ventures', label: 'Проекты' },
  { href: '/blog/', label: 'Блог' },
  { href: '/networking/', label: 'Нескучный нетворкинг' },
  { href: '/yappie/', label: 'Веб-разработка' },
]

// Прогресс-бар скролла
const scrollProgress = ref(0)

function handleScroll() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
  scrollProgress.value = (winScroll / height) * 100
  scrolled.value = winScroll > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)

  const progressBar = document.querySelector('.progress-bar')

  // Анимация прогресс-бара
  if (progressBar) {
    gsap.to(progressBar, {
      width: '100%',
      duration: 2,
      ease: 'power2.out',
      delay: 0.5,
    })
  }

  // GSAP анимация прыгающего мяча внутри карточки ФОКУС
  const ball = document.querySelector('.bounce-ball')
  if (ball) {
    // Простая анимация подпрыгивания на месте
    gsap.to(ball, {
      y: -15,
      duration: 0.6,
      ease: 'power1.out',
      repeat: -1,
      yoyo: true,
    })
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Направления сообщества
const directions = [
  {
    icon: Users,
    title: 'Поддержка',
    description: 'Комьюнити предпринимателей и экспертов для взаимопомощи и роста',
    features: [
      'Нетворкинг с единомышленниками',
      'Обмен опытом и лучшими практиками',
      'Закрытый чат сообщества',
      'Регулярные онлайн-встречи',
    ],
  },
  {
    icon: Target,
    title: 'Бизнес-разборы',
    description: 'Практические разборы реальных бизнес-кейсов',
    stats: '3 разбора проведено',
    features: [
      'Разбор бизнес-стратегии',
      'Аудит сайтов и воронок',
      'Индивидуальные консультации',
      'Рекомендации по улучшению',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Мастермайнд группа',
    description: 'Интенсивная работа в мини-группе предпринимателей',
    price: '37 500 ₽',
    highlighted: true,
    features: [
      '4 групповые встречи по 2+ часа',
      'Разбор стратегии каждого участника',
      'Групповая динамика и поддержка',
      'Доступ к базе знаний',
      'Закрытый чат участников',
      'Персональные рекомендации',
    ],
  },
]

// Для кого сообщество
const audience = [
  {
    icon: TrendingUp,
    title: 'Предприниматели',
    description: 'Владельцы малого и среднего бизнеса, которые хотят масштабироваться',
  },
  {
    icon: MessageCircle,
    title: 'Эксперты',
    description: 'Консультанты, коучи, специалисты с глубокими знаниями в своей области',
  },
  {
    icon: Users,
    title: 'Руководители',
    description: 'Топ-менеджеры и руководители направлений, стремящиеся к развитию',
  },
]

// FAQ
const faqs = [
  {
    question: 'Что такое «Бизнес Сетка» и для кого она создана?',
    answer:
      '«Бизнес Сетка» — это закрытый клуб предпринимателей и экспертов, объединяющий 250 участников. Сообщество создано для тех, кто хочет масштабировать бизнес через нетворкинг, разборы реальных кейсов и мастермайнд-группы. В отличие от открытых бизнес-конференций, здесь нет случайных людей — каждый участник проходит отбор и приходит с конкретными задачами роста.',
  },
  {
    question: 'Что такое мастермайнд и чем он полезен для предпринимателя?',
    answer:
      'Мастермайнд — это формат групповой работы, при котором 4–8 предпринимателей регулярно встречаются и разбирают задачи каждого участника. В отличие от коучинга (работа с одним специалистом) или курса (обучение по шаблону), в мастермайнде вы получаете коллективный интеллект людей, которые уже решали похожие задачи в своём бизнесе. Это один из самых эффективных инструментов для масштабирования малого и среднего бизнеса.',
  },
  {
    question: 'Как проходит мастермайнд в «Бизнес Сетке»? Формат и расписание?',
    answer:
      'Мастермайнд включает 4 онлайн-встречи по 2+ часа. На каждой сессии разбирается бизнес-задача одного из участников: текущая ситуация → ключевые ограничения → решения от группы → конкретные шаги. Каждый участник получает персональный разбор своего проекта плюс постоянную обратную связь в групповом чате.',
  },
  {
    question: 'Сколько стоит участие в мастермайнде и что в него входит?',
    answer:
      'Стоимость участия — 37 500 ₽. В программу входит: 4 групповые онлайн-встречи по 2+ часа, персональный разбор вашего бизнеса и стратегии, доступ в закрытый чат участников, база знаний сообщества и рекомендации по развитию. Количество мест в группе ограничено — для фиксации места напишите в Telegram.',
  },
  {
    question: 'Кто участвует в мастермайнде — какие бизнесы и ниши?',
    answer:
      'В сообществе собраны предприниматели из разных ниш: IT-бизнес, консалтинг, производство, онлайн-образование, e-commerce, сервисный бизнес. Разнообразие ниш — это преимущество: решения из одной отрасли часто неожиданно хорошо работают в другой. Единственный критерий отбора — готовность делиться опытом и реально работать над своим бизнесом.',
  },
  {
    question: 'Чем мастермайнд в «Бизнес Сетке» отличается от бизнес-клубов и акселераторов?',
    answer:
      'Большинство бизнес-клубов — это нетворкинг-встречи без системной работы над вашим бизнесом. Акселераторы заточены под стартапы с инвестиционной моделью. «Бизнес Сетка» — практическая работа в мини-группе без лишней теории: каждая встреча заканчивается конкретными действиями для каждого участника. Малый формат группы (4–8 человек) обеспечивает глубину проработки, которую невозможно получить в большом клубе.',
  },
  {
    question: 'Что такое бизнес-разбор и как на него попасть?',
    answer:
      'Бизнес-разбор — это разовая экспертная сессия, на которой Артём и участники сообщества анализируют ваш конкретный бизнес-кейс: стратегию, сайт, воронку продаж или маркетинг. Уже проведено 3 разбора. Попасть на разбор можно как участнику сообщества. Напишите в Telegram @artemselifanov с кратким описанием вашего запроса.',
  },
  {
    question: 'Как стать участником «Бизнес Сетки»?',
    answer:
      'Шаг 1: Вступите в Telegram-сообщество по кнопке на сайте — это бесплатно. Шаг 2: Познакомьтесь с участниками в чате. Шаг 3: Если хотите участвовать в мастермайнде — напишите Артёму в Telegram для короткого знакомства (15 минут). Шаг 4: После подтверждения — оплата и старт в ближайшей группе. Текущая загрузка группы: уточняйте при записи.',
  },
  {
    question: 'Когда стартует следующая мастермайнд-группа?',
    answer:
      'Группы стартуют по мере набора участников. Ближайший старт — уточняйте в Telegram. Рекомендуем подавать заявку заранее: количество мест ограничено 8 участниками в группе. Ранним участникам — приоритет при формировании группы и фиксация текущей цены.',
  },
  {
    question: 'Какой результат можно ожидать от участия в мастермайнде?',
    answer:
      'Участники отмечают три ключевых эффекта: (1) решение застрявших задач — за 4 встречи разбирается 2–4 конкретных бизнес-проблем каждого участника; (2) расширение круга — партнёры и клиенты из числа участников сообщества; (3) фокус и темп — групповая динамика не даёт откладывать важные решения. Конкретные цифры зависят от вашего бизнеса и вовлечённости.',
  },
  {
    question: 'Возможен ли возврат, если формат не подошёл?',
    answer:
      'Да. Если после первой сессии мастермайнда вы понимаете, что формат не соответствует вашим ожиданиям — возврат рассматривается индивидуально. Напишите напрямую: @artemselifanov. Мы заинтересованы в том, чтобы каждый участник получал ценность, а не просто платил за место.',
  },
  {
    question: 'Можно ли участвовать в «Бизнес Сетке» и в «Нескучном Нетворкинге» одновременно?',
    answer:
      'Да, и многие участники именно так и делают. «Нескучный Нетворкинг» фокусируется на развитии личного бренда и контент-маркетинге в социальных сетях. «Бизнес Сетка» — на бизнес-задачах: стратегия, масштабирование, партнёрства. Форматы отлично дополняют друг друга: сильный личный бренд усиливает нетворкинг в бизнес-сообществе.',
  },
]

const activeFaqIndex = ref(null)

function toggleFaq(index) {
  activeFaqIndex.value = activeFaqIndex.value === index ? null : index
}
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900 antialiased">
    <!-- Прогресс-бар -->
    <div class="hidden md:block fixed top-0 left-0 w-full h-1 z-[60] bg-gray-100">
      <div
        class="h-full bg-purple-600 transition-all duration-150 ease-out"
        :style="{ width: scrollProgress + '%' }"
      ></div>
    </div>

    <!-- Хедер -->
    <header
      :class="[
        'fixed left-4 right-4 z-40 transition-all duration-300 md:backdrop-blur-xl md:rounded-2xl',
        scrolled ? 'bg-transparent md:bg-white/80 md:shadow-lg' : 'bg-white/20',
        'md:top-0 top-4',
      ]"
    >
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8">
        <div class="h-14 md:h-16 flex items-center">
          <!-- Левая зона: Логотип (виден на мобильных только без скролла) -->
          <div :class="['transition-all duration-300', scrolled ? 'hidden' : 'block md:block']">
            <a href="/" class="group flex items-center gap-3">
              <img
                src="/reference/business.webp"
                quality="75"
                alt="Бизнес Сетка — логотип закрытого клуба предпринимателей"
                class="w-10 h-10 rounded-lg"
              />
              <span class="text-sm font-bold tracking-tight text-gray-900">БИЗНЕС СЕТКА</span>
            </a>
          </div>

          <!-- Центральная зона: Десктопное меню -->
          <nav
            class="hidden md:flex items-center gap-1 flex-1 justify-center transition-all duration-300"
          >
            <a
              href="/"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >Главная</a
            >
            <a
              href="#membership"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >Участие</a
            >
            <a
              href="#events"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >События</a
            >
            <a
              href="#ventures"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >Проекты</a
            >
            <a
              href="/blog/"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >Блог</a
            >
            <a
              href="/networking/"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-white/50 rounded-lg transition-all"
              >Нескучный нетворкинг</a
            >
            <a
              href="/yappie/"
              class="px-4 py-2 text-sm text-violet-600 hover:text-violet-700 rounded-lg transition-all"
              >Веб-разработка</a
            >
          </nav>

          <!-- Правая зона: CTA кнопка -->
          <div class="hidden md:block shrink-0">
            <a
              href="https://t.me/artemselifanov"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-gray-900/90 hover:bg-gray-900 rounded-xl transition-all backdrop-blur-sm"
            >
              <span>Связаться</span>
            </a>
          </div>

          <!-- Бургер для мобильных -->
          <button
            :class="[
              'md:hidden p-2 rounded-xl transition-all absolute right-4 z-50',
              scrolled ? 'bg-white/90 hover:bg-white' : 'hover:bg-gray-100',
            ]"
            @click="isMenuOpen = !isMenuOpen"
            :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          >
            <Menu v-if="!isMenuOpen" class="w-6 h-6 text-gray-700" />
            <X v-else class="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </header>

    <!-- Мобильное меню -->
    <BaseMobileMenu
      v-model="isMenuOpen"
      :menu-items="mobileMenuItems"
      cta-link="https://t.me/+mFUh7ye6U6NjNzli"
      cta-text="Вступить в клуб"
      theme="light"
      accent-color="purple"
    />

    <!-- Основной контент -->
    <main role="main">
      <!-- Hero: Bento Grid -->
      <section
        id="bento-section"
        class="pt-24 md:pt-32 pb-16 px-4 sm:px-6 bg-gradient-to-br from-gray-50 to-white relative"
      >
        <div class="max-w-[1600px] mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <!-- Identity -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300"
            >
              <div class="flex items-center gap-2 mb-4">
                <span class="text-[10px] font-semibold tracking-wider text-gray-400">БРЕНД</span>
              </div>
              <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                БИЗНЕС СЕТКА — закрытый клуб и мастермайнд для предпринимателей
              </h1>
              <div class="relative w-full h-8 mb-3">
                <div class="absolute inset-0 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    class="absolute left-0 top-0 h-full w-0 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full progress-bar"
                  ></div>
                </div>
                <span
                  class="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-white"
                  >развивать бизнес вместе</span
                >
              </div>
              <p class="text-sm text-gray-500">Сообщество предпринимателей и экспертов</p>
            </div>

            <!-- Navigation -->
            <div
              class="md:col-span-1 lg:col-span-2 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300"
            >
              <nav class="flex flex-wrap items-center justify-center gap-6 md:gap-12 h-full">
                <a href="#membership" class="group flex items-center gap-2">
                  <span
                    class="text-lg md:text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors"
                    >УЧАСТИЕ</span
                  >
                  <ArrowRight
                    class="w-4 h-4 text-gray-300 group-hover:text-purple-600 transition-colors opacity-0 group-hover:opacity-100"
                  />
                </a>
                <span class="hidden md:block w-px h-6 bg-gray-200"></span>
                <a href="#events" class="group flex items-center gap-2">
                  <span
                    class="text-lg md:text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors"
                    >СОБЫТИЯ</span
                  >
                  <ArrowRight
                    class="w-4 h-4 text-gray-300 group-hover:text-purple-600 transition-colors opacity-0 group-hover:opacity-100"
                  />
                </a>
                <span class="hidden md:block w-px h-6 bg-gray-200"></span>
                <a href="#ventures" class="group flex items-center gap-2">
                  <span
                    class="text-lg md:text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors"
                    >ПРОЕКТЫ</span
                  >
                  <ArrowRight
                    class="w-4 h-4 text-gray-300 group-hover:text-purple-600 transition-colors opacity-0 group-hover:opacity-100"
                  />
                </a>
              </nav>
            </div>

            <!-- CTA -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              @click="window.open('https://t.me/+mFUh7ye6U6NjNzli', '_blank')"
            >
              <div class="flex items-center justify-between h-full">
                <div>
                  <span class="text-[10px] font-semibold tracking-wider text-gray-400"
                    >ДЕЙСТВИЕ</span
                  >
                  <h3 class="text-2xl md:text-3xl font-bold text-gray-900 mt-2">ВСТУПИТЬ</h3>
                </div>
                <ArrowRight
                  class="w-6 h-6 text-gray-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-all"
                />
              </div>
            </div>

            <!-- Metric -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-gradient-to-br from-purple-600 via-purple-500 to-purple-400 rounded-3xl text-white hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
            >
              <span class="text-[10px] font-semibold tracking-wider text-purple-200">МЕТРИКА</span>
              <div class="mt-4">
                <div class="text-5xl md:text-6xl font-bold">250</div>
                <p class="text-purple-100 mt-2 text-sm md:text-base">участников</p>
              </div>
              <div class="mt-6 pt-4 border-t border-white/20">
                <span class="text-xs font-semibold text-purple-200">ОТЧЁТ 2026</span>
              </div>
            </div>

            <!-- Manifesto -->
            <div
              class="md:col-span-1 lg:col-span-2 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-[10px] font-semibold tracking-wider text-gray-400">МАНИФЕСТ</span>
              <div class="mt-4">
                <h2
                  class="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-400 leading-none"
                >
                  БЫСТРЫЙ<br />РОСТ
                </h2>
                <p class="text-gray-600 mt-4 text-base md:text-lg max-w-md">
                  Операционная система для современных бизнес-сообществ
                </p>
              </div>
            </div>

            <!-- Focus -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300 overflow-hidden relative min-h-[200px] md:min-h-[250px]"
            >
              <span class="text-[10px] font-semibold tracking-wider text-gray-400">ФОКУС</span>
              <div class="absolute inset-0 overflow-hidden">
                <div
                  class="absolute bottom-3 right-3 w-9 h-9 md:w-12 md:h-12 bg-gradient-to-br from-purple-500 to-purple-300 rounded-full bounce-ball"
                ></div>
              </div>
              <span class="text-[10px] font-semibold tracking-wider text-gray-400 mt-auto block"
                >АБСТРАКТНАЯ ЛОГИКА</span
              >
            </div>

            <!-- Connect -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-[10px] font-semibold tracking-wider text-gray-400">КОНТАКТЫ</span>
              <div class="flex flex-wrap gap-2 mt-4">
                <a
                  href="https://t.me/artemselifanov"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-purple-100 hover:text-purple-700 rounded-full transition-all border border-gray-200"
                  >Telegram</a
                >
                <a
                  href="https://max.ru/join/SFsv9-wXr61buZwRkTSUm74ablM_yss3RXWimOOmJtU"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-green-100 hover:text-green-700 rounded-full transition-all border border-gray-200"
                  >Max</a
                >
                <a
                  href="https://vk.ru/artselifanov"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 rounded-full transition-all border border-gray-200"
                  >VK</a
                >
              </div>
              <a
                href="mailto:a9535487323@yandex.ru"
                class="mt-4 block text-sm text-gray-500 hover:text-purple-600 transition-colors"
                >a9535487323@yandex.ru</a
              >
            </div>

            <!-- Purple spacer -->
            <div
              class="md:col-span-1 lg:col-span-2 p-6 md:p-8 bg-gradient-to-br from-purple-600 to-purple-500 rounded-3xl hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 flex items-end justify-between"
            >
              <div class="text-white">
                <span class="text-[10px] font-semibold tracking-wider text-purple-200"
                  >СООБЩЕСТВО</span
                >
                <h3 class="text-2xl md:text-3xl font-bold mt-2">Объединяем лучших</h3>
              </div>
              <div class="text-white/80 text-sm font-semibold">S1 2026</div>
            </div>

            <!-- Access -->
            <div
              class="md:col-span-1 lg:col-span-1 p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              @click="window.open('https://t.me/+mFUh7ye6U6NjNzli', '_blank')"
            >
              <span class="text-[10px] font-semibold tracking-wider text-gray-400">ДОСТУП</span>
              <h3
                class="text-lg md:text-xl font-bold text-gray-900 mt-3 group-hover:text-purple-600 transition-colors"
              >
                ПОЛУЧИТЬ<br />РАННИЙ ДОСТУП
              </h3>
              <div class="mt-4">
                <div class="relative w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    class="absolute left-0 top-0 h-full w-[40%] bg-gradient-to-r from-purple-600 to-purple-400 rounded-full"
                  ></div>
                </div>
                <span class="text-xs font-semibold text-purple-600 mt-2 block"
                  >40% мест занято</span
                >
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Направления -->
      <section id="membership" class="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div class="max-w-[1600px] mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-wider text-purple-600">НАПРАВЛЕНИЯ</span>
            <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Что мы предлагаем</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              v-for="(direction, index) in directions"
              :key="index"
              :class="[
                'p-6 md:p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl',
                direction.highlighted
                  ? 'bg-gradient-to-br from-purple-600 via-purple-500 to-purple-400 border-purple-400 text-white hover:shadow-purple-500/30'
                  : 'bg-white border-gray-200 hover:border-purple-200',
              ]"
            >
              <component
                :is="direction.icon"
                :class="[
                  'w-10 h-10 mb-4',
                  direction.highlighted ? 'text-white/80' : 'text-purple-600',
                ]"
              />

              <h3
                :class="[
                  'text-xl md:text-2xl font-bold mb-2',
                  direction.highlighted ? 'text-white' : 'text-gray-900',
                ]"
              >
                {{ direction.title }}
              </h3>
              <p
                :class="[
                  'text-sm mb-4',
                  direction.highlighted ? 'text-purple-100' : 'text-gray-600',
                ]"
              >
                {{ direction.description }}
              </p>

              <div
                v-if="direction.stats"
                :class="[
                  'inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4',
                  direction.highlighted
                    ? 'bg-white/20 text-white'
                    : 'bg-purple-100 text-purple-700',
                ]"
              >
                {{ direction.stats }}
              </div>

              <div
                v-if="direction.price"
                :class="[
                  'mb-4 p-4 rounded-2xl',
                  direction.highlighted ? 'bg-white/10' : 'bg-purple-50',
                ]"
              >
                <div
                  :class="[
                    'text-2xl md:text-3xl font-bold',
                    direction.highlighted ? 'text-white' : 'text-purple-600',
                  ]"
                >
                  {{ direction.price }}
                </div>
                <div
                  :class="['text-xs', direction.highlighted ? 'text-purple-200' : 'text-gray-500']"
                >
                  {{ direction.period }}
                </div>
              </div>

              <ul :class="['space-y-2']">
                <li
                  v-for="(feature, i) in direction.features"
                  :key="i"
                  :class="[
                    'flex items-start gap-2 text-sm',
                    direction.highlighted ? 'text-purple-100' : 'text-gray-600',
                  ]"
                >
                  <CheckCircle
                    :class="[
                      'w-4 h-4 mt-0.5 flex-shrink-0',
                      direction.highlighted ? 'text-white/60' : 'text-purple-400',
                    ]"
                  />
                  <span>{{ feature }}</span>
                </li>
              </ul>

              <a
                v-if="direction.highlighted"
                href="https://t.me/artemselifanov"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-600 hover:bg-purple-50 rounded-xl font-semibold transition-all w-full justify-center"
              >
                <span>Подать заявку</span>
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Как это работает -->
      <section class="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div class="max-w-[1600px] mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-wider text-purple-600"
              >КАК ЭТО РАБОТАЕТ</span
            >
            <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mt-3">ПУТЬ УЧАСТНИКА</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-5xl md:text-6xl font-black text-purple-600 block mb-4">01</span>
              <h3 class="text-lg md:text-xl font-bold text-gray-900 mb-2">Подаёшь заявку</h3>
              <p class="text-gray-600 text-sm">
                Пишешь в Telegram — коротко о себе и своём проекте. Мы отвечаем в течение 24 часов.
              </p>
            </div>

            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-5xl md:text-6xl font-black text-purple-600 block mb-4">02</span>
              <h3 class="text-lg md:text-xl font-bold text-gray-900 mb-2">Короткий созвон</h3>
              <p class="text-gray-600 text-sm">
                15-минутный разговор для знакомства и проверки того, что формат подходит под твои
                задачи.
              </p>
            </div>

            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-5xl md:text-6xl font-black text-purple-600 block mb-4">03</span>
              <h3 class="text-lg md:text-xl font-bold text-gray-900 mb-2">Вступаешь в группу</h3>
              <p class="text-gray-600 text-sm">
                Оплата → доступ в закрытый чат → стартовая встреча группы.
              </p>
            </div>

            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <span class="text-5xl md:text-6xl font-black text-purple-600 block mb-4">04</span>
              <h3 class="text-lg md:text-xl font-bold text-gray-900 mb-2">Проходишь 4 встречи</h3>
              <p class="text-gray-600 text-sm">
                4 сессии по 2+ часа. Разбор участника, обратная связь от группы, конкретные шаги.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Для кого -->
      <section class="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div class="max-w-[1600px] mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-wider text-purple-600">АУДИТОРИЯ</span>
            <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Для кого сообщество</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              v-for="(item, index) in audience"
              :key="index"
              class="p-6 md:p-8 bg-white rounded-3xl border border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300"
            >
              <component :is="item.icon" class="w-10 h-10 text-purple-600 mb-4" />
              <h3 class="text-xl font-bold text-gray-900 mb-2">{{ item.title }}</h3>
              <p class="text-gray-600 text-sm">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Отзывы -->
      <section class="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div class="max-w-[1600px] mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-wider text-purple-600"
              >ОТЗЫВЫ УЧАСТНИКОВ</span
            >
            <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
              ЧТО ГОВОРЯТ В СООБЩЕСТВЕ
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <p class="text-gray-700 text-sm md:text-base leading-relaxed mb-4 italic">
                «За 2 месяца мастермайнда я пересмотрел юнит-экономику своего продукта и нашёл узкое
                место, которое тормозило масштабирование. Группа дала взгляд со стороны, который я
                не мог получить внутри команды»
              </p>
              <div class="border-t-2 border-gray-200 pt-4">
                <strong class="text-base font-bold text-gray-900">Дмитрий В.</strong>
                <p class="text-xs text-gray-600 mt-1">Владелец производства, Екатеринбург</p>
              </div>
            </div>

            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <p class="text-gray-700 text-sm md:text-base leading-relaxed mb-4 italic">
                «Ожидал полезных знакомств — получил партнёра по бизнесу. Нетворкинг здесь работает
                иначе: не визитки, а реальные совместные проекты»
              </p>
              <div class="border-t-2 border-gray-200 pt-4">
                <strong class="text-base font-bold text-gray-900">Алексей М.</strong>
                <p class="text-xs text-gray-600 mt-1">IT-предприниматель, Москва</p>
              </div>
            </div>

            <div
              class="p-6 md:p-8 bg-white rounded-3xl border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              <p class="text-gray-700 text-sm md:text-base leading-relaxed mb-4 italic">
                «Групповая динамика мастермайнда — это мощно. Когда 6 предпринимателей смотрят на
                твою задачу, находятся решения, до которых ты бы сам не дошёл ещё год»
              </p>
              <div class="border-t-2 border-gray-200 pt-4">
                <strong class="text-base font-bold text-gray-900">Ольга Р.</strong>
                <p class="text-xs text-gray-600 mt-1">Консультант по управлению, Санкт-Петербург</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section id="events" class="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-wider text-purple-600">FAQ</span>
            <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mt-3">Частые вопросы</h2>
          </div>

          <div class="space-y-3">
            <div
              v-for="(faq, index) in faqs"
              :key="index"
              class="border border-gray-200 rounded-2xl overflow-hidden hover:border-purple-200 transition-colors"
            >
              <button
                class="w-full px-6 py-4 md:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                @click="toggleFaq(index)"
              >
                <span class="text-sm md:text-base font-semibold text-gray-900 pr-4">{{
                  faq.question
                }}</span>
                <ChevronDown
                  :class="[
                    'w-5 h-5 text-gray-400 transition-transform flex-shrink-0',
                    activeFaqIndex === index ? 'rotate-180 text-purple-600' : '',
                  ]"
                />
              </button>
              <div
                v-show="activeFaqIndex === index"
                class="px-6 pb-4 md:pb-5 text-sm text-gray-600 leading-relaxed"
              >
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section
        id="ventures"
        class="py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-br from-purple-600 via-purple-500 to-purple-400"
      >
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl md:text-5xl font-bold text-white mb-4">Готовы присоединиться?</h2>
          <p class="text-purple-100 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Оставьте заявку и мы свяжемся с вами для обсуждения деталей участия в сообществе
          </p>
          <a
            href="https://t.me/artemselifanov"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-3 px-8 py-4 bg-white text-purple-600 hover:bg-purple-50 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-purple-900/20 hover:shadow-2xl hover:shadow-purple-900/30 hover:scale-105"
          >
            <span>Связаться в Telegram</span>
            <ArrowRight class="w-5 h-5" />
          </a>
        </div>
      </section>

      <!-- Каталог участников -->
      <section id="directory" class="py-16 md:py-24 px-4 sm:px-6 bg-gray-50">
        <div class="max-w-[1600px] mx-auto">
          <template v-if="isAuthenticated">
            <BusinessDirectory />
          </template>
          <template v-else>
            <div class="text-center py-12">
              <Users class="w-16 h-16 text-purple-300 mx-auto mb-4" />
              <h3 class="text-2xl font-bold text-gray-900 mb-2">Каталог участников</h3>
              <p class="text-gray-500 mb-6 max-w-md mx-auto">
                Войдите, чтобы видеть контакты и бизнесы участников клуба
              </p>
              <button
                type="button"
                class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-medium rounded-xl hover:from-purple-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-purple-500/25 cursor-pointer"
                @click="showAuthModal = true"
              >
                Войти
              </button>
            </div>
          </template>
        </div>
      </section>
    </main>

    <!-- Модальное окно авторизации -->
    <AuthModal v-model="showAuthModal" />

    <!-- Footer -->
    <Footer :show-cta="false" bg-class="bg-gray-900" />

    <!-- Нижняя навигация для мобильных -->
    <MobileBottomNav theme="light" />
  </div>
</template>

<style scoped>
/* Плавная прокрутка для якорных ссылок */
html {
  scroll-behavior: smooth;
}

/* Скрытие скроллбара для чистого дизайна */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #c4b5fd;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a78bfa;
}
</style>
