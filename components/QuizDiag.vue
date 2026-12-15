<script setup>
import { computed, ref } from 'vue'

const questions = [
  {
    q: 'Откуда сейчас приходят клиенты?',
    rec: 'Точка роста: выстроить понятную воронку из контента и поиска вместо опоры только на сарафан.',
    options: [
      { t: 'Только сарафан и личные связи', score: 0 },
      { t: 'Хаотично: то сработает пост, то реклама', score: 1 },
      { t: 'Есть понятная воронка из контента и поиска', score: 2 },
    ],
  },
  {
    q: 'Что происходит с контентом после публикации?',
    rec: 'Точка роста: адаптировать контент под формат каждой площадки и сайт, а не дублировать один текст.',
    options: [
      { t: 'Выложили в одну соцсеть и забыли', score: 0 },
      { t: 'Дублируем один и тот же текст везде', score: 1 },
      { t: 'Адаптируем смыслы под формат каждой площадки и сайт', score: 2 },
    ],
  },
  {
    q: 'Понимает ли клиент за 10 секунд на сайте или в канале, почему выбрать вас?',
    rec: 'Точка роста: сформулировать чёткое позиционирование, цены и понятный следующий шаг за 10 секунд.',
    options: [
      { t: 'У нас написано «индивидуальный подход и качество»', score: 0 },
      { t: 'Есть кейсы, но оффер размыт', score: 1 },
      { t: 'Чёткое позиционирование, цены и понятный следующий шаг', score: 2 },
    ],
  },
  {
    q: 'Как часто выходят материалы?',
    rec: 'Точка роста: перейти от публикаций «по вдохновению» к редакционному плану под задачи воронки.',
    options: [
      { t: 'Когда есть вдохновение и свободное время', score: 0 },
      { t: 'Регулярно, но без привязки к продажам', score: 1 },
      { t: 'По редакционному плану, где каждый материал решает задачу воронки', score: 2 },
    ],
  },
  {
    q: 'Сколько вашего времени уходит на контроль маркетинга?',
    rec: 'Точка роста: перестать тянуть маркетинг на себе — делегировать рутину и смотреть только на метрики.',
    options: [
      { t: 'Всё делаю сам или постоянно правлю за подрядчиками', score: 0 },
      { t: 'Делегировал рутину, но стратегию тяну на себе', score: 1 },
      { t: 'Система работает автономно, я смотрю только на метрики и лиды', score: 2 },
    ],
  },
]

const step = ref(0)
const answers = ref(Array(questions.length).fill(null))
const picked = ref(-1)
const locked = ref(false)
const finished = ref(false)
const started = ref(false)

const score = computed(() => answers.value.reduce((sum, v) => sum + (v ?? 0), 0))
const progressPct = computed(() => (finished.value ? 100 : (step.value / questions.length) * 100))
const counter = computed(() => `${String(finished.value ? questions.length : step.value + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`)

const tier = computed(() => {
  if (score.value <= 3) return { status: 'НЕ НОРМ', verdict: 'не норм', cta: 'Обсудить внедрение системы (125 000 ₽/мес) →', title: 'Маркетинг работает на ручном приводе', diag: 'У вас нет единой системы: контент не греет, площадки не связаны, а заявки держатся на личном ресурсе. Чтобы не сливать бюджет и время, проще забрать маркетинг под ключ — от позиционирования и сайта до регулярных публикаций.' }
  if (score.value <= 7) return { status: 'ПОЧТИ НОРМ', verdict: 'почти норм', cta: 'Обсудить внедрение системы (125 000 ₽/мес) →', title: 'Есть база, но вы теряете половину лидов', diag: 'Контент уже выходит, но не докручена дистрибуция, упаковка или воронка на сайте. Точечная пересборка связки «сайт + соцсети + мессенджеры» позволит кратно вырасти в заявках без раздувания штата.' }
  return { status: 'НОРМ', verdict: 'норм', cta: 'Обсудить, что можно усилить →', title: 'У вас крепкая система', diag: 'База выстроена грамотно. Если хотите масштабировать охваты, выйти на новые площадки (TenChat, Дзен, MAX) или усилить органический SEO-трафик, я помогу подключить дополнительные каналы под ключ.' }
})

const weakPoints = computed(() => questions.filter((item, i) => answers.value[i] === 0).slice(0, 2).map(item => item.rec))

function track(name, params = {}) {
  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: name, ...params })
    if (typeof window.gtag === 'function') window.gtag('event', name, params)
  } catch { /* noop */ }
}

function choose(i) {
  if (locked.value || finished.value) return
  if (!started.value) { started.value = true; track('quiz_start') }
  locked.value = true
  picked.value = i
  const opt = questions[step.value].options[i]
  answers.value[step.value] = opt.score
  track('quiz_step_complete', { step: step.value + 1, question: questions[step.value].q, answer: opt.t, score: opt.score })
  setTimeout(() => {
    picked.value = -1
    locked.value = false
    if (step.value < questions.length - 1) {
      step.value += 1
    } else {
      finished.value = true
      track('quiz_complete', { verdict: tier.value.verdict, score: score.value })
    }
  }, 280)
}

function back() {
  if (locked.value) return
  if (step.value > 0) { answers.value[step.value] = null; step.value -= 1 }
}

function restart() {
  step.value = 0
  answers.value = Array(questions.length).fill(null)
  picked.value = -1
  locked.value = false
  finished.value = false
  started.value = false
}

function discuss() {
  const detail = {
    status: tier.value.status,
    verdict: tier.value.verdict,
    score: score.value,
    answers: questions.map((item, i) => {
      const pickedOpt = item.options.find(o => o.score === answers.value[i])
      return { question: item.q, answer: pickedOpt ? pickedOpt.t : null, score: answers.value[i] }
    }),
  }
  try { localStorage.setItem('quizResult', JSON.stringify(detail)) } catch { /* noop */ }
  window.dispatchEvent(new CustomEvent('quiz-result', { detail }))
  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="quiz" class="screen quiz-diag">
    <div class="quiz-grid">
      <div class="quiz-left">
        <div class="quiz-label">ЭКСПРЕСС-ДИАГНОСТИКА</div>
        <h2 class="quiz-title">ПРОВЕРЬТЕ СВОЙ МАРКЕТИНГ: НОРМ ИЛИ НЕ НОРМ.</h2>
        <p class="quiz-sub">5 вопросов о том, как устроены ваши контент и заявки. Без воды и регистрации — результат сразу на экране.</p>
        <div class="quiz-progress">
          <div class="quiz-counter">{{ counter }}</div>
          <div class="quiz-bar"><span :style="{ width: `${progressPct}%` }" /></div>
        </div>
      </div>
      <div class="quiz-right">
        <Transition name="quiz-fade" mode="out-in">
          <div v-if="!finished" :key="`q-${step}`" class="quiz-q">
            <div class="quiz-qnum">Вопрос {{ String(step + 1).padStart(2, '0') }}</div>
            <h3 class="quiz-question">{{ questions[step].q }}</h3>
            <div class="quiz-options">
              <button v-for="(opt, i) in questions[step].options" :key="opt.t" type="button" class="quiz-opt" :class="{ on: picked === i }" :disabled="locked" @click="choose(i)">{{ opt.t }}</button>
            </div>
            <button v-if="step > 0" type="button" class="quiz-back" @click="back">← Назад</button>
          </div>
          <div v-else key="result" class="quiz-result">
            <div class="quiz-stamp">{{ tier.status }}</div>
            <div class="quiz-score">Итого: {{ score }} / 10</div>
            <h3 class="quiz-verdict">{{ tier.title }}</h3>
            <p class="quiz-diag">{{ tier.diag }}</p>
            <ul v-if="weakPoints.length" class="quiz-weak">
              <li v-for="w in weakPoints" :key="w">{{ w }}</li>
            </ul>
            <div class="quiz-cta">
              <button type="button" class="quiz-main" @click="discuss">{{ tier.cta }}</button>
              <button type="button" class="quiz-again" @click="restart">Пройти заново</button>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.quiz-diag{--ink:#111;--muted:#656565;--line:#c8c8c3;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.quiz-grid{display:grid;grid-template-columns:40% 1fr;gap:56px;align-items:start}
.quiz-label{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--muted);margin-bottom:18px}
.quiz-title{font-size:clamp(32px,4vw,54px);line-height:1.02;font-weight:800;letter-spacing:-.02em;text-transform:uppercase;margin:0 0 20px}
.quiz-sub{font-size:16px;line-height:1.55;color:#333;max-width:42ch;margin:0 0 34px}
.quiz-counter{font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;margin-bottom:10px}
.quiz-bar{height:2px;background:var(--line);width:100%;max-width:320px}
.quiz-bar span{display:block;height:100%;background:var(--ink);transition:width .35s ease}
.quiz-qnum{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--muted);margin-bottom:12px}
.quiz-question{font-size:clamp(22px,2.6vw,30px);line-height:1.25;font-weight:800;margin:0 0 24px;max-width:26ch}
.quiz-options{display:grid;gap:12px}
.quiz-opt{min-height:52px;text-align:left;border:1px solid var(--ink);background:#fff;color:var(--ink);padding:14px 18px;font:inherit;font-size:15px;font-weight:600;line-height:1.4;cursor:pointer;transition:background .15s ease,color .15s ease}
.quiz-opt:hover{background:#f0f0ee}
.quiz-opt.on{background:var(--ink);color:#fff}
.quiz-opt:focus-visible,.quiz-back:focus-visible,.quiz-main:focus-visible,.quiz-again:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.quiz-back{margin-top:18px;background:none;border:0;padding:4px 0;font:inherit;font-size:13px;font-weight:700;color:var(--ink);cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.quiz-back:hover{opacity:.65}
.quiz-stamp{display:inline-block;border:2px solid var(--ink);padding:8px 18px;font-size:clamp(30px,4vw,48px);font-weight:800;letter-spacing:.02em;line-height:1;text-transform:uppercase;margin-bottom:18px}
.quiz-score{font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--muted);margin-bottom:14px}
.quiz-verdict{font-size:clamp(24px,3vw,34px);line-height:1.15;font-weight:800;margin:0 0 14px}
.quiz-diag{font-size:16px;line-height:1.6;color:#222;max-width:58ch;margin:0 0 20px}
.quiz-weak{list-style:none;margin:0 0 26px;padding:0;display:grid;gap:10px;max-width:58ch}
.quiz-weak li{border-top:1px solid var(--line);padding-top:10px;font-size:14px;line-height:1.55;color:#333}
.quiz-cta{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.quiz-main{background:var(--ink);color:#fff;border:1px solid var(--ink);border-radius:999px;padding:14px 24px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .15s ease}
.quiz-main:hover{background:#2b2b2b}
.quiz-again{background:#fff;color:var(--ink);border:1px solid var(--ink);border-radius:999px;padding:14px 24px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .15s ease}
.quiz-again:hover{background:#f0f0ee}
.quiz-fade-enter-active,.quiz-fade-leave-active{transition:opacity .25s ease,transform .25s ease}
.quiz-fade-enter-from{opacity:0;transform:translateY(8px)}
.quiz-fade-leave-to{opacity:0;transform:translateY(-8px)}
@media(max-width:767px){.quiz-grid{grid-template-columns:1fr;gap:30px}.quiz-sub{margin-bottom:24px}.quiz-opt{min-height:52px;padding:15px 16px}.quiz-cta{flex-direction:column;align-items:stretch}.quiz-main,.quiz-again{width:100%;text-align:center}}
</style>
