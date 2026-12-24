<script setup>
import { jsonLd, siteUrl } from '~/utils/seo'
import SystemArchitecture from '~/components/SystemArchitecture.vue'
import MainFaq from '~/components/MainFaq.vue'
import ServiceCalculator from '~/components/ServiceCalculator.vue'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
const tg = 'https://t.me/artemselifanov'
const tgSection = (section) => `${tg}?text=${encodeURIComponent(`Привет Артем, я с сайта (${section}), хочу обсудить свой проект.`)}`
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const problems = ['Сайт не приводит заявки','Соцсети не продают','Реклама расходует бюджет','Инструменты работают разрозненно']
const services = [['01','Контент-маркетинг и соцсети','от 60 000 ₽ за одну соцсеть, кроме YouTube и Instagram','/services/kontent-marketing-i-socseti/'],['02','Создание сайтов','от 50 000 ₽','/services/sozdanie-sajtov/'],['03','SEO-продвижение','от 50 000 ₽','/services/seo-prodvizhenie/'],['04','Интернет-реклама','от 40 000 ₽','/services/internet-reklama/'],['05','Автоматизация и чат-боты','Интеграции CRM','/services/avtomatizaciya-i-chat-boty/'],['06','Комплексный маркетинг','125 000 ₽ / месяц','/services/kompleksnyj-marketing/']]
const serviceIcons = {
'01': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="17" cy="19" r="2.5"/><path d="M8.2 10.8 14.8 6.2M8.2 13.2l6.6 4.6"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor" stroke="none"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 12h7M7 15h4"/></svg>`,
'02': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/><path d="M9.5 11l-2 2.5 2 2.5M14.5 11l2 2.5-2 2.5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14"/><circle cx="18.5" cy="17" r="2.6"/><path d="M18.5 12.8v1.6M18.5 19.6v1.6M14.3 17h1.6M21.1 17h1.6M15.5 14l1.1 1.1M20.4 18.9l1.1 1.1M21.5 14l-1.1 1.1M16.6 18.9l-1.1 1.1"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/><path d="M10 8l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>`,
'03': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/><path d="M7.5 12.5l2-2 1.8 1.8 2.7-3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20V10M9.5 20v-7M15 20v-9M20 20V6"/><path d="M3 8l6-3 4 2 6-4"/><path d="M15.5 3H20v4.5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/><circle cx="10" cy="13.5" r="3"/><path d="M12.2 15.7 15 18.5"/></svg>`,
'04': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="13" r="7"/><circle cx="11" cy="13" r="3.5"/><path d="M11 13l6-6"/><path d="M14 4h4v4"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M6.5 9.5h.01M9.8 9.5h.01M13.1 9.5h.01" stroke-linecap="round" stroke-width="2.2"/><path d="M17 12l4 1.5-2.3.7L20 17l-1.7.8-1.2-2.6L15 17z" fill="currentColor" stroke="none"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 10v4l4 .5V9.5z"/><path d="M7 9.5 19 5v13l-12-3.5"/><path d="M19 9c1.2.8 1.2 5.2 0 6M21 7c2 1.6 2 8.4 0 10"/></svg>`,
'05': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="9" width="16" height="11" rx="3"/><path d="M12 9V5M12 5h4"/><circle cx="12" cy="4" r="1.4"/><circle cx="9" cy="14" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="14" r="1" fill="currentColor" stroke="none"/><path d="M9.5 17.5h5"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 5h13v9H9l-4 3v-3H4z"/><path d="M8 9h5M8 12h3"/></svg>`,
'06': `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="3.2"/><path d="M12 5V3M12 21v-2M5 12H3M21 12h-2M7 7 5.6 5.6M18.4 18.4 17 17M17 7l1.4-1.4M5.6 18.4 7 17"/><path d="M5.5 12a6.5 6.5 0 0 1 11-4.6M18.5 12a6.5 6.5 0 0 1-11 4.6"/><path d="M16.8 4.6v3h-3M7.2 19.4v-3h3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><circle cx="12" cy="13" r="2"/><path d="M12 7v4M10.5 14.5 6.5 17.5M13.5 14.5l4 3"/></svg><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/></svg>`}
const steps = [['01','ЗНАКОМСТВО','Обсуждаем бизнес, задачи и цели.',['Первая встреча на созвоне','Разбор текущего состояния и амбиций','Фиксация ожиданий и KPI']],['02','АНАЛИЗ','Изучаем текущий маркетинг и точки роста.',['Аудит существующих каналов','Исследование конкурентной среды','Поиск скрытого потенциала продаж']],['03','СТРАТЕГИЯ','Определяем приоритеты и инструменты.',['Выбор оптимальной связки','План работ, этапы и ресурсы','Прогноз стоимости привлечения']],['04','РЕАЛИЗАЦИЯ','Запускаем работу и оцениваем результаты.',['Запуск, оптимизация, масштабирование','Еженедельная аналитика лидов','Прозрачные регулярные отчёты']]]
useSeoMeta({
  title: 'Внешний отдел маркетинга для бизнеса | Артём Селифанов',
  description:
    'Комплексный маркетинг для бизнеса: стратегия, сайт, SEO, реклама, контент и аналитика. Артём Селифанов выстраивает систему привлечения клиентов от 125 000 ₽ в месяц.',
  keywords:
    'внешний отдел маркетинга, комплексный маркетинг для бизнеса, маркетинг под ключ, стратегия маркетинга, SEO продвижение, создание сайтов, интернет-реклама, контент-маркетинг, аналитика маркетинга, Артём Селифанов',
  author: 'Артём Селифанов',
  robots: 'index, follow',
  ogTitle: 'Внешний отдел маркетинга для бизнеса | Артём Селифанов',
  ogDescription:
    'Комплексный маркетинг для бизнеса: стратегия, сайт, SEO, реклама, контент и аналитика. Артём Селифанов выстраивает систему привлечения клиентов от 125 000 ₽ в месяц.',
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogUrl: 'https://artemselifanov.ru/',
  ogImage: 'https://artemselifanov.ru/reference/openGraph/opengraph_index.webp',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Внешний отдел маркетинга для бизнеса | Артём Селифанов',
  twitterDescription:
    'Комплексный маркетинг для бизнеса: стратегия, сайт, SEO, реклама, контент и аналитика. Артём Селифанов выстраивает систему привлечения клиентов от 125 000 ₽ в месяц.',
  twitterUrl: 'https://artemselifanov.ru/',
  twitterImage: 'https://artemselifanov.ru/reference/openGraph/opengraph_index.webp',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://artemselifanov.ru/' },
    {
      rel: 'preload',
      as: 'image',
      href: '/main2/portrait-studio.webp',
      imagesrcset: '/main2/portrait-studio-432.webp 432w, /main2/portrait-studio-640.webp 640w, /main2/portrait-studio.webp 864w',
      imagesizes: '(max-width: 480px) 80vw, (max-width: 800px) 65vw, 360px',
      fetchpriority: 'high',
    },
  ],
  script: [
    {
      key: 'home-webpage-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: 'Внешний отдел маркетинга для бизнеса | Артём Селифанов',
        description:
          'Комплексный маркетинг для бизнеса: стратегия, сайт, SEO, реклама, контент и аналитика. Артём Селифанов выстраивает систему привлечения клиентов от 125 000 ₽ в месяц.',
        inLanguage: 'ru-RU',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
      }),
    },
  ],
})
</script>
<template><div id="top" class="editorial">
  <SiteHeader home />
  <main>
    <section class="screen hero"><h1>Внешний отдел маркетинга<br>для вашего бизнеса<br>без найма в штат</h1><div class="portrait"><img src="/main2/portrait-studio.webp" srcset="/main2/portrait-studio-432.webp 432w, /main2/portrait-studio-640.webp 640w, /main2/portrait-studio.webp 864w" sizes="(max-width: 480px) 80vw, (max-width: 800px) 65vw, 360px" width="864" height="1152" fetchpriority="high" decoding="async" alt="Артём Селифанов"></div><p class="lead">Одна площадка, реклама, посадочная или бот и аналитика каждую неделю. 125&nbsp;000 ₽ в месяц</p><div class="actions"><a class="black-btn" :href="tgSection('главный экран')">Написать в Telegram</a><a class="line-btn" :href="max">MAX</a></div></section><section class="screen proof-strip"><div class="proof-item"><b>6 лет</b><span>в системе поддержки предпринимательства</span></div><div class="proof-item"><b>55 000+</b><span>совокупной аудитории собственных площадок</span></div><div class="proof-item"><b>200+</b><span>обучений и мероприятий</span></div><div class="proof-item"><b>в 3,2 раза</b><span>рост конверсии лидов в договоры в кейсе</span></div></section><QuizDiag />
    <section class="screen social-platforms platforms-ref"><h2>Площадки, на которых<br>есть ваша аудитория</h2><p class="lead">Каждая площадка решает свою задачу: реклама приводит холодный трафик, контент греет и прогревает, мессенджеры доводят до заявки. Выбираем связку под вашу нишу и бюджет.</p><div class="plat-subhead"><span>СОЦИАЛЬНЫЕ СЕТИ</span><span class="plat-line"></span></div><div class="plat-grid plat-grid-socials"><article class="plat-card"><header><h3>ВКонтакте</h3><span class="plat-icon platform-vk" aria-hidden="true">VK</span></header><p class="plat-desc"><b>Быстрый запуск рекламы и локальный спрос.</b> Таргет по гео и интересам, сообщества и товары приводят заявки уже в первые недели.</p></article><article class="plat-card"><header><h3>Telegram</h3><span class="plat-icon platform-telegram" aria-hidden="true"><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M2 21l21-9L2 3v7l15 2-15 2z" fill="currentColor"/></svg></span></header><p class="plat-desc"><b>Прогрев тёплой аудитории и продажи через экспертный контент.</b> Посты и воронки с ботом собирают заявки без рекламного бюджета.</p></article><article class="plat-card"><header><h3>Дзен</h3><span class="plat-icon platform-dzen" aria-hidden="true">✦</span></header><p class="plat-desc"><b>Органический охват без прямого бюджета.</b> Статьи и обзоры приводят читателей, которые уже ищут решение своей задачи.</p></article><article class="plat-card"><header><h3>TenChat</h3><span class="plat-icon platform-tenchat" aria-hidden="true">T</span></header><p class="plat-desc"><b>B2B-связи и деловая репутация.</b> Партнёры, заказчики и рекомендации внутри профессионального сообщества.</p></article><article class="plat-card"><header><h3>Сетка</h3><span class="plat-icon platform-setka" aria-hidden="true">С</span></header><p class="plat-desc"><b>Экспертность и личный бренд.</b> Полезные связи со специалистами и предпринимателями без рекламных затрат.</p></article></div><div class="plat-subhead"><span>МЕССЕНДЖЕРЫ И КАНАЛЫ</span><span class="plat-line"></span></div><div class="plat-grid plat-grid-msg"><article class="plat-card"><header><h3>MAX</h3><span class="plat-icon platform-max" aria-hidden="true">◯</span></header><p class="plat-desc"><b>Дополнительный канал в российской цифровой среде.</b> Подписчики мессенджера и прямое взаимодействие с аудиторией.</p></article><article class="plat-card"><header><h3>Threads</h3><span class="plat-icon platform-threads" aria-hidden="true">@</span></header><p class="plat-desc"><b>Узнаваемость через короткие публикации и обсуждения.</b> Личный бренд, который растёт на мнениях и живом диалоге.</p></article></div><p class="plat-statement">Выбираем каналы на основе целей бизнеса — а не просто присутствуем везде.</p></section>

    <section id="case-detail" class="screen case-detail">
      <h2>Запуск системы привлечения, квалификации и конверсии клиентов для юридического центра</h2>
      <div class="case-context">
        <span>Сфера: <b>Банкротство физических лиц</b></span>
        <span>Период: <b>3 месяца</b></span>
        <span>Регион: <b>Карелия</b></span>
        <span>Формат: <b>Комплексный маркетинг</b></span>
      </div>
      <div class="case-metrics">
        <b>25 <small>привлечённых лидов</small></b>
        <b>8 <small>заключённых договоров</small></b>
        <b>1,2 млн ₽ <small>объём заключённых договоров</small></b>
        <b>32% <small>конверсия лидов в договоры</small></b>
      </div>
      <div class="case-columns">
        <div class="case-problem">
          <h3>Проблема</h3>
          <p>Юридический центр получал переходы в социальные сети, но они не превращались в обращения: около 1 000 переходов в сообщество не дали ни одной заявки.</p>
          <p>Аудит показал: проблема не в трафике. Фактическая конверсия менеджера из первичного обращения в договор составляла около 10% при ожидаемых руководителем 80%, а обращения ждали ответа от 12 до 48 часов — часть потенциальных клиентов уходила к конкурентам.</p>
          <p>Бизнес терял клиентов на каждом шаге — от первого перехода до заключения договора.</p>
          <div class="case-placeholders">
            <figure>
              <a href="/main2/case-vk.webp" target="_blank" rel="noopener">
                <img src="/main2/case-vk.webp" width="1200" height="894" decoding="async" alt="Сообщество юридического центра ВКонтакте после перезапуска" loading="lazy">
              </a>
              <figcaption>Сообщество ВКонтакте после перезапуска</figcaption>
            </figure>
            <figure>
              <a href="/main2/case-site.webp" target="_blank" rel="noopener">
                <img src="/main2/case-site.webp" width="1200" height="590" decoding="async" alt="Сайт юридического центра после редизайна" loading="lazy">
              </a>
              <figcaption>Сайт юридического центра после редизайна</figcaption>
            </figure>
          </div>
        </div>
        <div class="case-actions">
          <h3>Что сделали</h3>
          <div>
            <h4>Аналитика и стратегия</h4>
            <p>Аудит соцсетей, анализ ниши и конкурентов, сформировали УТП и проверили интерес аудитории к предложениям через контент.</p>
          </div>
          <div>
            <h4>Перезапуск сообщества</h4>
            <p>Новое оформление и структура: понятный оффер, быстрое меню, кнопки обращения и закреплённый пост с акцией. Сообщество стало точкой привлечения клиентов.</p>
          </div>
          <div>
            <h4>Контент-маркетинг</h4>
            <p>Около 90 публикаций за три месяца и две фотосессии: контент одновременно информировал аудиторию и тестировал предложения.</p>
          </div>
          <div>
            <h4>Автоматизация обращений</h4>
            <p>Чат-бот с диагностикой ситуации собирал и квалифицировал информацию о потребности клиента. Менеджер и руководитель сразу получали уведомление с параметрами обращения.</p>
          </div>
          <div>
            <h4>Сайт, реклама и новые каналы</h4>
            <p>Разработали сайт юридического центра и запустили таргетированную рекламу (аудитории конкурентов собрали через TargetHunter). Создали и упаковали канал в MAX как дополнительную площадку для коммуникации с аудиторией.</p>
          </div>
        </div>
      </div>
      <div class="case-results">
        <h3>Результаты</h3>
        <ul>
          <li><b>1 200 000 ₽</b> — заключённые договоры: 8 из 25 лидов.</li>
          <li><b>32%</b> — конверсия лидов в договоры.</li>
          <li>Около 90 публикаций, две фотосессии и перезапущенное сообщество с удобной навигацией.</li>
          <li>Чат-бот для диагностики ситуации клиента и квалификации обращений.</li>
          <li>Новый сайт, запущенная реклама и канал в MAX.</li>
        </ul>
      </div>
      <div class="case-conclusion">
        <h3>Главный вывод</h3>
        <p>Бизнес терял клиентов не только до обращения, но и после него — из-за неочевидного предложения и низкой конверсии при обработке обращений.</p>
        <p>Перестроили путь от первого знакомства с центром до квалифицированного обращения — и продвижение начало приносить не трафик, а договоры.</p>
      </div>
    </section>


    <section id="cases" class="screen evidence"><h2>РЕЗУЛЬТАТЫ<br>ВАЖНЕЕ ОБЕЩАНИЙ.</h2><div class="evidence-grid"><div><div class="case-image"><img src="/main2/networking-group-960.webp" width="960" height="720" decoding="async" alt="Участники нетворкинг-встречи перед проектором" loading="lazy"></div><p class="caption">01. ЦИФРОВЫЕ КАНАЛЫ / МЕТРИКИ<br>• 8 социальных сетей<br>• 55 000+ подписчиков<br>• 2,5 млн+ охват VK</p></div><div class="stats"><b>6 ЛЕТ <small>Опыт в поддержке предпринимательства</small></b><b>40+ <small>Бизнес-миссий</small></b><b>200+ <small>Мероприятий и обучений</small></b><b>x 2.3 раза <small>Средний рост заявок</small></b></div></div></section>
    <SystemArchitecture />
    <section id="services" class="screen services"><h2>Инструменты для<br>развития бизнеса</h2><div class="service-grid"><NuxtLink v-for="s in services" :key="s[0]" :to="s[3]" :aria-label="`Подробнее об услуге «${s[1]}»`" :class="['service-cell', 'cell-'+s[0], {featured:s[0]==='06'}]"><span v-if="s[0]==='06'" class="svc-badge">Рекомендуемый формат</span><span class="svc-top"><strong>{{s[1]}}</strong><span class="svc-price">{{s[2]}}</span></span><span v-if="s[0]==='06'" class="svc-list"><span>• Стратегия и ведение 1 площадки</span><span>• Настройка и ведение рекламы</span><span>• Доработка посадочной страницы или бота</span><span>• Ежемесячная ответственность</span><span>• Аудит отдела продаж</span></span><span class="svc-icons" v-html="serviceIcons[s[0]]"></span><span v-if="s[0]==='06'" class="svc-more">Подробнее о комплексной услуге →</span><span v-else class="svc-arrow">Подробнее →</span></NuxtLink></div><a class="svc-request" href="#calculator">Запросить индивидуальный расчёт стоимости →</a></section>
    <section id="calculator" class="screen calculator"><ServiceCalculator /></section>
    <section id="about" class="screen about"><h2>Маркетинг начинается<br>с понимания бизнеса</h2><div class="about-grid"><div class="portrait"><img src="/main2/about-portrait-520.webp" width="520" height="520" loading="lazy" decoding="async" alt="Артём Селифанов"></div><div><p>Я не сапожник без сапог. Сам развиваю собственные проекты, веду социальные сети, работаю с сайтом, использую чат-боты и мессенджеры, тестирую разные способы привлечения аудитории. Всё, что предлагаю клиентам, проверяю на практике в собственном продвижении.</p><p>Шесть лет я руководил Центром поддержки предпринимательства Республики Карелия. За это время поработал с сотнями предпринимателей, изучил разные бизнес-модели и увидел, с какими задачами компании сталкиваются на самом деле. Проводил обучение по разработке бизнес-планов, помогал оценивать идеи и готовить проекты к запуску.</p><p>Сегодня я применяю этот опыт уже как независимый маркетолог: развиваю собственные площадки, помогаю бизнесу находить аудиторию, выстраивать продвижение и превращать цифровые инструменты в работающую систему. Не просто советую, что делать, а сам прохожу этот путь и отвечаю за практическую реализацию.</p></div></div><div class="expstats"><div class="expstats-top"><div class="expstats-big"><div class="expstats-num">55 000+</div><p>совокупная аудитория собственных страниц, сообществ и каналов в социальных сетях и мессенджерах</p></div><div class="expstats-side"><h3>МОЙ ОПЫТ<br>В ЦИФРАХ.</h3></div></div><div class="expstats-grid"><div class="stat-cell"><span class="stat-label">ВКОНТАКТЕ</span><b>11 000 подписчиков</b><small>охват 2,5 млн.</small></div><div class="stat-cell"><span class="stat-label">СЕТКА</span><b>34 000 участников</b><small>сообщество «Нескучный Нетворкинг»</small></div><div class="stat-cell"><span class="stat-label">TENCHAT</span><b>6 000 подписчиков</b></div><div class="stat-cell"><span class="stat-label">TELEGRAM</span><b>1 300 подписчиков</b><small>3 канала суммарно</small></div><div class="stat-cell stat-wide"><span class="stat-label">MAX</span><b>280 подписчиков</b><small>личная страница и 3 канала</small></div><div class="stat-cell"><span class="stat-label">ДЗЕН</span><b>572 472</b><small>охват аудитории</small></div><div class="stat-cell"><span class="stat-label">THREADS</span><b>800 подписчиков</b></div></div><p class="expstats-note">* Совокупная оценка аудитории всех площадок. Подписчики на разных платформах могут пересекаться.</p></div></section>
    <section id="process" class="screen process process-reference"><h2>От анализа<br>до реализации</h2><div class="process-axis"><article v-for="(s,i) in steps" :key="s[0]" :class="'step step-'+i"><b>{{s[0]}}</b><h3>{{s[1]}}</h3><p>{{s[2]}}</p><small><span v-for="item in s[3]" :key="item">• {{item}}</span></small></article><div class="axis-line"></div></div><div class="process-note"><b>КАЖДЫЙ ЭТАП ФИКСИРУЕТСЯ В СОГЛАШЕНИИ //</b><p>Прозрачный процесс, понятные промежуточные итоги и еженедельный контроль ключевых метрик.</p><div class="actions"><a class="black-btn" :href="tgSection('процесс')">Обсудить задачу в Telegram →</a><a class="line-btn" :href="max">Написать в MAX</a></div></div></section>
    <section id="faq" class="screen faq"><MainFaq /></section>
    <section id="contacts" class="screen contact"><h2>Давайте обсудим,<br>как привлечь больше<br>клиентов в ваш бизнес</h2><p class="lead">Расскажите о своей задаче. Разберём текущую ситуацию, определим точки роста и обсудим подходящие инструменты продвижения.</p><div class="actions"><a class="black-btn" :href="tgSection('контакты')">Обсудить задачу в Telegram →</a><a class="line-btn" :href="max">Написать в MAX →</a></div></section>
  </main><SiteFooter />
</div></template>
<style scoped>
.editorial{--bg:#f4f3ef;--ink:#111;--muted:#656565;--line:#c8c8c3;background:var(--bg);color:var(--ink);font-family:Manrope,Arial,sans-serif;overflow:hidden}.header,.screen,footer{max-width:1180px;margin:auto;position:relative;z-index:1}.header{height:94px;display:flex;align-items:flex-start;justify-content:space-between;padding:27px 0;font-size:12px}.header span{margin-left:auto;margin-right:55px}.name{font-weight:800;line-height:1.05;color:inherit;text-decoration:none}.menu-button,.menu-head button{background:none;border:0;font:inherit}.screen{padding:42px 0 75px}.meta{font-size:12px;color:#666;display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:55px}.meta span{font-size:11px}.screen label{font-size:12px;display:block;margin-bottom:18px}.screen h1,.screen h2{font-size:68px;line-height:.98;letter-spacing:-.07em;margin:0 0 28px;font-weight:800}.hero h1{max-width:900px}.lead{font-size:17px;line-height:1.45;max-width:760px}.micro{font-size:12px;color:var(--muted);margin:18px 0 38px}.portrait{width:360px;background:#ddd;border:1px solid var(--line);margin-left:auto}.portrait img{width:100%;display:block}.portrait small{display:block;padding:8px;font-size:10px}.hero .portrait{position:absolute;right:0;top:28px}.hero .lead,.hero .actions,.hero .micro{max-width:650px}.actions{display:flex;gap:14px;flex-wrap:wrap}.black-btn,.line-btn{display:inline-block;border:1px solid var(--ink);border-radius:24px;padding:12px 22px;text-decoration:none;color:inherit;font-size:14px}.black-btn{background:var(--ink);color:#fff}.hero .actions{margin-bottom:20px}.evidence-grid,.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:30px}.case-image{height:310px;background:#d8d8d4;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:#777;font-size:12px}.caption{font-size:12px;line-height:1.7}.stats{border-top:1px solid var(--ink)}.stats b{display:flex;justify-content:space-between;align-items:center;font-size:38px;border-bottom:1px solid var(--line);padding:11px 0}.stats small{font-size:13px;font-weight:400;text-align:right}.stats p{font-size:13px;line-height:1.6}.text-btn{border:0;background:none;text-decoration:underline;padding:15px 0;font-weight:700}.detail,.selected-note{border:1px solid var(--line);padding:16px;font-size:13px}.system .lead{margin-bottom:45px}.flow{display:flex;align-items:center;justify-content:space-between;margin:35px 0}.flow button{background:none;border:1px solid var(--ink);border-radius:5px;padding:11px 17px;font:inherit}.flow .chosen{background:var(--ink);color:#fff}.flow i{font-style:normal}.system-notes{display:grid;grid-template-columns:1fr 1fr}.system-notes article{border:1px solid var(--line);padding:16px}.system-notes p{font-size:12px}.services h2{margin-bottom:35px}.service-list{border-top:1px solid var(--ink)}.service-list a{display:grid;grid-template-columns:70px 1fr 230px;border-bottom:1px solid var(--line);padding:14px 0;font-size:14px;color:inherit;text-decoration:none}.service-list a strong{font-weight:600}.service-list a span{text-align:right}.service-list .featured{font-weight:800}.complex{background:var(--ink);color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;font-size:13px}.complex .line-btn{border-color:#fff;color:#fff}.about h2{margin-bottom:55px}.about-grid .portrait{margin:0;width:100%;max-width:520px}.about-grid .lead{font-size:19px}.facts{display:grid;grid-template-columns:repeat(3,1fr);margin:35px 0;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink)}.facts b{font-size:48px;padding:18px;border-right:1px solid var(--line)}.facts b:last-child{border:0}.facts small{display:block;font-size:12px;font-weight:400;line-height:1.3}.timeline{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.timeline h3{grid-column:1/-1;font-size:12px}.timeline div{border-top:1px solid var(--ink);padding-top:12px}.timeline b,.timeline strong{display:block}.timeline p{font-size:12px}.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;position:relative}.steps:before{content:'';position:absolute;top:35px;left:0;right:0;border-top:1px solid var(--ink)}.steps article{position:relative;padding-top:45px}.steps b{font-size:60px;background:var(--bg);padding-right:10px}.steps h3{font-size:16px}.steps small{font-size:11px;line-height:1.6}.contact{padding-bottom:100px}.contact h2{max-width:800px}.contact .lead{margin-bottom:30px}.menu{position:fixed;inset:0;z-index:10;background:var(--bg);padding:0 5vw;overflow:auto}.menu .header{max-width:none}.menu-label{font-size:12px;padding:45px 0 20px}.menu>a{display:grid;grid-template-columns:100px 1fr;align-items:center;border-top:1px solid var(--line);padding:20px 0;text-decoration:none;color:inherit}.menu>a b{font-size:50px}.menu>a strong{font-size:46px}.menu>a small{grid-column:2;font-size:11px}.menu-contact{border-top:1px solid var(--ink);margin-top:20px;padding:20px 0;display:flex;gap:35px}.menu-contact a{color:inherit;text-decoration:none;font-weight:700}footer{padding:60px 0 30px}.footer-title{font-size:96px;font-weight:800;line-height:.82;letter-spacing:-.08em}.footer-grid{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--ink);margin-top:60px;padding-top:20px;gap:30px}.footer-grid b{font-size:11px}.footer-grid p{font-size:13px}.contact-lines{border-top:1px solid var(--ink);margin-top:40px;padding:20px 0;display:flex;flex-direction:column;gap:10px}.contact-lines a{font-size:25px;color:inherit;text-decoration:none}.footer-grid+ .contact-lines+small{font-size:11px;color:var(--muted)}
@media(max-width:800px){.header,.screen,footer{margin-left:18px;margin-right:18px}.header{height:72px;padding:20px 0}.header span{display:none}.screen{padding-top:28px;padding-bottom:48px}.screen h1,.screen h2{font-size:42px}.hero{padding-top:28px}.hero .portrait{position:relative;top:auto;right:auto;width:65%;margin:0 0 30px auto}.hero h1{max-width:100%}.lead{font-size:15px}.meta{margin-bottom:35px}.evidence-grid,.about-grid{grid-template-columns:1fr}.case-image{height:220px}.flow{flex-wrap:wrap;gap:7px;justify-content:flex-start}.flow i{display:none}.system-notes{grid-template-columns:1fr}.service-list a{grid-template-columns:42px 1fr;gap:7px}.service-list a span{grid-column:2;text-align:left}.complex{display:block}.complex .line-btn{margin-top:15px}.facts{grid-template-columns:1fr}.facts b{border-right:0;border-bottom:1px solid var(--line);font-size:38px}.timeline{grid-template-columns:1fr 1fr}.steps{grid-template-columns:1fr 1fr}.steps:before{display:none}.footer-title{font-size:58px}.footer-grid{grid-template-columns:1fr}.menu>a{grid-template-columns:60px 1fr}.menu>a b{font-size:32px}.menu>a strong{font-size:28px}}
@media(max-width:480px){.screen h1,.screen h2{font-size:35px}.hero .portrait{width:80%}.actions{flex-direction:column;align-items:stretch}.actions a{text-align:center}.stats b{font-size:30px}.stats small{font-size:11px}.timeline,.steps{grid-template-columns:1fr}.menu>a strong{font-size:24px}}
/* Final visual tuning: white canvas with one blue accent. */
.editorial{--bg:#fff;--line:#d5d9df;--accent:#2457ff;background:#fff}.editorial a:not(.black-btn):not(.line-btn):hover,.contact-lines a:hover{text-decoration:underline;text-underline-offset:4px}.text-btn{color:var(--ink)}.flow .chosen{background:var(--accent);border-color:var(--accent)}.selected-note{border-color:var(--accent)}.service-list .featured{color:var(--accent)}.facts b:first-child{color:var(--accent)}
.process-reference{padding-bottom:32px}.process-reference .meta{margin-bottom:48px}.process-axis{height:790px;position:relative}.axis-line{position:absolute;left:0;right:0;top:380px;border-top:1px solid var(--ink);display:flex;justify-content:space-between}.axis-line:before,.axis-line:after{content:'+';position:absolute;top:-11px;font-size:18px}.axis-line:after{right:0}.axis-line i{font-style:normal;font-size:9px;color:#777;position:relative;top:12px}.step{position:absolute;border:0;background:transparent;padding:0;width:280px}.step b{font-size:60px;line-height:1}.step h3{font-size:17px;margin:6px 0}.step p{margin:0 0 8px;font-size:14px}.step small{font-size:11px;line-height:1.55}.step small span{display:block}.step:after{content:'';position:absolute;width:6px;height:6px;border-radius:50%;background:#777}.step-0{left:0;top:0}.step-0:after{right:100%;top:30px}.step-1{left:25%;top:175px}.step-1:after{left:0;top:178px}.step-2{left:38%;top:430px}.step-2:after{left:80px;top:-58px}.step-3{right:0;top:615px}.step-3:after{right:30px;top:-54px}.process-note{border:1px solid var(--ink);padding:18px;margin-top:12px}.process-note b{font-size:13px}.process-note p{font-size:13px;margin:7px 0 12px}.page-sign{display:block;color:#777;font-size:10px;margin-top:22px}@media(max-width:800px){.process-axis{height:auto;display:grid;gap:28px}.axis-line{display:none}.step,.step-0,.step-1,.step-2,.step-3{position:relative;left:auto;right:auto;top:auto;width:auto}.step:after{display:none}.process-note{margin-top:30px}}
.complex-screen .price{font-size:42px;margin:28px 0 0}.included{margin-top:48px;border-top:1px solid var(--ink);border-bottom:1px solid var(--line)}.included>h3{font-size:16px;border-bottom:1px solid var(--ink);padding:16px 0;margin:0}.included-row{display:grid;grid-template-columns:58px 1fr;gap:0;border-bottom:1px solid var(--line);padding:10px 0}.included-row>b{font-size:24px}.included-row strong{font-size:13px}.included-row p,.included-bottom p,.format{font-size:11px;margin:2px 0;color:var(--muted)}.included-bottom{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-top:0}.included-bottom>div{padding:14px;border-right:1px solid var(--line)}.included-bottom>div:last-child{border:0}.included-bottom b,.format b{font-size:11px}.format{padding:12px;border:1px solid var(--line);margin:0}.meta>span,.header>span{display:none}.micro{font-size:0}.micro:after{content:'Маркетинг и развитие бизнеса // 2026';font-size:12px}.page-sign{font-size:0}.page-sign:after{content:'© 2026 Артём Селифанов · Маркетинг и цифровое развитие бизнеса';font-size:10px}
.career-timeline{order:6}.career-timeline .lead{margin-bottom:42px}.career-grid{display:grid;grid-template-columns:90px 1fr;gap:18px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:24px 0}.career-years{display:flex;flex-direction:column;justify-content:space-between;color:#777;font-size:11px;padding:4px 0;height:360px}.career-axis{height:360px;position:relative;border-left:1px solid var(--ink);background:repeating-linear-gradient(90deg,transparent 0,transparent calc(25% - 1px),var(--line) 25%,transparent calc(25% + 1px))}.career-bar{position:absolute;left:25px;right:4%;border-top:1px solid var(--ink);padding:12px 0 12px 16px}.career-bar:before{content:'';position:absolute;left:-29px;top:-4px;width:7px;height:7px;background:var(--ink);border-radius:50%}.career-bar b,.career-bar strong,.career-bar small{display:block}.career-bar b{font-size:24px}.career-bar strong{font-size:14px;margin-top:3px}.career-bar small{font-size:11px;color:var(--muted);margin-top:5px}.main-bar{top:25px}.trainer{top:116px;left:20%;right:35%;border-top-style:dashed}.private{top:205px}.ai{top:292px;left:45%;right:15%;border-top-style:dashed}.cross-bar:before{background:#fff;border:1px solid var(--ink)}
.meta{font-size:0}.meta:before{font-size:12px;color:#666}.editorial main>#complex .meta:before{content:'06 // КОМПЛЕКСНЫЙ МАРКЕТИНГ'}.editorial main>.hero .meta:before{content:'01 // ВВЕДЕНИЕ'}.editorial main>#cases .meta:before{content:'02 // КЕЙСЫ И РЕЗУЛЬТАТЫ'}.editorial main>#system .meta:before{content:'03 // СИСТЕМА МАРКЕТИНГА'}.editorial main>#services .meta:before{content:'04 // УСЛУГИ И ЦЕНЫ'}.editorial main>#about .meta:before{content:'05 // ОБО МНЕ'}.editorial main>#process .meta:before{content:'07 // ПРОЦЕСС РАБОТЫ'}.editorial main>#contacts .meta:before{content:'08 // КОНТАКТЫ'}.career-grid{min-height:500px}.career-axis,.career-years{height:470px}.career-bar{padding-top:16px;padding-bottom:16px}.main-bar{top:25px}.trainer{top:145px}.private{top:285px}.ai{top:410px}.process-axis{height:980px;min-height:980px}.axis-line{top:470px}.step-1{top:230px}.step-2{top:545px}.step-3{top:770px}.process-note{margin-top:48px;clear:both}.process-note p{max-width:760px}.process-reference .page-sign{margin-top:28px}
.editorial main{width:100%;align-items:stretch}.editorial main>.screen,.editorial main>.contact{width:100%;max-width:1180px;box-sizing:border-box}.editorial main>.system,.editorial main>.contact{max-width:none;padding-left:max(34px,calc((100vw - 1180px)/2));padding-right:max(34px,calc((100vw - 1180px)/2))}.editorial main>.system>.wrap,.editorial main>.contact>.wrap{max-width:1180px;margin:0 auto}
.editorial main{display:flex;flex-direction:column}.editorial main .hero{order:1}.editorial main #cases{order:2}.editorial main #system{order:3}.editorial main #services{order:4}.editorial main #complex{order:5}.editorial main #about{order:6}.editorial main #process{order:7}.editorial main #contacts{order:8}.process-axis{min-height:820px}.step{width:240px}.step-1{left:27%;top:190px}.step-2{left:40%;top:455px}.step-3{right:1%;top:650px}.step p{max-width:245px}.step small{display:block;max-width:255px}.process-note{position:relative;z-index:2}
.career-timeline{order:6}.career-timeline .lead{margin-bottom:42px}.career-grid{display:grid;grid-template-columns:90px 1fr;gap:18px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:24px 0}.career-years{display:flex;flex-direction:column;justify-content:space-between;color:#777;font-size:11px;padding:4px 0;height:360px}.career-axis{height:360px;position:relative;border-left:1px solid var(--ink);background:repeating-linear-gradient(90deg,transparent 0,transparent calc(25% - 1px),var(--line) 25%,transparent calc(25% + 1px))}.career-bar{position:absolute;left:25px;right:4%;border-top:1px solid var(--ink);padding:12px 0 12px 16px}.career-bar:before{content:'';position:absolute;left:-29px;top:-4px;width:7px;height:7px;background:var(--ink);border-radius:50%}.career-bar b,.career-bar strong,.career-bar small{display:block}.career-bar b{font-size:24px}.career-bar strong{font-size:14px;margin-top:3px}.career-bar small{font-size:11px;color:var(--muted);margin-top:5px}.main-bar{top:25px}.trainer{top:116px;left:20%;right:35%;border-top-style:dashed}.private{top:205px}.ai{top:292px;left:45%;right:15%;border-top-style:dashed}.cross-bar:before{background:#fff;border:1px solid var(--ink)}@media(max-width:800px){.career-grid{grid-template-columns:58px 1fr}.career-axis,.career-years{height:470px}.career-bar{left:16px;right:2%;padding-left:12px}.career-bar b{font-size:19px}.career-bar strong{font-size:12px}.career-bar small{font-size:10px}.trainer{top:145px;left:10%;right:15%}.private{top:270px}.ai{top:390px;left:25%;right:2%}}
.meta:before{content:'РАЗДЕЛ'}.editorial main>.hero .meta:before{content:'01 // ВВЕДЕНИЕ'}.editorial main>#cases .meta:before{content:'02 // КЕЙСЫ И РЕЗУЛЬТАТЫ'}.editorial main>#system .meta:before{content:'03 // СИСТЕМА МАРКЕТИНГА'}.editorial main>#services .meta:before{content:'04 // УСЛУГИ И ЦЕНЫ'}.editorial main>#about .meta:before{content:'05 // ОБО МНЕ'}.editorial main>#complex .meta:before{content:'06 // КОМПЛЕКСНЫЙ МАРКЕТИНГ'}.editorial main>#process .meta:before{content:'07 // ПРОЦЕСС РАБОТЫ'}.editorial main>#contacts .meta:before{content:'08 // КОНТАКТЫ'}@media(max-width:800px){.career-grid{min-height:540px}.career-axis,.career-years{height:510px}.trainer{top:155px}.private{top:305px}.ai{top:445px}.process-axis{height:auto;min-height:0}.axis-line{display:none}.step-1{top:auto}.step-2{top:auto}.step-3{top:auto}.process-note{margin-top:32px}}
.career-grid{min-height:600px;padding-top:34px;padding-bottom:34px}.career-axis,.career-years{height:530px}.career-bar{transition:background .2s ease,transform .2s ease;padding:18px 14px}.career-bar:hover{background:#e8efff;transform:translateX(6px)}.main-bar{top:26px}.trainer{top:170px}.private{top:325px}.ai{top:475px}.service-list a,.included-row,.system-notes article,.stats b,.facts b{transition:background .2s ease,color .2s ease,padding-left .2s ease}.service-list a:hover,.included-row:hover,.system-notes article:hover,.stats b:hover,.facts b:hover{background:#f4f3ef;color:#111}.service-list a:hover{padding-left:12px}.included-row:hover{padding-left:12px}.stats b:hover,.facts b:hover{padding-left:28px}.process-axis{height:1180px;min-height:1180px}.axis-line{top:565px}.step{width:265px}.step-0{top:0}.step-1{left:27%;top:275px}.step-2{left:41%;top:650px}.step-3{right:1%;top:960px}.process-note{margin-top:76px}.process-note .actions{margin-top:18px}.process-reference .page-sign{margin-top:34px}@media(max-width:800px){.career-grid{min-height:600px}.career-axis,.career-years{height:550px}.trainer{top:175px}.private{top:335px}.ai{top:490px}.career-bar:hover{transform:none}.process-axis{height:auto;min-height:0}.axis-line{display:none}.step-1,.step-2,.step-3{top:auto}.process-note{margin-top:42px}.service-list a:hover,.included-row:hover{padding-left:0}}
.career-timeline .page-sign{margin-top:46px}
.career-timeline .career-grid{min-height:624px;padding-bottom:58px}.career-timeline .career-axis,.career-timeline .career-years{height:554px}
.editorial main>#about{order:4.5}.editorial main>#complex{order:5}.editorial main>#case-detail{order:6}.editorial main>#process{order:7}.editorial main>#contacts{order:8}.case-detail h2{max-width:900px}.case-context{border:1px solid var(--line);border-radius:8px;padding:14px;font-size:12px;margin:26px 0;max-width:1120px}.case-metrics{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line);border-top:1px solid var(--line);margin:28px 0;max-width:1120px}.case-results{margin-top:10px;max-width:920px}.case-results h3{font-size:14px;margin:24px 0 8px}.case-results p{font-size:13px;line-height:1.55}.case-metrics b{font-size:35px;padding:18px 14px;border-right:1px solid var(--line)}.case-metrics b:last-child{border:0}.case-metrics small{display:block;font-size:11px;font-weight:400;color:var(--muted);line-height:1.35}.case-columns{display:grid;grid-template-columns:1fr 1fr;gap:56px;max-width:1120px}.case-columns h3{font-size:14px;margin:24px 0 8px}.case-columns p{font-size:13px;line-height:1.55;max-width:64ch}.case-placeholders{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:26px}.case-placeholders div{height:170px;border:1px dashed #888;border-radius:10px;background:#e8e8e5;display:flex;align-items:center;justify-content:center;text-align:center;font-size:11px;color:#666}.case-placeholders img{width:100%;height:200px;object-fit:cover;object-position:top center;border-radius:10px;border:1px solid var(--line);display:block}@media(max-width:800px){.case-metrics{grid-template-columns:1fr 1fr}.case-metrics b{font-size:26px;border-bottom:1px solid var(--line)}.case-columns{grid-template-columns:1fr}.case-placeholders{grid-template-columns:1fr}.editorial main>#about{order:4}.editorial main>#complex{order:5}.editorial main>#case-detail{order:6}.editorial main>#process{order:7}.editorial main>#contacts{order:8}}
.editorial main>#case-detail .meta:before{content:'07 // КЕЙС И РЕЗУЛЬТАТЫ'}.editorial main>#process .meta:before{content:'08 // ПРОЦЕСС РАБОТЫ'}.editorial main>#contacts .meta:before{content:'09 // КОНТАКТЫ'}
.editorial main>#case-detail{display:block!important;visibility:visible!important;opacity:1!important;min-height:1100px}
.editorial main>.social-platforms{order:6.5;max-width:1180px}.career-timeline .timeline{display:none}.platform-grid{display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);margin-top:42px}.platform-grid article{min-height:190px;padding:20px 16px;border-right:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between;transition:background .2s ease,transform .2s ease}.platform-grid article:last-child{border-right:0}.platform-grid article:hover{background:#e8efff;transform:translateY(-5px)}.platform-logo{width:42px;height:42px;border:1px solid var(--ink);border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}.platform-logo.vk{background:#111;color:#fff}.platform-logo.tg{font-size:20px}.platform-grid article div b{display:block;font-size:30px}.platform-grid article div small{display:block;color:var(--muted);font-size:11px}.platform-grid article>strong{font-size:13px}.social-total{display:flex;justify-content:space-between;border-bottom:1px solid var(--ink);padding:18px 0;font-size:13px}.social-total b{font-size:22px}.social-total span{color:var(--muted)}@media(max-width:800px){.editorial main>.social-platforms{order:6.5}.platform-grid{grid-template-columns:1fr 1fr}.platform-grid article:nth-child(2n){border-right:0;border-bottom:1px solid var(--line)}.platform-grid article:nth-child(-n+3){border-bottom:1px solid var(--line)}.social-total{display:block}.social-total span{display:block;margin-top:8px}}@media(max-width:800px){}
.editorial main>.career-timeline{display:none!important}.social-platforms h2{max-width:820px}.editorial .system>.selected-note{display:none!important}.editorial main>.hero{order:1}.editorial main>#cases{order:2}.editorial main>#system{order:3}.editorial main>#services{order:4}.editorial main>#about{order:5}.editorial main>#complex{order:6}.editorial main>#case-detail{order:7}.editorial main>.social-platforms{order:8}.editorial main>#process{order:9}.editorial main>#contacts{order:10}
.case-image img{width:100%;height:100%;object-fit:cover;display:block}
@media(max-width:800px){.editorial main>.screen,.editorial main>.contact{width:auto}.editorial .process-axis{height:auto;min-height:0}.process-axis .step{position:relative;left:auto;right:auto;top:auto;width:auto}}
.editorial .screen h1{font-size:82px;line-height:.94}.editorial .screen h2{font-size:52px;line-height:1.02}@media(max-width:800px){.editorial .screen h1{font-size:50px}.editorial .screen h2{font-size:34px}}@media(max-width:480px){.editorial .screen h1{font-size:42px}.editorial .screen h2{font-size:30px}}
.editorial #system .flow{justify-content:flex-start;gap:12px}.editorial #system .system-notes{display:none}.editorial main>.system{order:3;position:relative}.editorial .flow button{transition:background .2s ease,color .2s ease}.editorial .flow button.chosen{background:#2457ff;border-color:#2457ff;color:#fff}
.editorial main>#services{order:4}.editorial main>#complex{order:4.1}
.platform-grid{grid-template-columns:repeat(2,1fr)}
.timeline{display:block;margin-top:42px}
.timeline>div{display:grid;grid-template-columns:110px 1fr;column-gap:16px}
.timeline>div b{grid-row:1}
.timeline>div strong{grid-row:1}
.timeline>div p{grid-column:2;margin:2px 0 0}
@media(max-width:800px){.timeline>div{grid-template-columns:1fr;gap:2px}.timeline>div b,.timeline>div strong{grid-column:1;grid-row:auto}.timeline>div p{grid-column:1}}
.editorial main>#calculator{order:4}
.editorial main>#faq{order:10}
.editorial main>#contacts{order:11}
.plat-subhead{display:flex;justify-content:space-between;gap:16px;border-top:1px solid var(--ink);padding-top:14px;margin:34px 0 0;font-size:13px;font-weight:600}
.plat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-left:1px solid var(--line);margin-top:14px}
.plat-card{border:1px solid var(--line);border-left:0;padding:20px 22px;background:#fff}
.plat-card header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px}
.plat-card h3{font-size:20px;margin:0;font-weight:800}
.plat-card p{font-size:13px;line-height:1.55;margin:0 0 10px;max-width:46ch}
.plat-vk{grid-column:span 2}
.plat-dzen{grid-column:span 2}
.plat-threads{grid-column:span 2}
.plat-icon{display:inline-flex;align-items:center;justify-content:center;width:27px;height:27px;border-radius:6px;background:var(--ink);color:#fff;font-size:11px;font-weight:800;flex:none}
.plat-max{font-size:22px;font-weight:800;letter-spacing:-.04em;line-height:1}
.plat-grid-2{grid-template-columns:1fr 1fr}
.plat-statement{border-top:1px solid var(--ink);margin:40px 0 0;padding-top:20px;font-size:17px;line-height:1.45;font-weight:700;max-width:760px}
@media(max-width:760px){.plat-grid,.plat-grid-2{grid-template-columns:1fr}.plat-card{grid-column:auto!important;grid-row:auto!important;border-left:1px solid var(--line)}.plat-subhead{flex-direction:column;gap:4px}}
.service-grid{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid var(--line);background:#fff;color:var(--ink)}
.service-cell{position:relative;display:flex;flex-direction:column;min-height:158px;padding:20px 26px 52px 4px;border-top:1px solid var(--line);color:var(--ink);text-decoration:none}
.service-cell:nth-child(2),.service-cell:nth-child(4){border-left:1px solid var(--line);padding-left:26px}
.service-cell:not(.featured):hover{background:#f5f4f0}
.svc-top{display:flex;justify-content:space-between;align-items:baseline;gap:18px}
.svc-top strong{font-size:16px;font-weight:700}
.svc-price{font-size:14px;white-space:nowrap}
.svc-icons{position:absolute;left:4px;bottom:20px;display:flex;gap:16px;color:var(--ink)}
.service-cell:nth-child(2) .svc-icons,.service-cell:nth-child(4) .svc-icons{left:26px}
.svc-arrow{position:absolute;right:4px;bottom:20px;font-size:13px;font-weight:600;color:var(--ink)}
.service-cell:nth-child(2) .svc-arrow,.service-cell:nth-child(4) .svc-arrow{right:22px}
.service-cell:nth-child(1) .svc-arrow:hover,.service-cell:nth-child(2) .svc-arrow:hover,.service-cell:nth-child(3) .svc-arrow:hover,.service-cell:nth-child(4) .svc-arrow:hover{color:var(--highlight-orange)}
.cell-05{grid-column:span 2;min-height:132px}
.service-cell.featured{grid-column:span 2;background:var(--ink);color:#fff;border-radius:10px;border-top:0;margin-top:18px;padding:24px 26px 58px}
.service-cell.featured:hover{background:#3a3a3a;color:#fff}
.service-cell.featured .svc-top strong{text-transform:uppercase}
.service-cell.featured .svc-price{font-weight:700}
.service-cell.featured .svc-icons{left:26px;bottom:22px;color:#fff}
.svc-more{position:absolute;right:26px;bottom:22px;font-size:13px;font-weight:600}
.svc-request{display:block;text-align:right;margin-top:16px;color:var(--ink);font-size:13px;font-weight:600;text-decoration:none}
.svc-request:hover{text-decoration:underline;text-underline-offset:4px;color:var(--highlight-orange)}
.expstats{border-top:1px solid var(--ink);margin-top:36px;background:#fff;color:var(--ink)}
.expstats-top{display:grid;grid-template-columns:1.6fr 1fr;border-bottom:1px solid var(--line)}
.expstats-big{padding:26px 26px 26px 0}
.expstats-num{font-size:clamp(64px,9vw,148px);font-weight:800;letter-spacing:-.04em;line-height:1}
.expstats-big p{font-size:14px;line-height:1.5;margin:16px 0 0;max-width:48ch}
.expstats-side{border-left:1px solid var(--line);padding:26px;display:flex;flex-direction:column}
.expstats-side h3{font-size:34px;line-height:1.12;margin:0;font-weight:800}
.expstats-side p{font-size:14px;line-height:1.55;margin:auto 0 0;max-width:34ch}
.expstats-grid{display:grid;grid-template-columns:repeat(4,1fr)}
.stat-cell{border-left:1px solid var(--line);border-bottom:1px solid var(--line);padding:16px 18px;min-height:116px}
.stat-cell:nth-child(4n+1){border-left:0}
.stat-label{display:block;font-size:11px;letter-spacing:.02em;margin-bottom:10px}
.stat-cell b{display:block;font-size:19px;font-weight:800;line-height:1.25;margin-bottom:6px}
.stat-cell small{font-size:12px;color:var(--muted);line-height:1.45}
.expstats-note{font-size:11px;color:var(--muted);line-height:1.5;margin:14px 0 0}
@media(max-width:760px){.expstats-top{grid-template-columns:1fr}.expstats-side{border-left:0;border-top:1px solid var(--line)}.expstats-side p{margin-top:18px}.expstats-grid{grid-template-columns:1fr 1fr}.stat-cell{border-left:1px solid var(--line)}.stat-cell:nth-child(odd){border-left:0}}
@media(max-width:480px){.expstats-grid{grid-template-columns:1fr}.stat-cell{border-left:0}}
.plat-line{flex:1;border-top:1px solid var(--line);margin-left:18px;align-self:center}
.plat-grid-socials{grid-template-columns:repeat(5,1fr);gap:14px;border-left:0}
.plat-grid-socials .plat-card{border-left:1px solid var(--line);display:flex;flex-direction:column}
.plat-card .plat-metric{font-size:25px;font-weight:800;letter-spacing:-.02em;line-height:1.15;margin:2px 0 10px}
.plat-card .plat-sub{font-size:12px;font-weight:700;text-transform:uppercase;line-height:1.4;margin:2px 0 4px}
.plat-card .plat-noseries{font-size:11px;color:var(--muted);margin:0 0 10px}
.plat-card .plat-stats{font-size:12px;line-height:1.5;margin:0 0 10px}
.plat-card .plat-desc{font-size:12px;line-height:1.55;margin:0 0 12px}
.plat-card .plat-source{font-size:10px;color:var(--muted);line-height:1.45;margin:auto 0 0;padding-top:8px}
.plat-grid-msg{grid-template-columns:1fr 1fr;gap:14px;border-left:0}
.plat-grid-msg .plat-card{border-left:1px solid var(--line)}
.plat-grid-msg .plat-metric{font-size:30px}
.plat-foot{display:flex;justify-content:space-between;gap:24px;border-top:1px solid var(--line);margin-top:26px;padding-top:16px}
.plat-foot-note{font-size:11px;color:var(--muted);line-height:1.5;max-width:540px;margin:0}
.plat-foot-caps{font-size:12px;font-weight:700;letter-spacing:.04em;text-align:right;margin:0;white-space:nowrap}
@media(max-width:1050px){.plat-grid-socials{grid-template-columns:repeat(2,1fr)}}
@media(max-width:760px){.plat-grid-msg{grid-template-columns:1fr}.plat-grid-msg .plat-card{border-left:1px solid var(--line)}}
@media(max-width:600px){.plat-grid-socials{grid-template-columns:1fr}.plat-foot{flex-direction:column}.plat-foot-caps{text-align:left;white-space:normal}}
@media(max-width:760px){.service-grid{grid-template-columns:1fr}.service-cell{grid-column:auto!important;min-height:118px;padding-right:4px}.service-cell:nth-child(2),.service-cell:nth-child(4){border-left:0;padding-left:4px}.service-cell:nth-child(2) .svc-icons,.service-cell:nth-child(4) .svc-icons{left:4px}.service-cell.featured{padding:20px 18px 54px}.service-cell.featured .svc-icons{left:18px}.svc-more{right:18px}}
.proof-strip{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--ink)}
.proof-item{padding:22px 18px;border-right:1px solid var(--line)}
.proof-item:last-child{border-right:0}
.proof-item b{display:block;font-size:30px;font-variant-numeric:tabular-nums}
.proof-item span{display:block;margin-top:6px;font-size:12px;color:var(--muted);line-height:1.45}
.editorial main>.hero{order:1}.editorial main>.proof-strip{order:2}.editorial main>#system{order:3}.editorial main>#cases{order:4}.editorial main>#case-detail{order:5}.editorial main>#services{order:6}.editorial main>#calculator{order:7}.editorial main>.social-platforms{order:8}.editorial main>#about{order:9}.editorial main>#process{order:10}.editorial main>#faq{order:11}.editorial main>#contacts{order:12}
.about-grid p{max-width:65ch;line-height:1.6}
.case-columns p{line-height:1.6}
.case-metrics b{font-size:42px;font-variant-numeric:tabular-nums}
.svc-price,.expstats-num,.stat-cell b{font-variant-numeric:tabular-nums}
.svc-badge{display:inline-block;align-self:flex-start;background:#fff;color:#111;border:1px solid var(--ink);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:3px 8px;border-radius:999px;margin-bottom:10px}
.svc-list{display:block;margin:4px 0 12px}
.svc-list span{display:block;font-size:12px;line-height:1.55}
.stat-wide{grid-column:span 2}
@media(max-width:800px){.proof-strip{grid-template-columns:1fr 1fr}.proof-item{border-bottom:1px solid var(--line)}.case-metrics b{font-size:28px}}
.axis-line:before,.axis-line:after{top:0;transform:translateY(-50%);line-height:1}
.axis-line:before{left:0}
.axis-line:after{right:0}
.step-0:after{right:auto;left:129px;top:562px}
.step-1:after{left:129px;top:287px}
.step-2:after{left:129px;top:-88px}
.step-3:after{right:auto;left:129px;top:-398px}
.hero .actions{margin-top:32px}
.black-btn:hover{background:#2b2b2b}.line-btn:hover{background:#f0f0ee}.text-btn:hover{opacity:.7}
@media(max-width:800px){}
.svc-price{white-space:normal;text-align:right;max-width:62%}
footer{padding:6px 0 0}
.ftr-top{display:flex;align-items:center;gap:18px;font-size:11px;letter-spacing:.06em;font-weight:600;padding:20px 0 4px}
.ftr-line{flex:1;border-top:1px solid var(--ink)}
.ftr-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;padding:30px 0 42px}
.ftr-name{font-size:clamp(54px,8.5vw,112px);line-height:.96;font-weight:800;letter-spacing:-.02em}
.ftr-sub{font-size:19px;font-weight:800;line-height:1.3;margin:22px 0 0}
.ftr-contact{border-top:1px solid var(--ink);padding-top:16px}
.ftr-contact-label{font-size:11px;font-weight:700;letter-spacing:.06em;margin-bottom:4px}
.ftr-contact a{display:flex;align-items:baseline;gap:14px;padding:13px 0;border-top:1px solid var(--line);text-decoration:none;color:var(--ink)}
.ftr-contact a:hover{color:var(--highlight-orange)}
.ftr-big b{font-size:25px;font-weight:800;white-space:nowrap}
.ftr-big span{font-size:14px;color:#333;overflow-wrap:anywhere}
.ftr-row b{font-size:14px;font-weight:700;white-space:nowrap}
.ftr-row span{font-size:14px}
.ftr-status{font-size:12px;color:var(--muted);margin:14px 0 0;display:flex;align-items:center;gap:8px}
.ftr-dot{width:7px;height:7px;border-radius:50%;background:#3aa655;display:inline-block;flex:none}
.ftr-cols{display:grid;grid-template-columns:2fr 1fr 1fr 1.15fr;border-top:1px solid var(--ink)}
.ftr-col{padding:22px 22px 20px 24px}
.ftr-col:first-child{padding-left:0}
.ftr-col+.ftr-col{border-left:1px solid var(--line)}
.ftr-col h4{font-size:12px;font-weight:800;letter-spacing:.05em;margin:0 0 16px}
.ftr-col a{display:block;font-size:14px;line-height:1.9;color:var(--ink);text-decoration:none}
.ftr-col a:hover{color:var(--highlight-orange)}
.ftr-col p{font-size:14px;line-height:1.9;margin:0}
.ftr-links2{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.ftr-bottom{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;border-top:1px solid var(--line);padding:18px 0 26px;font-size:12px;color:var(--muted)}
.ftr-bottom a{color:var(--muted);text-decoration:none}
@media(max-width:800px){.ftr-hero{grid-template-columns:1fr;gap:34px;padding-bottom:30px}.ftr-name{font-size:13vw}.ftr-cols{grid-template-columns:1fr 1fr}.ftr-col{padding:20px 16px 16px 0}.ftr-col:nth-child(even){border-left:1px solid var(--line);padding-left:16px}.ftr-col:nth-child(3){border-left:0;padding-left:0}.ftr-links2{gap:16px}.ftr-big b{font-size:21px}.ftr-bottom{flex-direction:column;gap:8px}}
footer{background:#111;color:#fff;width:100vw;max-width:none;margin-left:calc(50% - 50vw);padding:6px max(18px,calc((100vw - 1180px)/2)) 0}
.ftr-line{border-top-color:#fff}
.ftr-contact{border-top-color:#fff}
.ftr-contact a{color:#fff;border-top-color:rgba(255,255,255,.25)}
.ftr-big span,.ftr-row span{color:rgba(255,255,255,.75)}
.ftr-status{color:rgba(255,255,255,.7)}
.ftr-cols{border-top-color:#fff}
.ftr-col+.ftr-col{border-left-color:rgba(255,255,255,.25)}
.ftr-col a{color:#fff}
.ftr-col p{color:rgba(255,255,255,.85)}
.ftr-bottom{border-top-color:rgba(255,255,255,.25);color:rgba(255,255,255,.65)}
.ftr-bottom a{color:rgba(255,255,255,.65)}
.editorial main>#quiz{order:2}
.editorial main>#quiz{order:3}.editorial main>#system{order:4}.editorial main>#cases{order:5}.editorial main>#case-detail{order:6}.editorial main>#services{order:7}.editorial main>#calculator{order:8}.editorial main>.social-platforms{order:9}.editorial main>#about{order:10}.editorial main>#process{order:11}.editorial main>#faq{order:12}.editorial main>#contacts{order:13}
.editorial{overflow-x:clip;overflow-y:visible}
:global(html),:global(body){overflow-x:clip!important;background:#111}
.header-main{position:sticky;top:0;z-index:60;background:linear-gradient(rgba(255,255,255,.62),rgba(255,255,255,.48));backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border-bottom:1px solid rgba(17,17,17,.06);box-shadow:inset 0 1px 0 rgba(255,255,255,.6);width:100%;max-width:none;margin:0;height:auto;min-height:0;padding:24px max(18px,calc((100vw - 1180px)/2));align-items:center;box-sizing:border-box}
footer{margin-bottom:0}
.header-nav{display:flex;gap:26px;margin-left:auto;margin-right:28px}
.header-nav a{color:inherit;text-decoration:none;font-weight:600;font-size:13px;white-space:nowrap}
.header-nav a:hover{text-decoration:underline;text-underline-offset:4px;color:var(--highlight-orange)}
.menu-backdrop{position:fixed;inset:0;z-index:65;background:rgba(17,17,17,.18);animation:menu-fade .2s ease both}
@keyframes menu-in{from{transform:translateX(100%)}to{transform:none}}
@keyframes menu-fade{from{opacity:0}to{opacity:1}}
.menu{top:0;right:0;left:auto;bottom:0;height:100dvh;width:min(340px,86vw);z-index:70;background:linear-gradient(135deg,rgba(255,255,255,.72),rgba(255,255,255,.55));backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);padding:24px;border-left:1px solid rgba(255,255,255,.55);box-shadow:-16px 0 40px rgba(17,17,17,.12),inset 1px 0 0 rgba(255,255,255,.65);box-sizing:border-box;animation:menu-in .28s ease both}
.menu-button{background:rgba(255,255,255,.35);border:1px solid rgba(17,17,17,.08);border-radius:999px;padding:8px 16px;backdrop-filter:blur(12px) saturate(1.4);-webkit-backdrop-filter:blur(12px) saturate(1.4);cursor:pointer}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.header-main,.menu{background:rgba(255,255,255,.88)}}
@media(prefers-reduced-motion:reduce){.menu,.menu-backdrop{animation:none}}
.menu .header{height:auto;min-height:0;padding:0 0 16px;align-items:center}
.menu .header b{font-size:14px;letter-spacing:.02em}
.menu .header button{background:none;border:0;font:inherit;font-size:12px;padding:0;cursor:pointer}
.menu>a{grid-template-columns:36px 1fr;gap:0 12px;padding:12px 0}
.menu>a:hover{color:var(--highlight-orange)}
.menu>a b{font-size:12px;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums}
.menu>a strong{font-size:20px;line-height:1.2;font-weight:700;letter-spacing:-.01em}
.menu>a small{display:none}
.menu-contact{margin-top:12px;padding:16px 0 0;gap:24px;font-size:13px}
@media(max-width:800px){.header-nav{display:none}.menu{padding:24px 18px}.menu>a{grid-template-columns:32px 1fr;padding:11px 0}.menu>a b{font-size:11px}.menu>a strong{font-size:18px}}

/* Case study reading layout */
#case-detail .case-context {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  font-size: 15px;
  line-height: 1.5;
}
#case-detail .case-columns {
  grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}
#case-detail .case-columns h3, #case-detail .case-results h3, #case-detail .case-conclusion h3 {
  font-size: 26px;
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -.035em;
  margin: 0 0 18px;
}
#case-detail .case-columns p, #case-detail .case-results li, #case-detail .case-conclusion p {
  font-size: 18px;
  line-height: 1.65;
  font-weight: 400;
  margin: 0 0 16px;
  max-width: 62ch;
}
#case-detail .case-actions > div + div {
  margin-top: 20px;
}
#case-detail .case-actions h4 {
  font-size: 19px;
  line-height: 1.3;
  font-weight: 800;
  margin: 0 0 5px;
}
#case-detail .case-actions p { margin-bottom: 0; }
#case-detail .case-placeholders {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: 14px;
}
#case-detail .case-placeholders figure { margin: 0; }
#case-detail .case-placeholders img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}
#case-detail .case-placeholders figcaption {
  font-size: 13px;
  line-height: 1.45;
  color: var(--muted);
  margin-top: 6px;
}
#case-detail .case-metrics small { font-size: 14px; line-height: 1.4; }
#case-detail .case-results {
  max-width: 1120px;
  margin: 32px 0 0;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}
#case-detail .case-results ul {
  list-style: disc;
  padding-left: 24px;
  margin: 0;
}
#case-detail .case-results li { margin-bottom: 8px; }
#case-detail .case-conclusion {
  border-left: 3px solid #2457ff;
  padding: 4px 0 4px 20px;
  margin-top: 28px;
  max-width: 800px;
}
#case-detail .case-conclusion p:last-child { margin-bottom: 0; }
@media (max-width: 800px) {
  #case-detail .case-columns { grid-template-columns: 1fr; gap: 24px; }
  #case-detail .case-columns p, #case-detail .case-results li, #case-detail .case-conclusion p { font-size: 16px; }
  #case-detail .case-columns h3, #case-detail .case-results h3, #case-detail .case-conclusion h3 { font-size: 23px; }
  #case-detail .case-metrics small { font-size: 13px; }
}

/* Highlight the most important information on the home page. */
.editorial {
  --highlight-orange: #d44100;

  --highlight-ink: white;
  --highlight-pale: var(--highlight-orange);
}
#case-detail .case-metrics {
  background: var(--highlight-pale);
  border: 1px solid #eadfd9;
  border-radius: 12px;
  overflow: hidden;
}
#case-detail .case-metrics > b {
  color: white;
  padding: 22px 18px;
  border-color: #eadfd9;
}
#case-detail .case-metrics small { color: white; }
#case-detail .case-conclusion {
  background: var(--highlight-pale);
  border-left: 4px solid var(--highlight-orange);
  border-radius: 0 12px 12px 0;
  padding: 22px 24px;
}
#case-detail .case-conclusion h3 { color: var(--highlight-ink); }
#services .service-cell.featured {
  background: var(--highlight-pale);
  border: 1px solid #eadfd9;
  border-radius: 12px;
  color: white;
  padding-left: 18px;
  padding-right: 18px;
}
#services .service-cell.featured .svc-badge {
  color: var(--highlight-ink);
  border-color: #ddd;
}
#services .service-cell.featured:hover { background: var(--highlight-orange); }
#process .process-note {
  background: var(--highlight-orange);
  border-top: 5px solid var(--highlight-orange);
  color: white;
  border-radius: 12px;
  padding: clamp(20px, 3vw, 36px);
}
#process .process-note b { font-size: 15px; color: white; }
#process .process-note p { font-size: 17px; line-height: 1.5; margin: 10px 0 16px; }
#process .process-note .black-btn { background: white; border-color: white; color: #111; }
#process .process-note .line-btn { color: white; border-color: white; }
#process .process-note a:focus-visible { outline: 2px solid white; outline-offset: 3px; }
@media (max-width: 800px) {
  #case-detail .case-metrics > b { padding: 16px 12px; }
  #case-detail .case-metrics > b:nth-child(2n) { border-right: 0; }
  #case-detail .case-conclusion { padding: 18px; }
}
#case-detail .case-conclusion, #services .service-cell.featured .svc-list { color: white; }
#services .service-cell.featured .svc-badge { background: transparent; border-color: white; }

.plat-icon.platform-vk { background: #0077ff; color: white; }
.plat-icon.platform-telegram { background: #229ed9; color: white; }
.plat-icon.platform-dzen { background: #171717; color: white; }
.plat-icon.platform-tenchat { background: #e83d45; color: white; }
.plat-icon.platform-setka { background: #7026d9; color: white; }
.plat-icon.platform-max { background: #6b43e8; color: white; }
.plat-icon.platform-threads { background: #171717; color: white; }

#about .about-grid p + p { margin-top: 1.25em; }
</style>
