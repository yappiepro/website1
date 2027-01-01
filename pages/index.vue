<script setup>
import ServiceArtwork from '~/components/services/ServiceArtwork.vue'
import MobileRail from '~/components/ui/MobileRail.vue'
import ContactForm from '~/components/ui/ContactForm.vue'
import { MessagesSquare, Search, Sparkles, LayoutPanelTop, Send, Handshake, ArrowRight, ArrowUpRight, ArrowDown, Check, ChevronRight, Play, Pause } from 'lucide-vue-next'
import BreakEven from '~/components/main3/BreakEven.vue'
import OfferExamples from '~/components/main3/OfferExamples.vue'
import { Megaphone, RefreshCw, Maximize2, X, TrendingUp, Unplug, Tags, MousePointerClick, PhoneOff, Workflow } from 'lucide-vue-next'
import SiteHeader from '~/components/SiteHeader.vue'
import SiteFooter from '~/components/SiteFooter.vue'
import ServiceCalculator from '~/components/ServiceCalculator.vue'
import { calculatorConfig } from '~/data/calculator'

useSeoMeta({ title: 'Комплексный маркетинг | Артём Селифанов' })
useHead({ htmlAttrs: { class: 'main3-scroll' } })
usePreviewScroll()
const price = new Intl.NumberFormat('ru-RU').format(calculatorConfig.complexMonthly) + ' ₽'
const maxUrl = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const telegram = source => 'https://t.me/artemselifanov?text=' + encodeURIComponent([
  'Артём, хочу обсудить привлечение клиентов (' + source + ').',
  'Мой бизнес и сайт — ',
  'Сейчас клиенты приходят из ',
  'Главная проблема — '
].join('\n'))

const issueIcons = [TrendingUp, Unplug, Tags, MousePointerClick, PhoneOff, Workflow]
const profiles = [
  { title: 'ВКонтакте', href: 'https://vk.ru/artselifanov', icon: 'fa-brands:vk' },
  { title: 'Telegram', href: 'https://t.me/artemselifanov', icon: 'fa-brands:telegram' },
  { title: 'YouTube', href: 'https://www.youtube.com/@artemselifanov', icon: 'fa-brands:youtube' },
  { title: 'TenChat', href: 'https://tenchat.ru/artselifanov' },
  { title: 'Сетка', href: 'https://set.ki/ecaPSPa' }
]
const caseViews = [
  {
    label: 'ВКонтакте', image: '/main2/case-vk.webp', alt: 'Страница сообщества юридического центра ВКонтакте',
    title: 'От публикации до диалога',
    description: 'Провели две фотосессии и подготовили около 90 публикаций. По откликам проверили, какие предложения интересуют клиентов. Обновили меню, закрепили предложение и вынесли кнопки связи на видное место.'
  },
  {
    label: 'Сайт и продажи', image: '/main2/case-site.webp', alt: 'Первый экран сайта юридического центра после редизайна',
    title: 'От заявки до разговора с менеджером',
    description: 'Переработали первый экран сайта и запустили рекламу. Бот уточнял задачу и сразу передавал ответы менеджеру и руководителю.'
  }
]
const selectedView = ref(0)
const caseView = computed(() => caseViews[selectedView.value])
const lightbox = ref(null)
function showScreenshot(i) {
  selectedView.value = i
  nextTick(() => lightbox.value.showModal())
}
const sections = [
  ['diagnosis', 'Где теряются клиенты'],
  ['offer-examples', 'Примеры УТП'],
  ['positioning', 'Путь клиента'],
  ['case-detail', 'Кейс юридического центра'],
  ['services', 'Услуги и стоимость'],
  ['economics', 'Расчёт окупаемости'],
  ['about', 'Обо мне'],
  ['faq', 'Вопросы'],
  ['contacts', 'Контакты']
]

const sources = [
  {
    title: 'Соцсети', icon: MessagesSquare, caption: 'Посты и графика',
    action: 'Читает пост в соцсетях',
    story: 'Читает пост с графической схемой о том, как разместить посудомойку в тесной кухне. По ссылке открывает подробный разбор.',
    project: 'На сайте сравнивает два проекта для такой же кухни и видит разницу в цене.',
    example: 'Читает пост со схемой о том, почему на маленькой кухне не открывается посудомойка. Узнаёт свою планировку и переходит к подробному разбору на сайте.'
  },
  {
    title: 'Поиск', icon: Search, caption: 'Статьи и SEO',
    action: 'Находит статью в поиске',
    story: 'Вводит «кухня 6 м² с посудомойкой» и попадает на сайт мастерской.',
    project: 'В статье находит подходящую планировку и переходит к фотографиям и смете проекта.',
    example: 'Ищет «планировка кухни 6 м² с посудомойкой». Из поиска попадает в статью с чертежами без оплаты за этот переход.'
  },
  {
    title: 'Нейросети', icon: Sparkles, caption: 'Ответы и ссылки',
    action: 'Получает совет от ИИ',
    story: 'Спрашивает, кто делает кухни в Карелии. Если в ответе есть ссылка на мастерскую, открывает её.',
    project: 'Проверяет рекомендацию по фотографиям готовой кухни, размерам и смете на сайте.',
    example: 'Спрашивает ИИ, кто делает кухни в Карелии. Если в ответе есть ссылка на наш проект, открывает кейс и смотрит примеры работ.'
  },
  {
    title: 'Реклама', icon: Megaphone, caption: 'Платный трафик',
    action: 'Переходит по рекламе',
    story: 'Видит объявление о кухнях для маленьких квартир и нажимает «Сравнить планировки».',
    project: 'На странице из объявления сравнивает две кухни одной площади и узнаёт, за что доплачивает.',
    example: 'Видит рекламу кухонь для небольших квартир. Переходит сразу к двум вариантам планировки с разницей в цене.'
  }
]
const pathSteps = [
  {
    title: 'Сайт и кейсы', icon: LayoutPanelTop, caption: 'Почему выбрать вас',
    action: 'Сравнивает проекты',
    example: 'Сравнивает две планировки, фотографии и сметы. Видит, что мастерская умеет работать с тесными кухнями и объясняет, где можно сэкономить.'
  },
  {
    title: 'Заявка', icon: Send, caption: 'Первый разговор',
    action: 'Оставляет заявку',
    story: 'Отправляет размеры кухни и фото техники, чтобы получить два варианта планировки.',
    example: '«Пришлите план кухни — покажем два варианта расстановки». Покупатель отправляет размеры и фото техники. Менеджер получает заявку с задачей и источником перехода.'
  },
  {
    title: 'Продажа', icon: Handshake, caption: 'Решение и договор',
    action: 'Подписывает договор',
    story: 'После замера согласует с менеджером материалы, итоговую смету и срок установки.',
    example: 'Менеджер обсуждает варианты, согласует замер и смету. После подписания договора сверяем, откуда пришёл покупатель и сколько стоило его привлечение.'
  },
  {
    title: 'Возврат', icon: RefreshCw, caption: 'Повторная покупка',
    action: 'Рекомендует мастерскую',
    story: 'Получает памятку по уходу за кухней с контактами мастера. Её удобно переслать друзьям или сохранить для нового заказа.',
    example: 'После установки клиент получает инструкцию по уходу и контакты мастера. Позже он может вернуться за шкафом для прихожей или порекомендовать мастерскую.'
  }
]
const sourceIndex = ref(0)
const pathIndex = ref(0)
const mobileJourney = computed(() => {
  const source = sources[sourceIndex.value]
  return [source, { ...pathSteps[0], story:source.project }, ...pathSteps.slice(1)]
})
const activePoint = computed(() => pathIndex.value ? pathSteps[pathIndex.value - 1] : sources[sourceIndex.value])
function pickSource(index) {
  sourceIndex.value = index
  pathIndex.value = 0
}
function advancePath() {
  pathIndex.value = (pathIndex.value + 1) % (pathSteps.length + 1)
}

const scenarios = [
  {
    title: 'Заявки дорожают, клиентов всё меньше',
    summary: 'Сравню расходы, заявки и договоры за два периода. Если цена заявки та же, а сделок меньше, начну с качества обращений и ответов менеджеров.',
    check: 'Сравню два периода по расходам, обращениям и договорам. Выясню, что подорожало — переход, заявка или привлечение покупателя.',
    decision: 'Если цена заявки стабильна, а договоров стало меньше, разберём качество обращений и ответы менеджеров. Если подорожал переход, проверим аудитории и предложения.',
    options: ['Выросла цена клика', 'Растёт стоимость заявки', 'Привлечение покупателя обходится дороже'],
    tips: [
      'Сравните цену клика по аудиториям за два равных периода. Для самой дорогой группы проверьте второе объявление с конкретной задачей клиента при том же бюджете.',
      'Разделите расходы на число целевых обращений по каждому каналу. Там, где цена выросла, сравните долю посетителей, оставивших заявку, до и после изменения.',
      'Посчитайте, сколько договоров принесли заявки каждого месяца за одинаковый срок. Сверьте расходы и разберите причины отказа по самому дорогому источнику.'
    ]
  },
  {
    title: 'Останавливаю рекламу — заявки исчезают',
    summary: 'Возьмём частый вопрос из переписок. Подготовим статью для поиска и короткий разбор для соцсетей. Проверим, сколько обращений принёс каждый канал.',
    check: 'Посмотрю, по каким вопросам вас уже находят в поиске и о чём спрашивают до покупки. Проверю, есть ли на сайте ответы и примеры работ.',
    decision: 'Выберем один частый вопрос из переписок. Подготовим разбор для сайта и короткую версию для соцсетей со ссылкой на разбор. Отследим переходы и обращения.',
    options: ['Весь поток зависит от одной площадки', 'Статьи почти не находят в поиске', 'Публикации читают, но редко пишут'],
    tips: [
      'Выберите одну услугу и вопрос, который чаще всего задают перед заказом. Опубликуйте ответ на сайте и дайте ссылку на него в соцсети. Отдельно отметьте заявки из поиска и из публикации.',
      'Посмотрите в Яндекс Вебмастере, по каким запросам показывается статья. Сверьте заголовок с вопросом клиента и добавьте конкретный пример решения со ссылкой на услугу.',
      'Проверьте последнюю публикацию. Понятно ли, кому подходит услуга, какой результат вы уже получили и что прислать для первого разговора? Добавьте один конкретный следующий шаг.'
    ]
  },
  {
    title: 'Клиенты сравнивают только цены',
    summary: 'Спросим клиентов, почему они выбрали вас. Покажем это отличие на первом экране сайта и подкрепим примером работы.',
    check: 'Сравню ваш первый экран с предложениями конкурентов и выясню, за что вас выбрали последние клиенты.',
    decision: 'Сформулируем отличие, которое можно проверить. Покажем его в объявлении, на сайте и в кейсе, а затем посмотрим, какие вопросы задают новые клиенты.',
    options: ['Трудно объяснить, чем мы отличаемся', 'Сразу просят скидку', 'Не доверяют обещаниям'],
    tips: [
      'Спросите трёх клиентов, почему они выбрали вас и какие альтернативы рассматривали. Найдите повторяющуюся причину и подтвердите её примером работы на первом экране.',
      'Возьмите два предложения с разной ценой. Покажите, что входит в каждое, что клиенту придётся делать самому и за что он заплатит отдельно.',
      'Выберите одно обещание на сайте. Рядом приведите исходную задачу, вашу работу и подтверждённый результат за конкретный срок.'
    ]
  },
  {
    title: 'Реклама идёт, заявок мало',
    summary: 'Пройду путь от объявления до заявки с телефона. Если люди уходят на длинной форме, проверим короткий вариант при том же бюджете.',
    check: 'Сверю обещание в объявлении с первым экраном сайта. Пройду путь посетителя с телефона до получения заявки менеджером.',
    decision: 'Если клики есть, а форму бросают, сначала проверим короткий вариант заявки и только потом увеличим бюджет.',
    options: ['Мало переходов по рекламе', 'Переходы есть, но люди не оставляют заявку', 'Не знаю, сколько обращений даёт каждый канал'],
    tips: [
      'Сравните показы и переходы по объявлениям в одном регионе. Проверьте, понятно ли из объявления, кому подходит услуга и что человек получит после клика.',
      'Откройте объявление на телефоне. Найдите обещанное предложение на первом экране, отправьте тестовую заявку и проверьте, получил ли её менеджер.',
      'Отметьте источники ссылок и сохраните их в карточках заявок. Сопоставьте расходы по каждому каналу с количеством целевых обращений.'
    ]
  },
  {
    title: 'Заявки есть, договоров мало',
    summary: 'Посмотрю, как быстро менеджер отвечает и на чём обрывается диалог. За каждой заявкой закрепим ответственного.',
    check: 'Разберу последние обращения вместе с менеджером. Посмотрю, сколько ждали ответа и на каком этапе прервался диалог.',
    decision: 'Если обращения долго остаются без ответа, настроим уведомления и закрепим за каждой заявкой ответственного.',
    options: ['Клиент долго ждёт ответа', 'Клиенты пропадают после расчёта', 'Причины отказов неизвестны'],
    tips: [
      'Сравните время заявки и первого ответа в последних десяти диалогах. Назначьте ответственного и настройте уведомление о пропущенном обращении.',
      'Откройте последние отправленные сметы. Проверьте, понятны ли состав работ, итоговая сумма и следующий шаг. Договоритесь о дате повторного контакта.',
      'Разберите десять последних обращений вместе с менеджером. Отметьте этап остановки и известную причину отказа. Отдельно посчитайте случаи, где причина неизвестна.'
    ]
  },
  {
    title: 'Сам координирую подрядчиков',
    summary: 'Соберу работу по рекламе, сайту и контенту в один план. Договоримся, что беру на себя и какие решения останутся за вами.',
    check: 'Соберу задачи по сайту, рекламе и контенту в один план. Проверю, кто принимает работу и как результаты связывают с продажами.',
    decision: 'Договоримся, какие задачи веду я, где нужно решение собственника и по каким цифрам сверяемся каждую неделю.',
    options: ['Некому расставить приоритеты', 'У каждого свой отчёт', 'Все согласования проходят через меня'],
    tips: [
      'Выпишите задачи на неделю и укажите, какую проблему клиента решает каждая. Выберите одну общую цель и назначьте ответственного за её проверку.',
      'Сведите расходы, заявки и договоры за один период в общую таблицу по каналам. Согласуйте с подрядчиками единое определение целевой заявки.',
      'Разделите решения на рабочие и бюджетные. Назначьте одного координатора для рабочих вопросов и согласуйте, какие расходы требуют вашего участия.'
    ]
  }
]
const scenario = ref(0)
const week = ref(0)
const stage = ref(null)
const answer = ref(null)
const diagnosisGrid = ref(null)
const autoplay = ref(false)
const inView = ref(false)
const pageActive = ref(true)
const playing = computed(() => autoplay.value && inView.value && pageActive.value && stage.value === null)
let viewObserver
let motionPreference
function updateMotion() {
  autoplay.value = !motionPreference.matches && stage.value === null
}
function updateVisibility() {
  pageActive.value = !document.hidden
}
function advanceScenario() {
  if (playing.value) scenario.value = (scenario.value + 1) % scenarios.length
}
onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', updateMotion)
  updateMotion()
  document.addEventListener('visibilitychange', updateVisibility)
  updateVisibility()
  viewObserver = new IntersectionObserver(([entry]) => {
    inView.value = entry.intersectionRatio >= .45
  }, { threshold: .45, rootMargin: '-72px 0px 0px' })
  viewObserver.observe(diagnosisGrid.value)
})
onUnmounted(() => {
  viewObserver?.disconnect()
  motionPreference?.removeEventListener('change', updateMotion)
  document.removeEventListener('visibilitychange', updateVisibility)
})
const diagnosisPanels = ref([])
// When text is enlarged, keep every answer and action reachable by normal scrolling.
let cardObserver
onMounted(() => {
  if (!window.ResizeObserver) return
  cardObserver = new ResizeObserver(entries => {
    for (const { target } of entries) {
      target.style.setProperty('--card-height', target.offsetHeight + 'px')
    }
  })
  for (const panel of diagnosisPanels.value) cardObserver.observe(panel)
})
onUnmounted(() => cardObserver?.disconnect())
function showPanel() {
  nextTick(() => {
    const panel = diagnosisPanels.value.find(el => Number(el.dataset.index) === scenario.value)
    if (!panel) return
    panel.focus({ preventScroll: true })
    const bounds = panel.getBoundingClientRect()
    if (window.matchMedia('(max-width: 800px)').matches || bounds.top < 68 || bounds.bottom > window.innerHeight - 20) {
      panel.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      })
    }
  })
}
function selectSituation(index) {
  autoplay.value = false
  scenario.value = index
  stage.value = null
  answer.value = null
}
function resetDiagnosis() {
  answer.value = null
  stage.value = null
  if (window.matchMedia('(max-width: 800px)').matches) showPanel()
  else nextTick(() => document.querySelector('.choices button[aria-pressed="true"]')?.focus())
}
const result = computed(() => stage.value === null ? null : scenarios[stage.value])
function chooseStage(index) {
  autoplay.value = false
  scenario.value = index
  stage.value = index
  answer.value = null
  showPanel()
  window.ym?.(metrika, 'reachGoal', 'main3_diagnostic_start', { stage: index })
}
function chooseAnswer(index) {
  answer.value = index
  showPanel()
  window.ym?.(metrika, 'reachGoal', 'main3_diagnostic_result', { stage: stage.value, answer: index })
}
const diagnosisUrl = computed(() => {
  if (!result.value || answer.value === null) return ''
  return 'https://t.me/artemselifanov?text=' + encodeURIComponent([
    'Артём, хочу обсудить результат диагностики.',
    result.value.title + '. ' + result.value.options[answer.value] + '.',
    'Что проверить: ' + result.value.tips[answer.value],
    'Мой бизнес и сайт — '
  ].join('\n'))
})
const month = [
  ['Аудит', 'Проверяю рекламу, сайт и путь заявки до менеджера.', 'Показываете обращения и даёте доступ к статистике.', 'Список проблем и приоритетов'],
  ['Подготовка', 'Готовлю предложение, контент для одной площадки и сценарий страницы или бота.', 'Уточняете детали продукта и согласуете материалы.', 'План публикаций и сценарий заявки'],
  ['Запуск', 'Настраиваю рекламу и проверяю доставку тестовых заявок.', 'Выделяете рекламный бюджет и назначаете менеджера.', 'Работающая связка от объявления до менеджера'],
  ['Разбор', 'Сопоставляю расходы и обращения с результатами продаж.', 'Сообщаете, какие заявки дошли до договора.', 'Решение о бюджете и план следующего месяца']
]
const services = [
  ['Создание сайтов', 'от 50 000 ₽', 'sozdanie-sajtov', 'site', 'Лендинг, корпоративный сайт или интернет-магазин.'],
  ['Реклама в Яндекс Директе', 'от 40 000 ₽', 'internet-reklama', 'target', 'Реклама в поиске Яндекса и на сайтах рекламной сети.'],
  ['Таргетированная реклама ВКонтакте', 'от 40 000 ₽', 'vk-advertising', 'vk', 'Привлекаем аудиторию в сообщество или на сайт.'],
  ['Контент-маркетинг и соцсети', 'от 60 000 ₽', 'kontent-marketing-i-socseti', 'post', 'Контент-план, тексты и графика для ваших соцсетей.'],
  ['SEO-продвижение', 'от 50 000 ₽', 'seo-prodvizhenie', 'search', 'Продвижение сайта по запросам покупателей.'],
  ['Автоматизация и чат-боты', 'от 50 000 ₽', 'avtomatizaciya-i-chat-boty', 'chat', 'Консультации, запись и передача заявок менеджеру.']
]
const steps = [
  ['Знакомство', 'Определяем, какие обращения вы считаете целевыми и какую задачу решаем первой.'],
  ['Анализ', 'Смотрим рекламу, сайт и обработку заявок. Составляем список мест, где уходят клиенты.'],
  ['План', 'Согласуем работы, бюджет, сроки и показатели. Фиксируем договорённости в договоре.'],
  ['Запуск', 'Запускаем продвижение. Каждую неделю сверяем результаты и решаем, что изменить.']
]
const questions = [
  ['Сколько денег нужно заложить на рекламу?', 'Бюджет зависит от региона, конкуренции и цели. Рассчитаем его до запуска. Рекламные площадки вы оплачиваете отдельно от моей работы.'],
  ['Когда начнутся работы?', 'Сначала обсудим проект и доступы. Даты запуска рекламы, сайта или бота зафиксируем в плане до начала работ.'],
  ['Можно начать с одной услуги?', 'Да. Можно заказать сайт, продвижение одной площадки или настройку рекламы отдельно.'],
  ['Что будет зафиксировано в договоре?', 'Согласуем объём работ, сроки, стоимость, порядок отчётности и ответственность сторон.']
]
const metrika = Number(useRuntimeConfig().public.yandexMetrikaId)
function track(event) {
  const link = event.target.closest('a,summary')
  if (!link || !metrika) return
  const channel = link.hostname === 't.me' ? 'telegram' : link.hostname === 'max.ru' ? 'max' : ''
  const section = link.closest('section[id],header,footer')
  if (link.closest('.profiles')) return
  const placement = section?.id || section?.tagName.toLowerCase() || 'menu'
  if (channel) window.ym?.(metrika, 'reachGoal', 'main3_contact_click', { channel, placement })
  if (link.tagName === 'SUMMARY' && !link.parentElement.open) window.ym?.(metrika, 'reachGoal', 'main3_expand', { placement })
}
</script>

<template>
  <div id="top" class="preview" @click="track">
    <SiteHeader home :sections="sections">
      <template #compact-action>
        <a class="header-contact" href="#contacts">Обсудить <ArrowUpRight :size="15" /></a>
      </template>
      <template #menu-links="{ links }">
        <div class="more-links">
          <NuxtLink v-for="link in links" :key="link.href" :to="link.href">{{ link.label }}</NuxtLink>
        </div>
      </template>
    </SiteHeader>
    <main>
      <section id="offer" class="intro">
        <div class="pitch">
          <h1>Привлекаю клиентов через контент, <span class="ink-mark">сайты и SEO<svg viewBox="0 0 480 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17 Q 180 -3 474 9 Q 257 6 46 20" /></svg></span></h1>
          <p class="lead">Объединяю посты и графику для соцсетей, разработку сайтов, SEO и рекламу в единую систему. Помогаю бизнесу меньше зависеть от платного трафика. Вместе с отделом продаж отслеживаю путь от обращения до договора.</p>
          <div class="cost"><strong>{{ price }} в месяц</strong></div>
          <small>Рекламный бюджет оплачивается отдельно</small>
          <div class="buttons">
            <a class="primary" :href="telegram('главная')">Обсудить в Telegram <ArrowUpRight /></a>
            <a :href="maxUrl">Обсудить в MAX <ArrowUpRight /></a>
          </div>
        </div>
        <a class="portrait" href="#about" aria-label="Об Артёме Селифанове">
          <img src="/main2/portrait-desk.webp" srcset="/main2/portrait-desk-768.webp 768w, /main2/portrait-desk.webp 1013w" sizes="(max-width: 700px) calc(100vw - 36px), 520px" alt="Артём Селифанов за рабочим столом" fetchpriority="high" width="1013" height="1024">
        </a>
      </section>
      <a class="strip" href="#case-detail">
        <span><b>Юридический центр</b>Карелия, 3 месяца</span>
        <span><b>25</b>лидов</span>
        <span><b>8</b>договоров</span>
        <span><b>1,2 млн ₽</b>сумма договоров</span>
        <span class="case-link">Смотреть кейс <ArrowDown /></span>
      </a>
      <section id="situations" class="block">
        <div id="diagnosis">
          <div class="diagnosis-heading">
            <h2>Где вы теряете клиентов?</h2>
            <button v-if="stage === null" class="playback" type="button" @click="autoplay = !autoplay"
              :aria-label="autoplay ? 'Остановить автоматическое переключение' : 'Включить автоматическое переключение'">
              <component :is="autoplay ? Pause : Play" :size="16" fill="currentColor" aria-hidden="true" />
              {{ autoplay ? 'Пауза' : 'Автопоказ' }}
            </button>
          </div>
          <div ref="diagnosisGrid" class="diagnostic-grid" :class="{ playing }" @focusin="autoplay = false">
            <div class="choices" role="group" aria-label="Выберите ситуацию">
              <button v-for="(item,i) in scenarios" :key="item.title" :aria-pressed="scenario === i" @click="selectSituation(i)">
                <component :is="issueIcons[i]" :size="21" aria-hidden="true" />
                <span>{{ item.title }}</span><ChevronRight :size="19" />
                <i v-if="scenario === i && stage === null" class="read-progress" aria-hidden="true" @animationend="advanceScenario" />
              </button>
            </div>
            <article v-for="(item,i) in scenarios" :key="item.title" ref="diagnosisPanels"
              class="diagnose" :class="{ selected:scenario === i, answering:stage === i }" :style="{ '--order':i }"
              :data-index="i" tabindex="-1" :aria-live="playing ? 'off' : 'polite'">
              <template v-if="stage !== i">
                <div class="card-summary">
                  <div class="card-order" aria-hidden="true">
                    <component :is="issueIcons[i]" :size="26" />
                    <span>0{{ i + 1 }} / 0{{ scenarios.length }}</span>
                  </div>
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.summary }}</p>
                </div>
                <div class="desktop-check">
                  <h3>Что проверю</h3><p>{{ item.check }}</p>
                  <h3>С чего начнём</h3><p>{{ item.decision }}</p>
                </div>
                <button class="primary" @click="chooseStage(i)">Получить рекомендацию <ArrowRight /></button>
              </template>
              <template v-else-if="answer === null">
                <small>{{ result.title }}</small>
                <h3>Что точнее описывает вашу ситуацию?</h3>
                <button class="option" v-for="(option,i) in result.options" :key="option" @click="chooseAnswer(i)">{{ option }} <ArrowRight /></button>
                <button class="back" @click="resetDiagnosis">← Назад</button>
              </template>
              <template v-else>
                <small>{{ result.title }}</small>
                <h3>{{ result.options[answer] }}</h3>
                <p>{{ result.tips[answer] }}</p>
                <div class="contact-actions">
                  <a class="primary" :href="diagnosisUrl">Обсудить в Telegram <ArrowUpRight /></a>
                  <a class="secondary" :href="maxUrl">Обсудить в MAX <ArrowUpRight /></a>
                </div>
                <div><button class="back" @click="answer = null; showPanel()">← Назад</button>
                <button class="back" @click="resetDiagnosis">Пройти заново</button></div>
              </template>
            </article>
          </div>
        </div>
      </section>
      <section id="offer-examples" class="block">
        <div class="section-head">
          <h2>УТП на примерах</h2>
          <p>Уникальное торговое предложение объясняет, почему клиенту стоит выбрать вас. Сравните две формулировки на примерах из разных отраслей.</p>
        </div>
        <OfferExamples />
      </section>
      <section class="block positioning" id="positioning">
        <div class="section-head">
          <h2>От первого знакомства до продажи</h2>
          <p>Как мастерская кухонь получает заказ? Выберите, где покупатель впервые о ней узнал.</p>
        </div>
        <div class="diagram">
        <div class="diagram-head"><span>Откуда пришёл покупатель</span><strong>{{ sourceIndex === 3 ? 'Платное привлечение' : 'Органическое привлечение' }}</strong></div>
        <div class="flow">
          <div class="sources" role="group" aria-label="Где покупатель узнал о мастерской">
            <button v-for="(item,i) in sources" :key="item.title" type="button" :aria-pressed="sourceIndex === i" @click="pickSource(i)">
              <component :is="item.icon" aria-hidden="true" />
              <strong>{{ item.title }}</strong><span>{{ item.caption }}</span>
            </button>
          </div>
          <svg class="merge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path v-for="(y,i) in [12.5,37.5,62.5,87.5]" :key="y" :d="'M0 '+y+' H30 Q50 '+y+' 50 50 H98'" :class="{lit:sourceIndex===i}" />
            <path :key="sourceIndex" class="pulse" :d="'M0 '+(12.5 + sourceIndex*25)+' H30 Q50 '+(12.5 + sourceIndex*25)+' 50 50 H98'" />
          </svg>
          <div class="route">
            <template v-for="(item,i) in pathSteps" :key="item.title">
              <span v-if="i" class="connector" :class="{lit:pathIndex>i}" aria-hidden="true"><ArrowRight :size="19" /></span>
              <button type="button" :aria-pressed="pathIndex === i+1" :class="{passed:pathIndex>i+1}" @click="pathIndex=i+1">
                <component :is="item.icon" aria-hidden="true" />
                <strong>{{ item.title }}</strong><span>{{ item.caption }}</span>
              </button>
            </template>
          </div>
          <div class="mobile-journey" role="list" aria-label="Путь клиента" aria-live="polite">
            <div v-for="(step,i) in mobileJourney" :key="step.action" role="listitem">
              <span aria-hidden="true">{{ i+1 }}</span>
              <div>
                <h3>{{ step.action }}</h3>
                <p>{{ step.story }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="walk">
          <div aria-live="polite" :key="activePoint.title"><h3>{{ activePoint.title }}</h3><p>{{ activePoint.example }}</p></div>
          <button type="button" class="primary" @click="advancePath">{{ pathSteps[pathIndex]?.title || 'К началу' }} →</button>
        </div>
        </div>
        <details><summary>Как применить это к мастерской кухонь?</summary>
          <p>Вместо «Мебель на заказ» покажите, что получит человек. Например, «Пришлите план кухни и размеры техники. Покажем две планировки и объясним разницу в цене». Подкрепите это фотографиями и сметой похожего проекта.</p>
        </details>
        <details><summary>Как подготовить сайт для поиска и ИИ?</summary>
          <p>Связываем страницы услуг с кейсами и ответами на вопросы. Указываем регион, задачи и подтверждённые результаты. Проверяем, в каких ответах появляются ссылки на компанию и какие переходы приводят к обращениям.</p>
        </details>
      </section>
      <section id="case-detail" class="block">
        <div id="case-story">
        <div class="section-head">
          <h2>Как юридический центр заключил 8 договоров <em>на 1,2 млн ₽</em></h2>
          <p>За три месяца мы перестроили продвижение юридического центра в Карелии. До этого сообщество ВКонтакте получило около тысячи переходов и ни одной заявки. Ответа менеджера клиенты ждали от 12 до 48 часов.</p>
        </div>
        <div class="case-view">
          <div class="channels" role="group" aria-label="Материалы кейса">
            <button v-for="(view,i) in caseViews" :key="view.label" :aria-pressed="selectedView === i" @click="selectedView=i">{{ view.label }}</button>
          </div>
          <MobileRail v-model="selectedView" label="Материалы кейса" :count="caseViews.length">
            <div v-for="(view,i) in caseViews" :key="view.label" class="case-panel" :class="{ chosen: selectedView === i }">
              <div class="case-copy">
                <strong>{{ view.label }}</strong>
                <h3>{{ view.title }}</h3>
                <p>{{ view.description }}</p>
                <button class="enlarge" @click="showScreenshot(i)"><Maximize2 :size="17" /> Увеличить скриншот</button>
              </div>
              <button class="case-image" :aria-label="'Увеличить — ' + view.alt" @click="showScreenshot(i)">
                <img :src="view.image" :alt="view.alt" loading="lazy" width="1200" :height="i ? 590 : 894">
              </button>
            </div>
          </MobileRail>
        </div>
        <dialog ref="lightbox" :aria-label="caseView.alt" @click.self="lightbox.close()">
          <button aria-label="Закрыть" autofocus @click="lightbox.close()"><X /></button>
          <img :src="caseView.image" :alt="caseView.alt" loading="lazy">
        </dialog>
        <h3>ВКонтакте за три месяца</h3>
        <div class="vk-flow">
          <div><b>40 000</b><span>показов коммерческого контента</span></div>
          <div><b>3 500</b><span>посещений страницы сообщества</span></div>
          <div><b>150+</b><span>обращений в личные сообщения</span></div>
        </div>
        <div class="sales">
          <div class="conversion">
            <b>32%</b>
            <div class="lead-chart" aria-hidden="true"><i v-for="i in 25" :key="i" :class="{ won:i <= 8 }"></i></div>
          </div>
          <div>
            <h3>8 договоров из 25 лидов</h3>
            <p>В расчёт конверсии вошли 25 лидов по всему проекту за три месяца. Во ВКонтакте мы отдельно считали все обращения в личные сообщения.</p>
            <div class="contact-actions">
              <a class="primary" :href="telegram('кейс юридического центра')">Обсудить в Telegram <ArrowUpRight /></a>
              <a class="secondary" :href="maxUrl">Обсудить в MAX <ArrowUpRight /></a>
            </div>
          </div>
        </div>
        </div>
      </section>
      <section id="services" class="block">
        <div class="plan">
          <div>
            <h2>Комплексный маркетинг</h2>
            <strong>{{ price }} <span>в месяц</span></strong>
            <small>Рекламный бюджет отдельно</small>
            <div class="contact-actions plan-contacts">
              <a class="primary" :href="telegram('комплексный маркетинг')">Обсудить в Telegram <ArrowUpRight /></a>
              <a class="secondary" :href="maxUrl">Обсудить в MAX <ArrowUpRight /></a>
            </div>
            <a class="estimate-link" href="#economics">Рассчитать окупаемость <ArrowDown :size="16" /></a>
          </div>
          <ul>
            <li v-for="item in ['Позиционирование и план продвижения', 'Контент и ведение одной площадки', 'Настройка и ведение рекламы', 'Доработка посадочной страницы или бота', 'Аудит обработки заявок и еженедельный отчёт']" :key="item"><Check />{{ item }}</li>
          </ul>
        </div>
        <h3 class="month-title">Пример первого месяца</h3>
        <div class="month" role="group" aria-label="План по неделям">
          <button v-for="([name],i) in month" :key="name" :aria-pressed="week === i" @click="week=i">
            <small>Неделя {{ i+1 }}</small>{{ name }}
          </button>
        </div>
        <MobileRail v-model="week" label="План по неделям" :count="month.length">
          <div v-for="([title, work, client, outcome], i) in month" :key="title" class="week" :class="{ chosen: week === i }">
            <h4><span>Неделя {{ i + 1 }}</span>{{ title }}</h4>
            <div><b>Моя работа</b>{{ work }}</div>
            <div><b>С вашей стороны</b>{{ client }}</div>
            <div><b>Результат</b>{{ outcome }}</div>
          </div>
        </MobileRail>
        <details><summary>Как выглядит отчёт по проекту</summary>
        <div class="report">
          <h3>Отчёт за три месяца работы с юридическим центром</h3>
          <p>Общая сумма договоров — 1,2 млн ₽. Конверсия в договор — 32%. Эти цифры относятся ко всему проекту. Для оценки отдельной рекламной площадки потребуются расходы и договоры по каждому источнику.</p>
          <p><b>Что проверить дальше</b> — сколько времени проходит от уведомления бота до первого ответа менеджера. Для этого сопоставим время двух сообщений по каждой заявке.</p>
        </div>
        </details>
        <NuxtLink class="row-link" to="/services/kompleksnyj-marketing/">Подробнее о комплексном маркетинге <ArrowUpRight /></NuxtLink>
      </section>
      <section id="economics" class="block">
        <BreakEven />
      </section>
      <section id="calculator" class="block">
        <div class="services-heading">
          <h2><NuxtLink to="/services/">Отдельные услуги</NuxtLink></h2>
          <NuxtLink class="catalog-link" to="/services/">Все услуги <ArrowUpRight :size="18" /></NuxtLink>
        </div>
        <MobileRail label="Отдельные услуги" :count="services.length">
          <NuxtLink v-for="[name, cost, slug, art, summary] in services" :key="slug" class="row-link service-link" :to="'/services/' + slug + '/'">
            <ServiceArtwork class="service-art" :kind="art" />
            <strong>{{ name }}</strong>
            <p>{{ summary }}</p>
            <span>{{ cost }} <ArrowUpRight :size="19" aria-hidden="true" /></span>
          </NuxtLink>
        </MobileRail>
        <details class="budget"><summary>Рассчитать бюджет самостоятельно</summary>
          <a class="package" :href="telegram('пакет в калькуляторе')">Комплексный маркетинг · {{ price }}/мес ↗</a>
          <p>Одна площадка, реклама, доработка сайта или бота, аудит продаж и еженедельная аналитика. Рекламный бюджет отдельно.</p>
          <ServiceCalculator />
        </details>
      </section>
      <section id="about" class="block bio">
        <img src="/main2/speaking-moy-biznes.webp" alt="Артём Селифанов проводит занятие для предпринимателей" width="1200" height="800" loading="lazy">
        <div><h2>Артём Селифанов</h2>
          <p>Шесть лет я руководил Центром поддержки предпринимательства Республики Карелия. Сегодня работаю с компаниями как независимый маркетолог. Лично разбираю задачу, планирую продвижение и обсуждаю результаты с собственником.</p>
          <div class="experience">
            <span><b>55 000+</b>подписчиков на 8 площадках</span>
            <span><b>2,5 млн+</b>охват во ВКонтакте</span>
            <span><b>200+</b>обучений и мероприятий</span>
            <span><b>40+</b>бизнес-миссий</span>
          </div>
          <nav class="profiles" aria-label="Профили Артёма">
            <a v-for="profile in profiles" :key="profile.title" :href="profile.href" target="_blank" rel="noopener noreferrer">
              <Icon v-if="profile.icon" :name="profile.icon" size="18" />{{ profile.title }}<ArrowUpRight v-if="!profile.icon" :size="15" />
            </a>
          </nav>
        </div>
      </section>
      <section id="process" class="block">
        <h2>Как начнём работу</h2>
        <div class="process-steps">
          <MobileRail label="Как начнём работу" :count="steps.length">
            <article v-for="([title, description],i) in steps" :key="title" class="process-step">
              <span aria-hidden="true">0{{ i+1 }}</span>
              <h3>{{ title }}</h3>{{ description }}
            </article>
          </MobileRail>
        </div>
        <div id="faq"><h3>Частые вопросы</h3><details v-for="[q, a] in questions" :key="q"><summary>{{ q }}</summary><p>{{ a }}</p></details></div>
      </section>
      <ContactForm id="contacts" telegram-url="https://t.me/artemselifanov" :max-url="maxUrl" />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
@media(prefers-reduced-motion:reduce) {
  :global(html.main3-scroll) { scroll-behavior:auto }
}
.preview {
  --ink: #141412;
  --line: #deded9;
  --muted: #64645f;
  --paper: #f5f5f2;
  --accent: #d44100;
  --highlight-orange: var(--accent);
  background: white;
  color: var(--ink);
  font: 16px/1.53 Manrope, Arial, sans-serif;
}
.section-head { display:grid; grid-template-columns:1.35fr 1fr; gap:5%; align-items:end; margin-bottom:30px }
.section-head h2,.section-head p { margin:0 }
.section-head p { color:#454541; font-size:clamp(16px,1.3vw,18px); text-wrap:pretty }
.ink-mark { display:inline-block; position:relative }
.ink-mark svg { position:absolute; bottom:-.23em; width:100%; height:.27em; fill:var(--accent); left:0 }
main { width: min(1180px, 100% - 48px); margin: auto; }
main :is(section, [id], .diagnose, .choices button) { scroll-margin-top: 92px; }
.block { padding: clamp(52px, 5vw, 80px) 0; border-top: 1px solid var(--line); }
h1,h2,h3 { font-weight: 800; line-height: 1.04; letter-spacing: -.055em; text-wrap: balance; }
h1 { font-size: clamp(46px, 5.55vw, 78px); line-height: 1; letter-spacing: -.062em; text-wrap:wrap; }
h2 { font-size: clamp(38px, 4vw, 56px); max-width: 930px; margin-bottom: 30px; }
h3 { font-size: 24px; letter-spacing: -.04em; margin-bottom: 12px; line-height: 1.17; }
em { color: var(--accent); font-style: normal; }
p { max-width: 66ch; margin: 14px 0; }
small { display: block; color: var(--muted); font-size: 14px; }
.lead { font-size: 18px; max-width: 760px; margin: 20px 0 26px; }
button,summary { cursor: pointer; }
svg { flex: none; }
main :focus-visible { outline: 3px solid #ec6c2e; outline-offset: 3px; }
.buttons, .cost, .primary, .buttons a, .package, .walk button, .case-link { display: inline-flex; align-items:center; gap: 10px; }
.buttons { flex-wrap: wrap; margin-top: 24px; }
.contact-actions { display:flex; flex-wrap:wrap; gap:10px; align-items:center }
.contact-actions .primary { margin:0 }
.secondary { display:inline-flex; align-items:center; justify-content:center; gap:8px; border:1px solid #b9b9b4; border-radius:40px; padding:14px 21px; font-size:15px; font-weight:700; line-height:1.35 }
.secondary svg { width:18px; height:18px }
.secondary:hover { background:var(--ink); color:white; border-color:var(--ink) }
.plan-contacts { margin-top:22px }
.buttons a, .primary, .walk button, .package { border: 1px solid #b9b9b4; padding: 14px 21px; border-radius: 40px; font-size: 15px; font-weight: 700; justify-content: center; line-height: 1.35; }
.primary,.buttons .primary { color:white; background:var(--ink); border-color:var(--ink); }
.primary svg,.buttons svg,.walk button svg { width: 18px; height: 18px; }
.buttons a:hover,.package:hover { border-color:var(--ink); }
.primary:hover,.buttons .primary:hover { color:white; background:var(--accent); border-color:var(--accent); }
.intro { display:grid; grid-template-columns: 1.6fr 1fr; gap: 4%; align-items:center; padding: 40px 0; }
.intro .lead { margin-top:clamp(32px,3vw,44px); max-width: 550px; color: #454541; }
.cost { font-size: 14px; font-weight: 700; color:var(--accent); gap:5px; }
.cost strong { font-size: 22px; letter-spacing:-.04em; margin-right:12px; color:var(--ink); }
.intro .portrait { display:block; border-radius:12px; overflow:hidden; background:#ddd; }
.intro img { display:block; width:100%; height:clamp(460px,38vw,520px); object-fit:cover; object-position:50% 30%; }
.strip { display:grid; grid-template-columns:1.55fr .72fr .9fr 1.2fr auto; align-items:center; border-block:1px solid var(--ink); padding:25px 0; }
.strip > span { font-size:14px; padding:0 22px; border-left:1px solid var(--line); }
.strip span:first-child { padding-left:0; border:0; }
.strip b { display:block; font-size:clamp(32px,3.2vw,46px); letter-spacing:-.05em; line-height:1.23; }
.strip span:first-child b { font-size:20px; margin-bottom:6px; }
.strip span:nth-child(4) b { color:var(--accent) }
.strip .case-link { background:var(--paper); color:var(--ink); font-weight:700; padding:12px 16px; border:0; border-radius:28px; }
.case-link svg { width:17px; }
.strip:hover .case-link { background:var(--accent); color:white; }
#situations { border:0; }
.diagnostic-grid,.bio { display:grid; grid-template-columns: 1fr 1fr; gap:32px; }
.diagnostic-grid { grid-template-columns: .9fr 1.1fr; }
.choices { display:grid; align-content:start; }
.choices button,.option,.row-link,summary { display:flex; align-items:center; justify-content:space-between; gap:12px; font-weight:700; text-align:left; padding:18px 0; border-top:1px solid var(--line); }
.choices button span { flex:1 }
.choices button { font-size:18px; letter-spacing:-.025em; }
.choices button:last-child { border-bottom:1px solid var(--line); }
.choices button[aria-pressed=true],.choices button:hover,.option:hover,.row-link:hover,summary:hover,.back:hover { color:var(--accent); }
.choices button[aria-pressed=true] svg:last-of-type { background:var(--accent); color:white; border-radius:50%; padding:3px; width:25px; height:25px; }
.diagnose,.report { border-radius:18px; padding:clamp(22px,3vw,40px); background:var(--paper); }
.diagnose:focus { outline:none; }
.card-summary,.playback { display:none; }
@media(min-width:801px) {
  .diagnosis-heading { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:30px }
  .diagnosis-heading h2 { margin:0 }
  .playback { display:inline-flex; align-items:center; justify-content:center; gap:8px; flex:none; border-radius:30px; background:var(--paper); font-size:14px; font-weight:700; padding:0 16px; height:44px }
  .playback:hover { color:var(--accent) }
  /* The tallest answer reserves the space, so switching never moves the next section. */
  .diagnose { grid-area:1 / 2; display:flex; flex-direction:column; align-items:flex-start }
  .diagnose:not(.selected) { visibility:hidden; pointer-events:none }
  .diagnose .primary { margin-top:auto }
  .choices button { position:relative }
  .read-progress { position:absolute; bottom:-1px; left:0; right:0; z-index:1; height:2px; background:var(--accent); transform-origin:left; animation:read-time 5s linear both paused }
  .playing .read-progress { animation-play-state:running }
  @media(hover:hover) { .playing:hover .read-progress { animation-play-state:paused } }
}
@keyframes read-time { from { transform:scaleX(0) } to { transform:scaleX(1) } }
.diagnose small { margin-bottom:18px; }
.diagnose p { margin:0 0 20px; }
.option { width:100%; }
.back { margin:16px 18px 0 0; font-size:14px; font-weight:700; padding:6px 0; }
summary { font-size:18px; letter-spacing:-.025em; }
summary::-webkit-details-marker { display:none; }
summary::after { content:'+'; font-size:24px; line-height:1; font-weight:500; }
details[open] > summary::after { content:'−'; }
details p { margin:0 0 24px; }
.week { display:grid; grid-template-columns:repeat(3,1fr); gap:26px; padding:24px 0; }
.vk-flow { display:grid; grid-template-columns:repeat(3,1fr); margin:20px 0 32px; border-radius:16px; background:var(--paper); padding:26px 0; }
.vk-flow div { padding:0 clamp(18px,2.4vw,32px); }
.vk-flow div + div { border-left:1px solid var(--line); }
.vk-flow b { display:block; font-size:clamp(34px,3.8vw,54px); line-height:1.2; margin-bottom:6px; letter-spacing:-.055em; white-space:nowrap; color:var(--accent); }
.sales { display:grid; grid-template-columns:1fr 1fr; gap:6%; align-items:center; padding-top:12px }
.conversion { display:flex; align-items:center; gap:8% }
.conversion b { font-size:clamp(78px,9vw,132px); font-weight:800; letter-spacing:-.075em; line-height:1 }
.lead-chart { display:grid; grid-template-columns:repeat(5,1fr); gap:5px; width:32%; max-width:162px }
.lead-chart i { aspect-ratio:1; border-radius:50%; background:var(--line) }
.lead-chart .won { background:var(--accent) }
.sales p { margin:0 0 20px; }
.diagram { border-radius:20px; background:var(--ink); color:white; padding:32px; margin:26px 0; }
.mobile-journey { display:none }
.flow,.route,.sources { display:grid; align-items:center; }
.flow { grid-template-columns:22% 8% 70%; }
.sources { gap:10px; }
.route { grid-template-columns:repeat(3,minmax(0,1fr) auto) minmax(0,1fr); gap:6px; }
.flow button { display:grid; justify-items:start; gap:4px; text-align:left; border:1px solid #484846; padding:16px; border-radius:12px; background:#232321; }
.sources button { grid-template-columns:auto 1fr; column-gap:12px; align-items:center; }
.sources svg { grid-row:span 2; }
.route button { min-height:172px; align-content:start; padding:20px 12px; }
.route button svg { margin-bottom:16px; }
.flow button:hover,.flow button.passed { border-color:#ff793f; }
.flow button[aria-pressed=true] { background:var(--accent); border-color:var(--accent); }
.flow strong { font-size:clamp(16px,1.33vw,19px); letter-spacing:-.04em; }
.flow span { font-size:13px; color:#dededb; }
.flow button[aria-pressed=true] span { color:white; }
.merge { width:100%; height:100%; overflow:visible; }
.merge path { fill:none; stroke:#555; stroke-width:2; vector-effect:non-scaling-stroke; }
.merge path.lit { stroke:#ff793f; }
.connector { color:#aaa; }
.connector.lit svg { color:#ff793f; }
.walk { display:flex; align-items:center; justify-content:space-between; gap:20px; border-top:1px solid #484846; margin-top:28px; padding-top:24px; }
.walk p { margin:0; max-width:68ch; color:#dededb; }
.walk button { background:white; color:var(--ink); white-space:nowrap; }
.walk button:hover { background:#ffdfcd; }
.plan { display:grid; grid-template-columns:1fr 1fr; align-items:center; gap:32px; }
.plan strong { font-size:34px; display:block; letter-spacing:-.05em; }
.plan strong span { font-size:18px; letter-spacing:-.025em; }
.plan > div { min-width:0 }
.plan .plan-contacts { display:flex; flex-direction:row; flex-wrap:wrap; align-items:stretch; gap:10px; margin:22px 0 0 }
.plan .plan-contacts a { display:inline-flex; align-items:center; justify-content:center; gap:8px; margin:0; min-height:48px; padding:12px 20px; font-size:15px; line-height:1.35; white-space:nowrap }
.plan .plan-contacts svg { width:18px; height:18px; flex:none }
@media(max-width:600px) {
  .plan .plan-contacts { gap:8px }
  .plan .plan-contacts a { flex:1 1 155px; padding:12px 10px; font-size:14px }
}
.estimate-link { display:flex; width:fit-content; align-items:center; gap:6px; font-size:15px; font-weight:700; color:var(--accent); margin:16px 0 0; }
.estimate-link:hover { text-decoration:underline }
.plan ul { background:var(--paper); padding:18px 28px; border-radius:18px; }
.plan li { padding:14px 0; display:flex; align-items:center; gap:12px; font-weight:650; }
.plan li+li { border-top:1px solid var(--line); }
.plan li svg { color:var(--accent); width:20px; }
.month-title { margin:44px 0 22px; }
.month,.process-steps { display:grid; grid-template-columns:repeat(4,1fr); }
.month button { text-align:left; border-top:3px solid var(--line); padding:16px 0; font-size:20px; font-weight:750; letter-spacing:-.035em; }
.month button[aria-pressed=true],.month button:hover { color:var(--accent); border-color:var(--accent); }
.week { border-radius:12px; padding:22px; background:var(--paper); margin-bottom:24px; }
.week b { display:block; margin-bottom:6px; }
.row-link { font-size:20px; letter-spacing:-.03em; }
.row-link span { font-size:16px; white-space:nowrap; }
.services-heading { display:flex; align-items:baseline; justify-content:space-between; gap:18px; margin-bottom:22px; flex-wrap:wrap }
.services-heading h2 { margin:0 }
.services-heading a:hover { color:var(--accent) }
.catalog-link { display:inline-flex; align-items:center; gap:7px; font-size:15px; font-weight:700; color:var(--accent); min-height:44px }
.service-link .service-art,.service-link p { display:none }
.service-link { padding:20px 14px; border-radius:8px; min-height:64px }
.service-link:last-of-type { border-bottom:1px solid var(--line) }
.service-link span { display:inline-flex; align-items:center; gap:14px }
.service-link:hover,.service-link:focus-visible { background:var(--paper); color:var(--accent) }
@media(max-width:520px) {
  .service-link { padding:16px 8px; gap:8px; font-size:15px }
  .service-link strong { max-width:60%; text-wrap:pretty; line-height:1.35 }
  .service-link span { gap:5px; font-size:12px }
  .service-link svg { width:16px; height:16px }
}
.budget > summary { color:var(--accent); }
.budget .package { margin-bottom:14px; }
.bio { grid-template-columns:1fr 1fr; align-items:center; gap:5%; }
.bio img { width:100%; height:auto; aspect-ratio:1.15; object-fit:cover; object-position:95% center; border-radius:18px; }
.process-steps { margin:32px 0 60px; }
.process-step { padding-right:22px; text-wrap:pretty }
.process-step span { display:block; font-size:clamp(36px,4vw,60px); line-height:1; font-weight:800; color:var(--accent); letter-spacing:-.05em; margin-bottom:38px; position:relative }
.process-step span::before,.process-step span::after { content:''; position:absolute; bottom:-20px; left:0; height:1px; width:calc(100% + 22px); background:var(--line) }
.process-step span::after { width:10px; height:10px; bottom:-24px; border-radius:50%; background:var(--accent) }
#faq { display:grid; grid-template-columns:1fr 1.6fr; gap:0 6% }
#faq h3 { font-size:clamp(30px,3vw,42px); }
#faq details { grid-column:2 }
@media(prefers-reduced-motion:no-preference) {
  button,a,summary,.case-link { transition:color .18s,background-color .18s,border-color .18s,transform .15s ease-out; }
}
@media(max-width:1050px) {
  .strip { padding:22px 0; }
  .intro .buttons a { padding-inline:12px; font-size:14px; }
  .strip > span { padding:0 12px; }
  .strip b { font-size:26px; }
  .flow { grid-template-columns:1fr; }
  .sources { grid-template-columns:repeat(4,minmax(0,1fr)); }
  .flow button { display:flex; flex-direction:column; align-items:center; text-align:center; padding:16px 6px; gap:6px; min-height:0; }
  .route button svg { margin:0; }
  .merge { display:none; }
  .route { margin-top:36px; position:relative; }
  .route:before { content:'↓'; position:absolute; top:-34px; left:49%; color:#ff793f; }
}
@media(max-width:800px) {
  .preview { --mobile-title:clamp(26px,6.8vw,36px) }
  main { width:calc(100% - 36px); }
  .section-head,.sales { grid-template-columns:1fr; gap:20px }
  .section-head { margin-bottom:18px }
  .conversion { justify-content:start; }
  .lead-chart { max-width:110px; gap:3px }
  #faq { display:block }
  .intro,.bio,.plan,.week { grid-template-columns:1fr; gap:22px; }
  .intro { padding:24px 0; }
  .intro .portrait { width:min(100%,520px); margin-inline:auto; }
  h1 { font-size:clamp(32px,8.5vw,48px); line-height:1.04 }
  h2 { font-size:var(--mobile-title); line-height:1.12; letter-spacing:-.04em; margin-bottom:22px }
  h3 { font-size:22px; line-height:1.2; letter-spacing:-.03em }
  .cost { min-height:44px }
  .estimate-link,.profiles a,.enlarge { min-height:44px }
  .profiles { gap:2px 16px }
  .case-view h3 { font-size:24px; line-height:1.16; margin-top:20px }
  .channels button { min-height:44px }
  .month button { min-height:66px }
  .plan strong { font-size:30px }
  .experience { margin-block:18px; padding-block:16px }
  .experience b { font-size:28px }
  .preview :deep(.calc-head h2) { font-size:var(--mobile-title); line-height:1.12 }
  .preview :deep(.calc-copy),.preview :deep(.calc-reset) { min-height:44px }
  .preview :deep(.chip) { min-height:44px }
  .preview :deep(.range-row input) { min-height:44px }
  .preview :deep(.calc-result) { min-width:0 }
  .preview :deep(.footer-column a),.preview :deep(.footer-row),.preview :deep(.footer-bottom a) { min-height:44px; display:flex; align-items:center; font-size:13px }
  :global(html.main3-scroll .cookie-banner) { background:#fff; color:#141412; border-top:1px solid #deded9; padding:16px 16px max(16px,env(safe-area-inset-bottom)); max-height:50dvh; overflow-y:auto; box-shadow:none; backdrop-filter:none }
  :global(html.main3-scroll .cookie-banner .cookie-inner) { padding:0 }
  :global(html.main3-scroll .cookie-banner p) { color:#454541; font-size:13px; line-height:1.45 }
  :global(html.main3-scroll .cookie-banner p a) { color:#b63800 }
  :global(html.main3-scroll .cookie-banner .cookie-accept) { background:#141412; color:white; border-radius:24px; min-height:44px; padding:10px 20px }
  :global(html.main3-scroll:has(.site-menu)) { overflow:hidden }
  .intro img { height:clamp(310px,92vw,490px); object-position:50% 16%; }
  .intro .lead { margin:24px 0 14px; font-size:16px; }
  .cost strong { font-size:18px; }
  .cost { flex-wrap:wrap; }
  .strip { grid-template-columns: .75fr 1fr 1.45fr; gap:18px 8px; }
  .strip span:first-child,.strip .case-link { grid-column:1/-1; }
  .strip > span { padding:0; border:0; }
  .strip span:not(:first-child) b { font-size:clamp(21px,5.9vw,28px); white-space:nowrap; }
  .strip > span { font-size:12px; }
  .strip .case-link { justify-content:center; }
  .choices,.desktop-check { display:none }
  .diagnostic-grid { display:block }
  .diagnose {
    display:flex; flex-direction:column; align-items:stretch; padding:clamp(20px,5.6vw,32px);
    border-radius:20px; min-height:clamp(334px,94vw,388px); border:1px solid var(--line);
    background:var(--paper); margin-top:14px; isolation:isolate
  }
  .diagnose:nth-of-type(even) { background:var(--ink); color:white; border-color:var(--ink); --muted:#ccc; --line:#474745 }
  .diagnose:nth-of-type(even) .primary { color:var(--ink); background:white; border-color:white }
  .diagnose:nth-of-type(even) :is(.back,.option):hover { color:#ff9567 }
  .diagnose .primary { margin-top:auto; min-height:46px; width:100%; padding-inline:10px }
  .diagnose .contact-actions { margin-top:auto; flex-direction:column; align-items:stretch }
  .diagnose .contact-actions .primary { margin-top:0 }
  .diagnose:nth-of-type(even) .secondary { border-color:#777773; color:white }
  .contact-actions .secondary { min-height:46px }
  .diagnose .option svg { width:18px }
  .diagnose .option { font-size:15px; line-height:1.35; padding:14px 0 }
  .diagnose .back { margin:6px 12px 0 0; min-height:44px; align-self:flex-start }
  .diagnose p { font-size:clamp(15px,4.1vw,17px); line-height:1.46; text-wrap:pretty }
  .card-summary { display:block }
  .card-order { display:flex; align-items:center; justify-content:space-between; margin-bottom:22px; color:var(--muted); font-size:14px; font-weight:700; font-variant-numeric:tabular-nums }
  .card-order svg { color:var(--accent) }
  .diagnose:nth-of-type(even) .card-order svg { color:#ff8047 }
  .card-summary h3 { font-size:clamp(22px,6vw,27px); text-wrap:pretty; line-height:1.15; margin-bottom:14px }
  .diagnose:has(:focus-visible) { z-index:8 }
  #diagnosis h2 { margin-bottom:22px }
  .vk-flow { grid-template-columns:1fr; padding:3px clamp(14px,4.6vw,24px); margin:14px 0 20px; }
  .vk-flow div { display:grid; grid-template-columns:clamp(90px,27vw,140px) 1fr; align-items:center; gap:12px; padding:15px 0; }
  .vk-flow div + div { border-left:0; border-top:1px solid var(--line); }
  .vk-flow b { margin:0; font-size:clamp(26px,7.6vw,40px); }
  .vk-flow span { font-size:clamp(13px,3.6vw,16px); line-height:1.35; text-wrap:pretty; }
  .diagram { padding:clamp(16px,5vw,26px); margin:22px 0 }
  .route,.walk { display:none }
  .sources { gap:8px; grid-template-columns:repeat(2,minmax(0,1fr)) }
  .sources button { flex-direction:row; min-height:48px; align-items:center; justify-content:center; padding:10px 4px; gap:7px }
  .sources svg { width:18px; height:18px }
  .sources strong { font-size:clamp(14px,3.8vw,16px); letter-spacing:-.02em }
  .sources button span { display:none }
  .mobile-journey { display:block; margin-top:26px }
  .mobile-journey > div { position:relative; display:grid; grid-template-columns:30px 1fr; gap:12px; padding-bottom:22px }
  .mobile-journey > div:last-child { padding-bottom:0 }
  .mobile-journey > div:not(:last-child)::before { content:''; position:absolute; top:32px; left:14px; bottom:2px; width:1px; background:#666661 }
  .mobile-journey span { display:grid; place-items:center; border-radius:50%; font-size:14px; font-weight:750; height:30px; border:1px solid #878782; color:white }
  .mobile-journey > div:first-child span,.mobile-journey > div:nth-child(4) span { color:var(--ink); background:#ff8047; border-color:#ff8047 }
  .mobile-journey h3 { margin:3px 0 6px; font-size:clamp(18px,4.8vw,22px); letter-spacing:-.025em; text-wrap:pretty }
  .mobile-journey p { color:#dededb; font-size:15px; line-height:1.45; margin:0; text-wrap:pretty }
  @media(min-width:620px) { .sources { grid-template-columns:repeat(4,minmax(0,1fr)) } }
  .plan ul { padding:8px 16px; }
  .month { grid-template-columns:repeat(2,1fr); }
  .month button { padding:10px 0; font-size:17px; }
  .row-link,summary { font-size:16px; }
  summary { min-height:52px; line-height:1.4; padding-block:13px }
  .row-link span { font-size:13px; }
  .buttons { display:flex; }
}
@media(max-width:520px) {
  .contact-actions { flex-direction:column; align-items:stretch }
  .buttons { flex-direction:column; align-items:stretch; }
  .primary,.buttons a { font-size:14px; padding:13px 14px; }
  .cost strong { margin-right:4px; }
}

@media(max-width:800px) and (min-height:640px) and (prefers-reduced-motion:no-preference) {
  :global(body:has(.preview #diagnosis)) { overflow-x:clip }
  .diagnose { position:sticky; top:min(calc(76px + var(--order) * 9px), calc(100svh - var(--card-height, 400px) - 16px)) }
  .diagnostic-grid:has(.answering) .diagnose { position:relative; top:auto }
}
.header-contact,.more-links { display:none }
@media(max-width:880px) {
  .preview :deep(.site-header) { gap:10px; padding:10px 16px; background:white; backdrop-filter:none }
  .preview :deep(.site-nav) { display:none }
  .preview :deep(.site-name) { max-width:none; font-size:clamp(11px,3.35vw,15px); letter-spacing:-.03em }
  .preview :deep(.site-menu-button) { width:44px; height:44px; font-size:26px }
  .preview :deep(.site-menu) { background:#fff; overscroll-behavior:contain; padding:12px 20px 36px }
  .preview :deep(.site-menu-backdrop) { touch-action:none }
  .preview :deep(.site-menu-head) { position:sticky; top:-12px; background:white; padding:6px 0 10px }
  .preview :deep(.site-menu-head button) { min-height:44px; padding-left:12px }
  .preview :deep(.site-menu>a strong) { font-size:17px }
  .preview :deep(.site-menu-contact a) { min-height:44px; display:flex; align-items:center }
  .header-contact { display:inline-flex; align-items:center; gap:4px; background:var(--ink); color:#fff; border-radius:30px; padding:10px 13px; font-weight:700; font-size:13px; min-height:44px; margin-left:auto }
  .more-links { display:flex; flex-wrap:wrap; gap:0 18px; border-top:1px solid var(--line); padding-top:10px }
  .more-links a { display:flex; align-items:center; min-height:44px; font-size:14px; font-weight:650 }
}
@media(max-width:360px) {
  .preview :deep(.site-header) { padding-inline:12px; gap:6px }
  .header-contact { padding-inline:10px; font-size:12px }
}
.diagram-head,.channels,.profiles,.profiles a,.enlarge { display:flex; align-items:center; gap:8px }
.diagram-head { justify-content:space-between; margin-bottom:22px; color:#ddd; font-size:14px }
.diagram-head strong { color:#ff976b; font-weight:650 }
.merge path.pulse { stroke:#ff9467; stroke-linecap:round; stroke-width:6; stroke-dasharray:1 320; stroke-dashoffset:5 }
.case-view { display:grid; grid-template-columns: .8fr 1.2fr; column-gap:5%; align-items:center; background:var(--paper); padding:clamp(22px,3vw,42px); border-radius:20px; margin:30px 0 42px }
.case-panel,.case-copy > strong { display:none }
.case-panel.chosen { display:contents }
.case-view .channels { align-self:end }
.case-copy { align-self:start }
.case-image { grid-area:1 / 2 / 3 / 3 }
.case-view h3 { margin-top:26px; font-size:clamp(24px,2.4vw,36px) }
.channels { flex-wrap:wrap }
.channels button { border:1px solid #ccc; padding:10px 16px; border-radius:30px; font-size:14px; font-weight:700 }
.channels button[aria-pressed=true] { color:white; background:var(--ink); border-color:var(--ink) }
.enlarge { padding:10px 0; color:var(--accent); font-weight:700; font-size:14px }
.case-image { display:grid; place-items:center; cursor:zoom-in; aspect-ratio:1.55; width:100%; min-width:0 }
.case-image img { display:block; max-width:100%; max-height:380px; height:auto; width:auto; border-radius:10px; outline:1px solid #0001 }
dialog { position:fixed; margin:auto; padding:0; border:0; background:transparent; max-width:96vw; max-height:96dvh }
dialog::backdrop { background:#111d }
dialog img { width:auto; height:auto; max-width:96vw; max-height:90dvh; border-radius:10px }
dialog button { position:fixed; right:14px; top:14px; border-radius:50%; background:white; padding:12px; color:#111 }
.experience { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin:22px 0; padding-block:20px; border-block:1px solid var(--line); font-size:14px }
.experience b { display:block; font-size:clamp(24px,2.3vw,36px); letter-spacing:-.055em; line-height:1.2 }
.profiles { flex-wrap:wrap; gap:10px 16px }
.profiles a { font-size:14px; font-weight:700 }
.profiles a:hover,.enlarge:hover { color:var(--accent); text-decoration:underline }
@media(prefers-reduced-motion:no-preference) {
  .pulse { animation:trace 1.8s ease-out 2 }
  .walk > div,.case-copy h3,.diagnose h3 { animation:arrive .23s ease-out }
  .connector.lit svg { animation:pass .45s ease-out }
  .primary:active,.buttons a:active { transform:scale(.98) }
  .ink-mark svg { animation:underline .5s .1s ease-out backwards }
}
@keyframes underline { from { clip-path:inset(0 100% 0 0) } to { clip-path:inset(0) } }
@keyframes trace { to { stroke-dashoffset:-240 } }
@keyframes arrive { from { opacity:0; transform:translateY(6px) } }
@keyframes pass { 50% { transform:translateX(4px) } }
@media(max-width:800px){
  .case-view { grid-template-columns:1fr; gap:16px }
  .case-image { grid-area:auto }
  .case-image { aspect-ratio:auto }
  .case-image img { max-height:320px }
  .bio img { aspect-ratio:1.6 }
  .diagram-head { display:none }
  main :is(button,a,summary) { scroll-margin-bottom:82px }
  .block { padding-block:40px }
  #faq h3 { font-size:var(--mobile-title); margin-bottom:20px }
}
@media(max-width:520px) {
  .channels button { padding:10px; font-size:13px }
}
.week h4,.week:not(.chosen) { display:none }
@media(max-width:760px) {
  .case-view { display:block; margin:20px 0 32px; padding:0; background:none }
  .case-view .channels,.case-copy .enlarge { display:none }
  .case-panel,.case-panel.chosen { display:flex; flex-direction:column; padding:18px; border-radius:16px; background:var(--paper) }
  .case-copy > strong { display:block; font-size:14px; color:var(--accent) }
  .case-copy h3 { margin:8px 0 12px; font-size:23px }
  .case-copy p { margin:0 0 18px }
  .case-panel .case-image { position:relative; margin-top:auto; align-items:end }
  .case-image::after { content:'Увеличить ↗'; position:absolute; bottom:8px; right:8px; padding:7px 12px; border-radius:18px; background:#141412; color:white; font-size:14px; font-weight:700 }
  .month { display:none }
  .month-title { margin:32px 0 16px }
  .week,.week:not(.chosen) { display:flex; flex-direction:column; gap:16px; border-radius:16px; padding:20px; margin:0; line-height:1.43 }
  .week h4 { display:flex; flex-direction:column; font-size:26px; font-weight:800; letter-spacing:-.04em }
  .week h4 span { font-size:14px; letter-spacing:0; color:var(--accent) }
  .week b { margin-bottom:3px }
  .week div:last-child { margin-top:auto; padding-top:14px; border-top:1px solid var(--line) }
  .week div:last-child b { color:var(--accent) }
  #services > details,.budget { margin-top:20px }
  .service-link,.service-link:last-of-type {
    display:flex; flex-direction:column; align-items:stretch; justify-content:flex-start;
    padding:18px; border:0; border-radius:16px; background:var(--paper); gap:10px;
  }
  .service-link .service-art { display:block; height:120px; width:100% }
  .service-link strong { max-width:none; font-size:22px; line-height:1.16 }
  .service-link p { display:block; font-size:15px; line-height:1.45; color:var(--muted); font-weight:500; margin:0 0 6px }
  .service-link span { margin-top:auto; padding-top:12px; border-top:1px solid var(--line); font-size:17px; justify-content:space-between }
  .service-link span svg { color:var(--accent); width:21px; height:21px }
  .process-steps { display:block; margin:18px 0 36px }
  .process-step { background:var(--paper); border-radius:16px; padding:20px; font-size:16px }
  .process-step span { margin-bottom:18px; font-size:32px }
  .process-step span::before,.process-step span::after { display:none }
  .process-step h3 { margin-bottom:8px; font-size:22px }
}
</style>
