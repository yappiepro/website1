<script setup>
import { ref } from 'vue'
const faq = [
  { q: 'Как формируется стоимость?', a: 'Стоимость зависит от выбранных инструментов и объёма работ: количества площадок и публикаций, типа сайта и его объёма, рекламных систем и кампаний, уровня SEO и сложности чат-бота. В калькуляторе выше рассчитан ориентир от стартовых цен; точную смету фиксируем в коммерческом предложении под вашу задачу.' },
  { q: 'Можно ли заказать только одну услугу?', a: 'Да. Можно начать с одной услуги — например, только с сайта, только с рекламы или только с ведения соцсетей. Система продвижения собирается под задачу: инструменты добавляются постепенно, по мере роста бизнеса.' },
  { q: 'Входит ли рекламный бюджет в стоимость?', a: 'Нет. Стоимость услуг — это работа по настройке, ведению и аналитике. Рекламный бюджет оплачивается рекламным площадкам отдельно (VK Ads, Яндекс Директ) и не включается в стоимость сопровождения — в калькуляторе он показан отдельной строкой.' },
  { q: 'Можно ли изменить состав проекта?', a: 'Да, состав можно менять в любой момент: добавить или убрать площадку, изменить объём публикаций, подключить сайт, бота или SEO. Расчёт в калькуляторе пересчитывается мгновенно, а итоговый состав фиксируем перед стартом работ.' },
  { q: 'Сколько времени занимает запуск?', a: 'Зависит от состава проекта. Базовая настройка рекламы и оформление каналов занимают несколько дней, лендинг — от двух недель, сайт и чат-бот с воронкой — дольше по объёму. Точный план и сроки фиксируем после обсуждения задачи и перед стартом.' },
  { q: 'Как начинается сотрудничество?', a: 'Вы оставляете заявку в Telegram или MAX — сообщение с выбранными услугами и расчётом подставится автоматически. Затем обсуждаем задачу, я готовлю план работ и смету, и после согласования начинаем с аналитики и стратегии.' },
]
const openFaq = ref(0)
</script>
<template>
  <div class="mfaq">
    <div class="mfaq-head">
      <div class="mfaq-label">FAQ // ЧАСТЫЕ ВОПРОСЫ</div>
      <h2>Частые вопросы</h2>
    </div>
    <div class="mfaq-list">
      <div v-for="(f, i) in faq" :key="f.q" class="mfaq-item">
        <button type="button" class="mfaq-q" :aria-expanded="openFaq === i" @click="openFaq = openFaq === i ? -1 : i"><span>0{{ i + 1 }} / {{ f.q }}</span><span class="mfaq-toggle">{{ openFaq === i ? '−' : '+' }}</span></button>
        <p v-if="openFaq === i" class="mfaq-a">{{ f.a }}</p>
      </div>
    </div>
  </div>
</template>
<style scoped>
.mfaq{--ink:#111;--muted:#656565;--line:#c8c8c3;--accent:#2457ff;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.mfaq-label{font-size:11px;color:var(--muted);margin-bottom:16px}
.mfaq-head h2{font-size:38px;line-height:1.1;letter-spacing:-.03em;margin:0 0 26px;font-weight:800}
.mfaq-item{border-top:1px solid var(--line)}
.mfaq-item:last-child{border-bottom:1px solid var(--line)}
.mfaq-q{width:100%;display:flex;justify-content:space-between;gap:18px;background:none;border:0;padding:18px 0;font:inherit;font-size:16px;font-weight:600;text-align:left;cursor:pointer;color:var(--ink)}
.mfaq-q:hover{color:var(--accent)}
.mfaq-toggle{font-size:20px;font-weight:400;flex:none}
.mfaq-a{font-size:14px;line-height:1.65;color:#333;margin:0 0 20px;max-width:760px}
@media(max-width:600px){.mfaq-head h2{font-size:30px}}
</style>
