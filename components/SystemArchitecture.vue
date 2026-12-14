<script setup>
const systemLayers = [
  { idx: '01', name: 'КОНТЕНТ-ЯДРО', role: 'Вытаскиваем вашу экспертизу, кейсы и ответы на возражения клиентов.', result: 'Понятный оффер и доказательная база, которая снимает вопросы о цене ещё до созвона.' },
  { idx: '02', name: 'ДИСТРИБУЦИЯ', role: 'Адаптируем материалы под поведение аудитории: SEO-статьи на сайт, посты в Telegram и MAX, кейсы в TenChat, охваты в Дзен.', result: 'Присутствие на всех площадках без раздувания штата — один инфоповод работает в 4–5 каналах.' },
  { idx: '03', name: 'САЙТ И УПАКОВКА', role: 'Приземляем прогретый трафик на структурированные страницы, квизы и формы захвата.', result: 'Читатель за 10 секунд понимает, чем вы поможете, и оставляет заявку в удобном мессенджере.' },
  { idx: '04', name: 'ТРАФИК И АНАЛИТИКА', role: 'Усиливаем лучшие статьи и посты посевами или рекламой, отслеживая путь до реального лида.', result: 'Прозрачная картина: какие площадки и темы приносят деньги, а от каких нужно отказаться.' },
]
</script>

<template>
  <section id="system" class="screen sysarch">
    <div class="sa-label">АРХИТЕКТУРА СИСТЕМЫ</div>
    <h2 class="sa-title">КАК ОДИН СМЫСЛ ПРЕВРАЩАЕТСЯ В ПОТОК ЗАЯВОК.</h2>
    <p class="sa-sub">Вместо хаотичных постов и слива рекламного бюджета я связываю сайт, контент, рекламу и аналитику в одну управляемую воронку. Клиент прогревается до первого звонка.</p>
    <div class="sa-matrix">
      <div v-for="layer in systemLayers" :key="layer.idx" class="sa-row">
        <span class="sa-node" aria-hidden="true" />
        <div class="sa-c1"><span class="sa-idx">{{ layer.idx }}</span><span class="sa-name">{{ layer.name }}</span></div>
        <div class="sa-c2"><span class="sa-micro">[ РОЛЬ В СИСТЕМЕ ]</span><p>{{ layer.role }}</p></div>
        <div class="sa-arrow" aria-hidden="true">→</div>
        <div class="sa-c3"><span class="sa-micro">[ ЧТО ПОЛУЧАЕТ БИЗНЕС ]</span><p>{{ layer.result }}</p></div>
      </div>
    </div>
    <div class="sa-final">
      <div class="sa-final-text">
        <div class="sa-final-label">РЕЗУЛЬТАТ СВЯЗКИ</div>
        <p>Вы перестаёте зависеть от сарафана и капризов одной соцсети. Даже если клиент не купил сегодня, он остаётся в вашем контуре — в канале или поиске — и дозревает до заявки через материалы.</p>
      </div>
      <a class="sa-final-link" href="#services">Перейти к формату работы →</a>
    </div>
  </section>
</template>

<style scoped>
.sysarch{--ink:#111;--muted:#656565;--line:#c8c8c3;color:var(--ink);font-family:Manrope,Arial,sans-serif}
.sa-label{font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--muted);margin-bottom:18px}
.sa-title{font-size:clamp(32px,4.4vw,60px);line-height:1.02;font-weight:800;letter-spacing:-.02em;text-transform:uppercase;margin:0 0 20px;max-width:16ch}
.sa-sub{font-size:16px;line-height:1.6;color:#222;max-width:65ch;margin:0 0 40px}
.sa-matrix{position:relative;border-top:1px solid var(--ink)}
.sa-matrix:before{content:'';position:absolute;top:0;bottom:0;left:6px;border-left:1px solid var(--ink)}
.sa-row{position:relative;display:grid;grid-template-columns:3fr 4fr 1fr 4fr;gap:28px;align-items:center;padding:28px 0 28px 36px;border-bottom:1px solid var(--line)}
.sa-node{position:absolute;left:2px;top:50%;transform:translateY(-50%);width:9px;height:9px;border-radius:50%;background:#fff;border:2px solid var(--ink)}
.sa-c1{display:flex;align-items:baseline;gap:16px}
.sa-idx{font-size:44px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}
.sa-name{font-size:15px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
.sa-micro{display:block;font-size:10px;font-weight:700;letter-spacing:.1em;color:var(--muted);margin-bottom:10px}
.sa-c2 p,.sa-c3 p{font-size:15px;line-height:1.55;margin:0;max-width:42ch}
.sa-arrow{text-align:center;font-size:22px}
.sa-c3{padding:14px 16px;margin:-14px -16px;border:1px solid transparent;transition:background .2s ease,border-color .2s ease}
.sa-row:hover .sa-c3{background:#f4f3ef;border-color:var(--line)}
.sa-final{background:#111;color:#fff;border:1px solid #111;padding:30px 32px;display:flex;justify-content:space-between;align-items:flex-end;gap:32px}
.sa-final-text{max-width:62ch}
.sa-final-label{font-size:11px;font-weight:700;letter-spacing:.1em;margin-bottom:14px}
.sa-final p{font-size:16px;line-height:1.6;margin:0}
.sa-final-link{color:#fff;font-weight:700;font-size:14px;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}
.sa-final-link:hover{opacity:.7}
@media(max-width:1023px){
  .sa-row{grid-template-columns:1fr;gap:16px;padding:24px 0 24px 32px;align-items:start}
  .sa-arrow{display:none}
  .sa-c3{margin:0;padding:14px 16px}
  .sa-final{flex-direction:column;align-items:flex-start}
}
@media(max-width:600px){
  .sa-idx{font-size:34px}
  .sa-final{padding:24px 20px}
}
</style>
