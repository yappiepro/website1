<template>
  <div class="min-h-screen bg-white text-gray-900 antialiased overflow-x-hidden">
    <!-- Preload критических ресурсов для LCP -->
    <Head>
      <link
        rel="preload"
        as="image"
        href="/reference/IMG_7089.webp"
        imagesrcset="/reference/IMG_7089.webp 110w, /reference/IMG_7089.webp 85w, /reference/IMG_7089.webp 60w"
        imagesizes="100vw"
      />
      <link
        rel="preload"
        as="image"
        href="/reference/IMG_7082.webp"
        imagesrcset="/reference/IMG_7082.webp 100w, /reference/IMG_7082.webp 75w, /reference/IMG_7082.webp 55w"
        imagesizes="100vw"
      />
      <link
        rel="preload"
        as="image"
        href="/reference/IMG_7084.webp"
        imagesrcset="/reference/IMG_7084.webp 90w, /reference/IMG_7084.webp 70w, /reference/IMG_7084.webp 50w"
        imagesizes="100vw"
      />
      <link
        rel="preload"
        as="image"
        href="/reference/IMG_7083.webp"
        imagesrcset="/reference/IMG_7083.webp 100w, /reference/IMG_7083.webp 75w, /reference/IMG_7083.webp 55w"
        imagesizes="100vw"
      />
      <link
        rel="preload"
        as="image"
        href="/reference/IMG_7090.webp"
        imagesrcset="/reference/IMG_7090.webp 90w, /reference/IMG_7090.webp 70w, /reference/IMG_7090.webp 50w"
        imagesizes="100vw"
      />
    </Head>

    <!-- Прогресс-бар скролла -->
    <ScrollProgress />

    <!-- Хедер -->
    <Header
      v-model="isMobileMenuOpen"
      :menu-items="headerMenuItems"
      cta-link="https://t.me/artemselifanov"
      cta-text="Связаться"
    />

    <!-- Мобильное меню -->
    <BaseMobileMenu
      v-model="isMobileMenuOpen"
      :menu-items="mobileMenuItems"
      cta-link="https://t.me/artemselifanov"
      cta-text="Связаться в Telegram"
      theme="light"
    />

    <!-- Основной контент -->
    <main role="main">
    <section class="screen social-platforms platforms-ref"><h2>Площадки, на которых<br>есть ваша аудитория</h2><p class="lead">Каждая площадка решает свою задачу: реклама приводит холодный трафик, контент греет и прогревает, мессенджеры доводят до заявки. Выбираем связку под вашу нишу и бюджет.</p><div class="plat-subhead"><span>СОЦИАЛЬНЫЕ СЕТИ</span><span class="plat-line"></span></div><div class="plat-grid plat-grid-socials"><article class="plat-card"><header><h3>ВКонтакте</h3><span class="plat-icon">VK</span></header><p class="plat-desc"><b>Быстрый запуск рекламы и локальный спрос.</b> Таргет по гео и интересам, сообщества и товары приводят заявки уже в первые недели.</p></article><article class="plat-card"><header><h3>Telegram</h3><span class="plat-icon"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2z" fill="currentColor"/></svg></span></header><p class="plat-desc"><b>Прогрев тёплой аудитории и продажи через экспертный контент.</b> Посты и воронки с ботом собирают заявки без рекламного бюджета.</p></article><article class="plat-card"><header><h3>Дзен</h3><span class="plat-icon">✦</span></header><p class="plat-desc"><b>Органический охват без прямого бюджета.</b> Статьи и обзоры приводят читателей, которые уже ищут решение своей задачи.</p></article><article class="plat-card"><header><h3>TenChat</h3><span class="plat-icon">T</span></header><p class="plat-desc"><b>B2B-связи и деловая репутация.</b> Партнёры, заказчики и рекомендации внутри профессионального сообщества.</p></article><article class="plat-card"><header><h3>Сетка</h3><span class="plat-icon">S</span></header><p class="plat-desc"><b>Экспертность и личный бренд.</b> Полезные связи со специалистами и предпринимателями без рекламных затрат.</p></article></div><div class="plat-subhead"><span>МЕССЕНДЖЕРЫ И КАНАЛЫ</span><span class="plat-line"></span></div><div class="plat-grid plat-grid-msg"><article class="plat-card"><header><h3>MAX</h3><span class="plat-icon">◯</span></header><p class="plat-desc"><b>Дополнительный канал в российской цифровой среде.</b> Подписчики мессенджера и прямое взаимодействие с аудиторией.</p></article><article class="plat-card"><header><h3>Threads</h3><span class="plat-icon">@</span></header><p class="plat-desc"><b>Узнаваемость через короткие публикации и обсуждения.</b> Личный бренд, который растёт на мнениях и живом диалоге.</p></article></div><p class="plat-statement">Выбираем каналы на основе целей бизнеса — а не просто присутствуем везде.</p></section>
    
    <section id="case-detail" class="screen case-detail"><h2>Запуск системы привлечения,<br>квалификации и конверсии клиентов<br>для юридического центра</h2><div class="case-context">СФЕРА: <b>Банкротство физических лиц</b><br>ПЕРИОД: <b>3 месяца</b> · РЕГИОН: <b>Карелия</b> · ФОРМАТ: <b>Комплексный маркетинг</b></div><div class="case-metrics"><b>25 <small>привлечённых лидов</small></b><b>8 <small>заключённых договоров</small></b><b>1,2 млн ₽ <small>объём заключённых договоров</small></b><b>32% <small>конверсия лидов в договоры</small></b></div><div class="case-columns"><div><h3>ПРОБЛЕМА</h3><p>Юридический центр получал переходы в социальные сети, но они не превращались в обращения: около 1 000 переходов в сообщество не дали ни одной заявки.</p><p>Аудит показал: проблема не в трафике. Фактическая конверсия менеджера из первичного обращения в договор составляла около 10% при ожидаемых руководителем 80%, а обращения ждали ответа от 12 до 48 часов — часть потенциальных клиентов уходила к конкурентам.</p><p>Бизнес терял клиентов на каждом шаге — от первого перехода до заключения договора.</p><div class="case-placeholders"><img src="/main2/case-vk.webp" alt="Сообщество юридического центра ВКонтакте после перезапуска" loading="lazy"><img src="/main2/case-site.webp" alt="Сайт юридического центра после редизайна" loading="lazy"></div></div><div><h3>ЧТО СДЕЛАЛИ</h3><p><b>Аналитика и стратегия.</b> Аудит соцсетей, анализ ниши и конкурентов, сформировали УТП и проверили интерес аудитории к предложениям через контент.</p><p><b>Перезапуск сообщества.</b> Новое оформление и структура: понятный оффер, быстрое меню, кнопки обращения и закреплённый пост с акцией. Сообщество стало точкой привлечения клиентов.</p><p><b>Контент-маркетинг.</b> Около 90 публикаций за три месяца и две фотосессии: контент одновременно информировал аудиторию и тестировал предложения.</p><p><b>Автоматизация обращений.</b> Чат-бот с диагностикой ситуации собирал и квалифицировал информацию о потребности клиента; менеджер и руководитель сразу получали уведомление с параметрами обращения.</p><p><b>Сайт, реклама и новые каналы.</b> Разработали сайт юридического центра и запустили таргетированную рекламу (аудитории конкурентов собрали через TargetHunter). Создали и упаковали канал в MAX как дополнительную площадку для коммуникации с аудиторией.</p><div class="case-results"><h3>РЕЗУЛЬТАТЫ</h3><p>• <b>1 200 000 ₽</b> — заключённые договоры: 8 из 25 лидов.<br>• <b>32%</b> — конверсия лидов в договоры.<br>• Около 90 публикаций, две фотосессии и перезапущенное сообщество с удобной навигацией.<br>• Чат-бот для диагностики ситуации клиента и квалификации обращений.<br>• Новый сайт, запущенная реклама и канал в MAX.</p><h3>ГЛАВНЫЙ ВЫВОД</h3><p>Бизнес терял клиентов не только до обращения, но и после него — из-за неочевидного предложения и низкой конверсии при обработке обращений.</p><p>Перестроили путь от первого знакомства с центром до квалифицированного обращения — и продвижение начало приносить не трафик, а договоры.</p></div></div></div></section>
    
    
    <section class="screen hero"><h1>Отдел маркетинга<br>для вашего бизнеса<br>без найма в штат</h1><div class="portrait"><img src="/main2/portrait-studio.webp" alt="Артём Селифанов"></div><p class="lead">Одна площадка, реклама, посадочная или бот и аналитика каждую неделю. 125&nbsp;000 ₽ в месяц</p><div class="actions"><a class="black-btn" :href="tgSection('главный экран')">Написать в Telegram</a><a class="line-btn" :href="max">MAX</a></div></section><section class="screen proof-strip"><div class="proof-item"><b>6 лет</b><span>в системе поддержки предпринимательства</span></div><div class="proof-item"><b>55 000+</b><span>совокупной аудитории собственных площадок</span></div><div class="proof-item"><b>200+</b><span>обучений и мероприятий</span></div><div class="proof-item"><b>в 3,2 раза</b><span>рост конверсии лидов в договоры в кейсе</span></div></section><QuizDiag />
    <section id="cases" class="screen evidence"><h2>РЕЗУЛЬТАТЫ<br>ВАЖНЕЕ ОБЕЩАНИЙ.</h2><div class="evidence-grid"><div><div class="case-image"><img src="/main2/networking-group.webp" alt="Участники нетворкинг-встречи перед проектором" loading="lazy"></div><p class="caption">01. ЦИФРОВЫЕ КАНАЛЫ / МЕТРИКИ<br>• 8 социальных сетей<br>• 55 000+ подписчиков<br>• 2,5 млн+ охват VK</p></div><div class="stats"><b>6 ЛЕТ <small>Опыт в поддержке предпринимательства</small></b><b>40+ <small>Бизнес-миссий</small></b><b>200+ <small>Мероприятий и обучений</small></b><b>x 2.3 раза <small>Средний рост заявок</small></b></div></div></section>
    <SystemArchitecture />
    <section id="services" class="screen services"><h2>Инструменты для<br>развития бизнеса</h2><div class="service-grid"><a v-for="s in services" :key="s[0]" :href="s[3]" :class="['service-cell', 'cell-'+s[0], {featured:s[0]==='06'}]"><span v-if="s[0]==='06'" class="svc-badge">Рекомендуемый формат</span><span class="svc-top"><strong>{{s[1]}}</strong><span class="svc-price">{{s[2]}}</span></span><span v-if="s[0]==='06'" class="svc-list"><span>• Стратегия и ведение 1 площадки</span><span>• Настройка и ведение рекламы</span><span>• Доработка посадочной страницы или бота</span><span>• Ежемесячная ответственность</span><span>• Аудит отдела продаж</span></span><span class="svc-icons" v-html="serviceIcons[s[0]]"></span><span v-if="s[0]==='06'" class="svc-more">Подробнее о комплексной услуге →</span><span v-else class="svc-arrow">→</span></a></div><a class="svc-request" href="#calculator">Запросить индивидуальный расчёт стоимости →</a></section>
    <section id="calculator" class="screen calculator"><ServiceCalculator /></section>
    <section id="about" class="screen about"><h2>Маркетинг начинается<br>с понимания бизнеса</h2><div class="about-grid"><div class="portrait"><img src="/main2/about-portrait.webp" alt="Артём Селифанов"></div><div><p>Я не сапожник без сапог. Сам развиваю собственные проекты, веду социальные сети, работаю с сайтом, использую чат-боты и мессенджеры, тестирую разные способы привлечения аудитории. Всё, что предлагаю клиентам, проверяю на практике в собственном продвижении.</p><p>Шесть лет я руководил Центром поддержки предпринимательства Республики Карелия. За это время поработал с сотнями предпринимателей, изучил разные бизнес-модели и увидел, с какими задачами компании сталкиваются на самом деле. Проводил обучение по разработке бизнес-планов, помогал оценивать идеи и готовить проекты к запуску.</p><p>Сегодня я применяю этот опыт уже как независимый маркетолог: развиваю собственные площадки, помогаю бизнесу находить аудиторию, выстраивать продвижение и превращать цифровые инструменты в работающую систему. Не просто советую, что делать, а сам прохожу этот путь и отвечаю за практическую реализацию.</p></div></div><div class="expstats"><div class="expstats-top"><div class="expstats-big"><div class="expstats-num">55 000+</div><p>совокупная аудитория собственных страниц, сообществ и каналов в социальных сетях и мессенджерах</p></div><div class="expstats-side"><h3>МОЙ ОПЫТ<br>В ЦИФРАХ.</h3></div></div><div class="expstats-grid"><div class="stat-cell"><span class="stat-label">ВКОНТАКТЕ</span><b>11 000 подписчиков</b><small>охват 2,5 млн.</small></div><div class="stat-cell"><span class="stat-label">СЕТКА</span><b>34 000 участников</b><small>сообщество «Нескучный Нетворкинг»</small></div><div class="stat-cell"><span class="stat-label">TENCHAT</span><b>6 000 подписчиков</b></div><div class="stat-cell"><span class="stat-label">TELEGRAM</span><b>1 300 подписчиков</b><small>3 канала суммарно</small></div><div class="stat-cell stat-wide"><span class="stat-label">MAX</span><b>280 подписчиков</b><small>личная страница и 3 канала</small></div><div class="stat-cell"><span class="stat-label">ДЗЕН</span><b>572 472</b><small>охват аудитории</small></div><div class="stat-cell"><span class="stat-label">THREADS</span><b>800 подписчиков</b></div></div><p class="expstats-note">* Совокупная оценка аудитории всех площадок. Подписчики на разных платформах могут пересекаться.</p></div></section>
    <section id="process" class="screen process process-reference"><h2>От анализа<br>до реализации</h2><div class="process-axis"><article v-for="(s,i) in steps" :key="s[0]" :class="'step step-'+i"><b>{{s[0]}}</b><h3>{{s[1]}}</h3><p>{{s[2]}}</p><small><span v-for="item in s[3]" :key="item">• {{item}}</span></small></article><div class="axis-line"></div></div><div class="process-note"><b>КАЖДЫЙ ЭТАП ФИКСИРУЕТСЯ В СОГЛАШЕНИИ //</b><p>Прозрачный процесс, понятные промежуточные итоги и еженедельный контроль ключевых метрик.</p><div class="actions"><a class="black-btn" :href="tgSection('процесс')">Обсудить задачу в Telegram →</a><a class="line-btn" :href="max">Написать в MAX</a></div></div></section>
    <section id="faq" class="screen faq"><MainFaq /></section>
    <section id="contacts" class="screen contact"><h2>Давайте обсудим,<br>как привлечь больше<br>клиентов в ваш бизнес</h2><p class="lead">Расскажите о своей задаче. Разберём текущую ситуацию, определим точки роста и обсудим подходящие инструменты продвижения.</p><div class="actions"><a class="black-btn" :href="tgSection('контакты')">Обсудить задачу в Telegram →</a><a class="line-btn" :href="max">Написать в MAX →</a></div></section>
  </main>

    <!-- Нижняя навигация для мобильных -->
    <MobileBottomNav theme="light" />

    <!-- Кнопка наверх (фиксированная, видна при скролле) - только для десктопа -->
    <button
      v-show="scrolled"
      aria-label="Наверх"
      class="hidden md:flex p-3 bg-gray-900/90 hover:bg-gray-900 rounded-2xl transition-all shadow-lg backdrop-blur-sm items-center justify-center"
      :style="{ position: 'fixed', bottom: '16px', right: '16px', zIndex: '9999' }"
      @click="scrollToTop"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 384 512"
        class="w-5 h-5 text-white block"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
        />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import ScrollProgress from '~/components/layout/ScrollProgress.vue'
import Header from '~/components/layout/Header.vue'
import BaseMobileMenu from '~/components/layout/BaseMobileMenu.vue'
import Footer from '~/components/layout/Footer.vue'
import MobileBottomNav from '~/components/layout/MobileBottomNav.vue'
import ContactForm from '~/components/ui/ContactForm.vue'

import { jsonLd, siteUrl } from '~/utils/seo'

// SEO для главной страницы
useHead({ meta: [{ name: 'keywords', content: 'личный бренд, продвижение эксперта, контент-маркетинг, нетворкинг, позиционирование эксперта, Артём Селифанов, Telegram-канал, упаковка профиля, стратегия продвижения, личный бренд телеграм, продвижение в telegram, личный бренд для предпринимателя, упаковка эксперта, контент стратегия, личный маркетинг, продвижение услуг, эксперт телеграм, личный бренд с нуля, монетизация блога, личный бренд 2026, нетворкинг для бизнеса, личный бренд психолог, личный бренд юрист, личный бренд маркетолог, продвижение консультанта, личный бренд коуч, telegram продвижение, личный бренд цена, упаковка соцсетей, позиционирование бренда, личный бренд стратегия, контент план телеграм, личный бренд стоимость' }] })

useSeoMeta({
  title: 'Продвижение через блог и личный бренд в Telegram | Артём Селифанов',
  description:
    'Создам систему привлечения клиентов через личный бренд. Позиционирование, упаковка экспертности и продвижение в Telegram для экспертов и предпринимателей.',
  author: 'Артём Селифанов',
  robots: 'noindex, nofollow',
  ogTitle: 'Продвижение через блог и личный бренд в Telegram | Артём Селифанов',
  ogDescription:
    'Создам систему привлечения клиентов через личный бренд. Позиционирование, упаковка экспертности и продвижение в Telegram для экспертов и предпринимателей.',
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogUrl: 'https://artemselifanov.ru/main2/',
  ogImage: 'https://artemselifanov.ru/reference/openGraph/opengraph_index.webp',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Продвижение через блог и личный бренд в Telegram | Артём Селифанов',
  twitterDescription:
    'Создам систему привлечения клиентов через личный бренд. Позиционирование, упаковка экспертности и продвижение в Telegram для экспертов и предпринимателей.',
  twitterImage: 'https://artemselifanov.ru/reference/openGraph/opengraph_index.webp',
})

useHead({
  meta: [{ name: 'twitter:url', content: 'https://artemselifanov.ru/main2/' }],
  link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/main2/' }],
  script: [
    {
      key: 'home-webpage-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: `${siteUrl}/main2/`,
        name: 'Продвижение через блог и личный бренд в Telegram | Артём Селифанов',
        description:
          'Создам систему привлечения клиентов через личный бренд. Позиционирование, упаковка экспертности и продвижение в Telegram для экспертов и предпринимателей.',
        inLanguage: 'ru-RU',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
      }),
    },
  ],
  // Критический CSS для hero-секции - ускоряет FCP и LCP
  style: [
    {
      innerHTML: `
        .hero-critical{min-height:100vh;display:flex;align-items:center}
        @media(max-width:1024px){.lg\\:grid-cols-12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2rem}}
        @media(min-width:1024px){.lg\\:col-span-8{grid-column:span 8/span 8}}
        @media(min-width:1024px){.lg\\:col-span-4{grid-column:span 4/span 4}}
      `,
      tagPosition: 'head',
    },
  ],
})

const scrolled = ref(false)
const openFaqIndex = ref<number | null>(null)

// Функция для переключения FAQ
function toggleFaq(index: number) {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}

// FAQ данные
const faqs = ref([
  {
    question: 'Я только начал, мне рано?',
    answer: `<p>Первый вопрос — «когда начинать?». Ответ: вчера. Но это не про спешку, а про то, что лучший момент — сейчас. Чем раньше вы начнёте выстраивать систему, тем быстрее получите результат. Я помогу вам сделать это без лишних ошибок.</p>`,
  },
  {
    question: 'А что, если у меня ничего не выйдет?',
    answer: `<p>Нет гарантий, что вы станете блогером-миллионником. Но я даю гарантию: после нашей диагностики вы будете знать, что работает, а что нет. Большинство моих клиентов получают результат уже в первый месяц. Если я вижу, что не смогу помочь — я скажу это честно, и вы не потеряете ни рубля.</p>`,
  },
  {
    question: 'Сколько времени нужно уделять?',
    answer: `<p><strong>Честный ответ:</strong></p><p class="mb-3"><strong>На старте:</strong> 1–2 часа в день (упаковка, первые посты). <strong>Потом:</strong> 30 минут в день.</p><p>Я помогаю создать систему дистрибуции, где один смысл адаптируется под 5 площадок. Если вы тратите больше — значит, системы нет. А если её нет, то не будет и клиентов.</p>`,
  },
  {
    question: 'Почему я должен платить вам, а не учиться сам?',
    answer: `<p>Можете учиться сами. Вопрос в цене времени. Вы можете потратить 3 месяца на пробы и ошибки — или получить готовую систему за 2 недели и начать зарабатывать. Самообучение обходится дороже, чем кажется: потерянные заявки, упущенные клиенты, неиспользованный потенциал. Моя задача — сократить этот путь.</p>`,
  },
  {
    question: 'Чем вы отличаетесь от других наставников?',
    answer: `<p>Я не обещаю чуда. Я даю конкретную систему, которая уже доказала результат на мне и моих клиентах. Не общие советы, а пошаговый план под вашу нишу. И я не беру деньги, если не уверен, что смогу помочь. Честность — моё главное правило.</p>`,
  },
])

// Состояние мобильного меню
const isMobileMenuOpen = ref(false)
const selectedService = ref('')
const problemText = ref('')

// Ссылка на Telegram с подставленным текстом
const telegramLink = computed(() => {
  const baseLink = 'https://t.me/artemselifanov'
  if (problemText.value.trim()) {
    const message = `Артем. Помогите с: ${problemText.value.trim()}`
    return `${baseLink}?text=${encodeURIComponent(message)}`
  }
  return baseLink
})

// Функция копирования текста для Max
const copyToClipboard = () => {
  if (problemText.value.trim()) {
    const message = `Артем. Помогите с: ${problemText.value.trim()}`
    navigator.clipboard.writeText(message).then(() => {
      alert('Текст скопирован! Теперь вставьте его в чат Max.')
    }).catch(() => {
      alert('Не удалось скопировать текст. Пожалуйста, напишите "Артем. Помогите с: [ваш текст]" вручную.')
    })
  }
}

// Меню для хедера (без пункта "Создать свой блог")
const headerMenuItems = [
  { href: '/networking/', label: 'Нескучный Нетворкинг' },
  { href: '/business/', label: 'Бизнес Сетка' },
  { href: '/yappie/', label: 'Веб-разработка' },
  { href: '/blog/', label: 'Блог' },
  { href: '/study/', label: 'Создать свой блог' },
]

// Меню для мобильного меню (якорные ссылки на разделы страницы)
const mobileMenuItems = [
  { href: '#about', label: 'Обо мне' },
  { href: '#approach', label: 'Система' },
  { href: '#services', label: 'Услуги' },
  { href: '#ecosystem', label: 'Экосистема' },
  { href: '#cases', label: 'Кейсы' },
  { href: '#testimonials', label: 'Отзывы' },
  { href: '#faq', label: 'FAQ' },
]

const socialNetworks = [
  { name: 'Telegram', icon: 'telegram', link: 'https://t.me/artemselifanov' },
  { name: 'YouTube', icon: 'youtube', link: 'https://www.youtube.com/@artemselifanov' },
  { name: 'ВК', icon: 'vk', link: 'https://vk.ru/artselifanov' },
  { name: 'Instagram', icon: 'instagram', link: 'https://www.instagram.com/artselifanov/' },
  { name: 'TenChat', icon: 'linkedin', link: 'https://tenchat.ru/artselifanov' },
  { name: 'Сетка', link: 'https://set.ki/ecaPSPa' },
  {
    name: 'Max',
    link: 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk',
  },
]


// Main2 page variables
const tg = 'https://t.me/artemselifanov'
const tgSection = (section: string) => `${tg}?text=${encodeURIComponent(`Привет Артем, я с сайта (${section}), хочу обсудить свой проект.`)}`
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'

const nav = [['01','Главная','#top'],['02','Система маркетинга','#system'],['03','Кейсы и результаты','#case-detail'],['04','Обо мне','#about'],['05','Комплексный маркетинг','#services'],['06','Процесс','#process'],['07','Контакты','#contacts']]

const problems = ['Сайт не приводит заявки','Соцсети не продают','Реклама расходует бюджет','Инструменты работают разрозненно']

const services: Array<[keyof typeof serviceIcons, string, string, string]> = [['01','Контент-маркетинг и соцсети','от 60 000 ₽ за одну соцсеть, кроме YouTube и Instagram','/services/kontent-marketing-i-socseti'],['02','Разработка сайтов','от 50 000 ₽','/services/sozdanie-sajtov'],['03','SEO-продвижение','от 50 000 ₽','/services/seo-prodvizhenie'],['04','Интернет-реклама','от 40 000 ₽ в месяц','/services/internet-reklama'],['05','Автоматизация и чат-боты','от 50 000 ₽','/services/avtomatizaciya-i-chat-boty'],['06','Комплексный маркетинг','125 000 ₽ в месяц','/services/kompleksnyj-marketing']]

// Intersection Observer для анимаций
const animatedElements = ref<Element[]>([])

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }
  )

  // Находим все элементы с классами анимации
  const elements = document.querySelectorAll('.animate-on-scroll, .card-animate, .image-animate')
  elements.forEach((el) => {
    observer.observe(el)
    animatedElements.value.push(el)
  })
}

const trafficSources = [
  { name: 'ТенЧат' },
  { name: 'Дзен' },
  { name: 'Сетка' },
  { name: 'Тредс' },
  { name: 'ВК' },
]

const service1Features = [
  'За 30 минут поймёте, что конкретно тормозит ваш блог',
  'Узнаете, какой элемент профиля отталкивает подписчиков',
  'Получите 2–3 конкретных шага, которые можно сделать завтра',
  'Перестанете гадать, «это работает или нет»',
]

const service2Features = [
  'Определите свою фишку — то, что отличает вас от конкурентов',
  'Поймёте, кому именно вы помогаете и почему',
  'Получите готовый план на 2 недели с темами постов',
  'Увидите ошибки в профиле, которые отпугивают клиентов',
  'Уйдёте с уверенностью: «Я знаю, как это работает»',
]

const service3Features = [
  'К концу месяца опубликуете 12–15 сильных постов',
  'Получите первых платных клиентов из органики',
  'Выстроите воронку: подписка → чтение → заявка → оплата',
  'Будете уверены в каждом посте благодаря обратной связи',
  'Поднимете чек за счёт сильного позиционирования',
  'Сэкономите сотни часов на поиске решений',
]

const aboutStats = [
  { value: '7+', label: 'Лет в бизнес-консалтинге' },
  { value: '5+', label: 'Лет в маркетинге' },
  { value: '45K', label: 'Подписчиков', sublabel: 'за год', growth: '+2K в мес' },
]

const targetAudience = [
  {
    title: 'Вы только думаете о блоге',
    description:
      '<p>Идея есть, но вы откладываете. Боитесь писать неправильно, не знаете, с чего начать.</p><p><strong>Что получите:</strong></p><ul><li>Честный ответ: стоит ли вкладываться прямо сейчас</li><li>Готовый план на 2 недели</li><li>Понимание: это сработает именно в вашей нише</li></ul>',
  },
  {
    title: 'Ведёте блог 2–3 месяца без заявок',
    description:
      '<p>Пишете посты, аудитория растёт — а клиентов нет. Или рост слишком медленный. Уже пробовали курсы и SMM — не помогло.</p><p><strong>Что получите:</strong></p><ul><li>Разбор того, что ломает конверсию</li><li>План на месяц: знаете, что писать каждый день</li><li>Уверенность: вы знаете, что делаете</li></ul>',
  },
  {
    title: 'Хотите не советов, а готовую систему',
    description:
      '<p>Экспертиза есть, опыт есть, но вы устали искать ответы в одиночку. Нужен человек, который будет направлять вас еженедельно.</p><p><strong>Что получите:</strong></p><ul><li>Еженедельные встречи + ежедневная поддержка</li><li>Первых платных клиентов через месяц</li><li>Систему, которая будет работать без вас</li></ul>',
  },
]

const workResults = [
  'Система работает → блог приносит клиентов каждый день',
  'Вы перестаёте зависеть от одного канала продаж',
  'Ваш личный бренд становится активом — даже когда вы отдыхаете',
]

/* eslint-disable unused-imports/no-unused-vars, @typescript-eslint/no-unused-vars */
const ecosystemItems = [
  {
    to: '/networking/',
    icon: 'users',
    title: 'Нескучный Нетворкинг',
    description: 'Полезные связи и окружение для роста',
    cta: 'Узнать подробнее',
  },
  {
    to: '/networking/',
    icon: 'briefcase',
    title: 'Бизнес Сетка',
    description: 'Закрытый клуб предпринимателей для обмена опытом',
    cta: 'Узнать подробнее',
  },
  {
    to: '/yappie/',
    icon: 'code',
    title: 'Веб-разработка',
    description: 'Сайты, которые продают, а не просто висят',
    cta: 'Посмотреть услуги',
  },
  {
    to: '/study/',
    icon: 'bolt',
    title: 'Автоматизация',
    description: 'Внедрение CRM и скриптов для лидов',
    cta: 'Узнать как внедрить',
  },
]

const cases = [
  {
    title: '«Нескучный Нетворкинг»: от неопределённости к системе',
    job: 'Мне нужно собрать ядро авторов, которые будут делиться контентом. Но я не знаю как начать и боюсь, что это не сработает',
    plan: [
      'Определили нишу и целевую аудиторию (авторы, эксперты, предприниматели)',
      'Написали контент, который решает их проблемы напрямую',
      'Использовали органические методы (Сетка, TenChat) вместо рекламы',
    ],
    results: [
      '500+ подписчиков за 3 месяца без рекламного бюджета',
      '55 активных участников в комьюнити (а не просто подписчики)',
      'Конверсия из просмотра в подписку: 50% (на тестовых постах)',
    ],
    mainInsight: 'Теперь канал работает как магнит для нужной аудитории. Не нужно ловить случайных зрителей — они приходят сами',
  },
  {
    title: '«Диагностики вместо консультаций»: от раздачи советов к продажам',
    job: 'Я провожу бесплатные консультации, но половина людей просто "сливает" мне советы и уходит. Нужно быть избирательнее и больше продавать',
    plan: [
      'Переименовали формат: "консультация" → "диагностика"',
      'Создали скрипт: выявление боли → демонстрация решения → оффер',
      'Начали фильтровать людей через анкету до звонка',
    ],
    results: [
      'Конверсия в покупку с холодного трафика: 20-25%',
      'Конверсия из теплой базы (подписчики): 60-80%',
      'Каждый 4-5-й звонок = оплаченный клиент',
    ],
    mainInsight: 'Теперь я не раздаю советы, я диагностирую проблему и предлагаю решение. Это работает в 3 раза лучше',
  },
  {
    title: 'Мультиплатформенная стратегия продвижения: от хаоса к системе',
    job: 'Контент разрознен, сложно удерживать темп, разные алгоритмы площадок. Нужно обеспечить стабильный трафик и узнаваемость',
    plan: [
      'Внедрена система «30 минут в день» на создание и дистрибуцию контента',
      'Адаптация одного смысла под форматы: Сетка, Дзен, ВК, Телеграм',
    ],
    results: [
      '30 000+ общая аудитория на всех платформах',
      '+5 000 новых подписчиков органически за 3 месяца',
      'Охваты постов: 80 000+ просмотров (на примере канала в Сетке)',
    ],
    mainInsight: 'Теперь контент работает как единая система, приводя трафик туда, где он конвертируется',
  },
]

const testimonials = [
  {
    name: 'Милена',
    role: 'HR',
    initial: 'М',
    text: 'Внедрила рекомендации: разделила контент для Сетки и Telegram, вышла на регулярность и добавила больше продаж. С того момента запустила несколько крупных проектов по сопровождению. Спасибо за экспертизу и опыт.',
  },
  {
    name: 'Наталья',
    role: 'Финансовый менеджер',
    initial: 'Н',
    text: 'Создала канал в Сетке, запустила Telegram. Уже вижу живой интерес — люди подписываются, просматривают страницу. Это приятно и подстёгивает продолжать. Всё начиналось с нуля, а сейчас есть реальная аудитория и momentum.',
  },
  {
    name: 'Лина',
    role: 'Бизнес-аналитик',
    initial: 'Л',
    text: 'Иногда приходишь с одним запросом, а уходишь с совершенно противоположным — и именно это становится главным результатом. Я точно поняла, чего не хочу: воздушного контента без почвы. Хочу показывать реальные дела и опираться на свой опыт в бизнес-анализе. Для этого и нужны консультации.',
  },
  {
    name: 'Александр',
    role: 'Дизайнер',
    initial: 'А',
    text: 'Работа помогла выстроить контент, который реально продаёт. Методология адаптируется под конкретного человека и его аудиторию — неважно, запускаетесь ли вы с нуля, проходите ребрендинг или хотите усилить позиции.',
  },
]

const workSteps = [
  {
    title: 'Аудит и Стратегия',
    description: 'Погружение в бизнес, анализ конкурентов, определение ЦА',
  },
  { title: 'Упаковка', description: 'Оформление профилей, создание визуального стиля, гайдлайны' },
  { title: 'Контент-производство', description: 'Написание постов и корректировка смыслов' },
  { title: 'Дистрибуция', description: 'Публикации в 5 сетях, посевы, нетворкинг, коллаборации' },
  {
    title: 'Аналитика и допродажи',
    description: 'Подключение веб-инструментов, CRM, автоматизация',
  },
]

function handleScroll() {
  scrolled.value = window.scrollY > 20
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  initScrollAnimations()

  // Обработка hash URL для прокрутки к секции контактов
  if (typeof window !== 'undefined' && window.location.hash) {
    const hashPath = window.location.hash.split('?')[0]
    // Игнорируем параметры Telegram Web App (содержат =)
    if (hashPath && !hashPath.includes('=') && hashPath.startsWith('#')) {
      try {
        const element = document.querySelector(hashPath)
        if (element) {
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }, 100)
        }
      } catch {
        // Игнорируем ошибки при невалидных селекторах
        console.warn('[Hash navigation] Invalid selector:', hashPath)
      }
    }
  }

  // Добавляем обработчик клика на все ссылки с #contact
  document.querySelectorAll('a[href^="#contact"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault()
      const href = anchor.getAttribute('href')
      if (!href) return

      // Извлекаем услугу из query параметра
      const urlParams = new URLSearchParams(href.split('?')[1] || '')
      const service = urlParams.get('service')

      if (service) {
        selectedService.value = service
      }

      // Прокрутка к секции
      const hashPath = href.split('?')[0]
      const element = hashPath ? document.querySelector(hashPath) : null
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})


const serviceIcons = {
'01': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="17" cy="19" r="2.5"/><path d="M8.2 10.8 14.8 6.2M8.2 13.2l6.6 4.6"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12h7M7 15h4"/></svg>`,
'02': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/><path d="M9.5 11l-2 2.5 2 2.5M14.5 11l2 2.5-2 2.5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14"/><circle cx="18.5" cy="17" r="2.6"/><path d="M18.5 12.8v1.6M18.5 19.6v1.6M14.3 17h1.6M21.1 17h1.6M15.5 14l1.1 1.1M20.4 18.9l1.1 1.1M21.5 14l-1.1 1.1M16.6 18.9l-1.1 1.1"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/><path d="M10 8l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>`,
'03': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M7.5 12.5l2-2 1.8 1.8 2.7-3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20V10M9.5 20v-7M15 20v-9M20 20V6"/><path d="M3 8l6-3 4 2 6-4"/><path d="M15.5 3H20v4.5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/><circle cx="10" cy="13.5" r="3"/><path d="M12.2 15.7 15 18.5"/></svg>`,
'04': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="13" r="7"/><circle cx="11" cy="13" r="3.5"/><path d="M11 13l6-6"/><path d="M14 4h4v4"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M6.5 9.5h.01M9.8 9.5h.01M13.1 9.5h.01" stroke-linecap="round" stroke-width="2.2"/><path d="M17 12l4 1.5-2.3.7L20 17l-1.7.8-1.2-2.6L15 17z" fill="currentColor" stroke="none"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 10v4l4 .5V9.5z"/><path d="M7 9.5 19 5v13l-12-3.5"/><path d="M19 9c1.2.8 1.2 5.2 0 6M21 7c2 1.6 2 8.4 0 10"/></svg>`,
'05': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="9" width="16" height="11" rx="3"/><path d="M12 9V5M12 5h4"/><circle cx="12" cy="4" r="1.4"/><circle cx="9" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1" fill="currentColor" stroke="none"/><path d="M9.5 17.5h5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 5h13v9H9l-4 3v-3H4z"/><path d="M8 9h5M8 12h3"/></svg>`,
'06': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3.2"/><path d="M12 5V3M12 21v-2M5 12H3M21 12h-2M7 7 5.6 5.6M18.4 18.4 17 17M17 7l1.4-1.4M5.6 18.4 7 17"/><path d="M5.5 12a6.5 6.5 0 0 1 11-4.6M18.5 12a6.5 6.5 0 0 1-11 4.6"/><path d="M16.8 4.6v3h-3M7.2 19.4v-3h3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><circle cx="12" cy="13" r="2"/><path d="M12 7v4M10.5 14.5 6.5 17.5M13.5 14.5l4 3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/></svg>`}

const steps: Array<[string, string, string, string[]]> = [['01','ЗНАКОМСТВО','Обсуждаем бизнес, задачи и цели.',['Первая встреча на созвоне','Разбор текущего состояния и амбиций','Фиксация ожиданий и KPI']],['02','АНАЛИЗ','Изучаем текущий маркетинг и точки роста.',['Аудит существующих каналов','Исследование конкурентной среды','Поиск скрытого потенциала продаж']],['03','СТРАТЕГИЯ','Определяем приоритеты и инструменты.',['Выбор оптимальной связки','План работ, этапы и ресурсы','Прогноз стоимости привлечения']],['04','РЕАЛИЗАЦИЯ','Запускаем работу и оцениваем результаты.',['Запуск, оптимизация, масштабирование','Еженедельная аналитика лидов','Прозрачные регулярные отчёты']]]
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}

/* Анимация для точек трафика - движение по линиям */
@keyframes trafficFlow1 {
  0% {
    offset-distance: 0%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

@keyframes trafficFlow2 {
  0% {
    offset-distance: 0%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

@keyframes trafficFlow3 {
  0% {
    offset-distance: 0%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

@keyframes trafficFlow4 {
  0% {
    offset-distance: 0%;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

.traffic-dot {
  offset-path: path('M 50 0 C 50 80 150 120 250 200');
  animation: trafficFlow1 3s linear infinite;
}

.traffic-dot-2 {
  offset-path: path('M 150 0 C 150 80 200 120 250 200');
  animation: trafficFlow1 3s linear infinite;
  animation-delay: 0.6s;
}

.traffic-dot-3 {
  offset-path: path('M 250 0 C 250 80 250 120 250 200');
  animation: trafficFlow1 3s linear infinite;
  animation-delay: 1.2s;
}

.traffic-dot-4 {
  offset-path: path('M 350 0 C 350 80 300 120 250 200');
  animation: trafficFlow1 3s linear infinite;
  animation-delay: 1.8s;
}

.traffic-dot-5 {
  offset-path: path('M 450 0 C 450 80 350 120 250 200');
  animation: trafficFlow1 3s linear infinite;
  animation-delay: 2.4s;
}

/* Анимация для кнопки Буст - лёгкое подпрыгивание */
@keyframes bounce-subtle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-3px);
  }
}

.animate-bounce-subtle {
  animation: bounce-subtle 2s ease-in-out infinite;
}

/* Анимация для кнопки Буст - пульсация */
@keyframes pulse-slow {
  0%,
  100% {
    opacity: 1;
    box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.3);
  }
  50% {
    opacity: 0.9;
    box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.2);
  }
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}

* {
  scrollbar-width: thin;
  scrollbar-color: #e5e7eb #f9fafb;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f9fafb;
}

::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #d1d5db;
}

/* Анимации появления при скролле */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(40px);
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}

/* Задержки для дочерних элементов */
.animate-on-scroll.delay-100 {
  transition-delay: 0.1s;
}
.animate-on-scroll.delay-200 {
  transition-delay: 0.2s;
}
.animate-on-scroll.delay-300 {
  transition-delay: 0.3s;
}
.animate-on-scroll.delay-400 {
  transition-delay: 0.4s;
}
.animate-on-scroll.delay-500 {
  transition-delay: 0.5s;
}

/* Анимация для карточек */
.card-animate {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
  transition:
    opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-animate.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Анимация для изображений */
.image-animate {
  opacity: 0;
  transform: scale(0.9);
  transition:
    opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.image-animate.visible {
  opacity: 1;
  transform: scale(1);
}

/* Анимация появления телефонов из одной точки */
.phone-animate {
  opacity: 0;
  transform-origin: center bottom;
  animation: phoneExpand 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Центр - без смещения */
.phone-animate[data-position='center'] {
  animation-name: phoneExpandCenter;
  animation-delay: 0.3s;
}

/* Левые - смещение влево и вверх */
.phone-animate[data-position='left-1'] {
  animation-name: phoneExpandLeft1;
  animation-delay: 0.2s;
}

.phone-animate[data-position='left-2'] {
  animation-name: phoneExpandLeft2;
  animation-delay: 0.1s;
}

/* Правые - смещение вправо и вверх */
.phone-animate[data-position='right-1'] {
  animation-name: phoneExpandRight1;
  animation-delay: 0.4s;
}

.phone-animate[data-position='right-2'] {
  animation-name: phoneExpandRight2;
  animation-delay: 0.5s;
}

@keyframes phoneExpandCenter {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes phoneExpandLeft1 {
  0% {
    opacity: 0;
    transform: translateX(3.5px) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(-12px) scale(1);
  }
}

@keyframes phoneExpandLeft2 {
  0% {
    opacity: 0;
    transform: translateX(6.5px) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(-24px) scale(1);
  }
}

@keyframes phoneExpandRight1 {
  0% {
    opacity: 0;
    transform: translateX(-3.5px) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(-12px) scale(1);
  }
}

@keyframes phoneExpandRight2 {
  0% {
    opacity: 0;
    transform: translateX(-6.5px) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(-24px) scale(1);
  }
}
</style>
