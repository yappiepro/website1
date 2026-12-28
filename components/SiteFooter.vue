<script setup>
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const footerTelegram = `${tg}?text=${encodeURIComponent('Привет Артем, я с сайта (подвал), хочу обсудить свой проект.')}`
</script>

<template>
  <div class="site-footer-shell">
    <footer class="site-footer">
      <div class="footer-hero">
        <div>
          <div class="footer-name">АРТЁМ<br>СЕЛИФАНОВ</div>
          <p class="footer-sub">МАРКЕТИНГ И ЦИФРОВОЕ<br>РАЗВИТИЕ БИЗНЕСА.</p>
        </div>
        <div class="footer-contact">
          <div class="footer-contact-label">СВЯЗАТЬСЯ НАПРЯМУЮ</div>
          <a class="footer-big" :href="footerTelegram" target="_blank" rel="noopener"><b>TELEGRAM</b></a>
          <a class="footer-big" :href="max" target="_blank" rel="noopener"><b>MAX</b></a>
          <a class="footer-row" href="mailto:a9535487323@yandex.ru"><span>a9535487323@yandex.ru</span></a>
          <a class="footer-row" href="tel:+79535487323"><span>+7 (953) 548-73-23</span></a>
        </div>
      </div>
      <div class="footer-columns">
        <div class="footer-column footer-column-wide"><h4>РАЗДЕЛЫ САЙТА</h4><div class="footer-links-grid">
          <div><a href="/">Главная</a><a href="/networking/">Нескучный Нетворкинг</a><a href="/business/">Бизнес Сетка</a><a href="/yappie/">Веб-разработка</a><a href="/study/">Фокус — Обучение</a><a href="/blog/">Блог</a><a href="/blog/cluster/lichnyy-brend/">Личный бренд</a></div>
          <div><a href="/blog/cluster/monetizatsiya-ekspertnosti/">Монетизация экспертизы</a><a href="/blog/cluster/networking/">Нетворкинг (блог)</a><NuxtLink to="/services/seo-prodvizhenie/">SEO</NuxtLink><NuxtLink to="/services/sozdanie-sajtov/">Создание сайтов</NuxtLink><a href="/blog/cluster/ux-ui/">UX/UI</a><a href="/mentorship/">Менторство</a><a href="/offer/">Оферта</a></div>
        </div></div>
        <div class="footer-column"><h4>СООБЩЕСТВА</h4><a href="/networking/">Нескучный Нетворкинг</a><a href="/business/">Бизнес Сетка</a></div>
        <div class="footer-column"><h4>СОЦСЕТИ</h4><a :href="footerTelegram" target="_blank" rel="noopener">Telegram</a><a href="https://www.youtube.com/@artemselifanov" target="_blank" rel="noopener">YouTube</a><a href="https://vk.ru/artselifanov" target="_blank" rel="noopener">VK</a><a href="https://tenchat.ru/artselifanov" target="_blank" rel="noopener">TenChat</a><a href="https://set.ki/ecaPSPa" target="_blank" rel="noopener">Сетка</a><a :href="max" target="_blank" rel="noopener">Max</a></div>
        <div class="footer-column"><h4>ДОКУМЕНТЫ И РЕКВИЗИТЫ</h4><p>Артем Селифанов</p><p>ИП Селифанов А.В.</p><p>ОГРНИП: 323100000003767</p><p>ИНН: 100123594893</p><a href="/privacy/">Политика конфиденциальности</a><a href="/offer/">Договор оферты</a><a href="/cookie/">Cookie политика</a></div>
      </div>
      <div class="footer-bottom"><span>© 2026 Артем Селифанов. Все права защищены.</span><span><a href="/privacy/">Политика конфиденциальности</a> • <a href="/offer/">Договор оферты</a> • <a href="/cookie/">Cookie политика</a></span></div>
    </footer>
  </div>
</template>

<style scoped>
.site-footer-shell{position:relative;z-index:1;margin-top:0}
.site-footer{box-sizing:border-box;width:100vw;max-width:none;margin:0 0 0 calc(50% - 50vw);padding:6px max(18px,calc((100vw - 1180px)/2)) 0;background:#111;color:#fff;font-family:Manrope,Arial,sans-serif}
.footer-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;padding:30px 0 42px}
.footer-name{font-size:clamp(54px,8.5vw,112px);line-height:.96;font-weight:800;letter-spacing:-.02em}
.footer-sub{font-size:19px;font-weight:800;line-height:1.3;margin:22px 0 0}
.footer-contact{border-top:1px solid #fff;padding-top:16px}
.footer-contact-label{font-size:11px;font-weight:700;letter-spacing:.06em;margin-bottom:4px}
.footer-contact a{display:flex;align-items:baseline;gap:14px;padding:13px 0;border-top:1px solid rgba(255,255,255,.25);text-decoration:none;color:#fff}
.footer-contact a:hover,.footer-column a:hover{color:#ea6d3a}
.footer-big b{font-size:25px;font-weight:800;white-space:nowrap}
.footer-big span,.footer-row span{font-size:14px;color:rgba(255,255,255,.75);overflow-wrap:anywhere}
.footer-columns{display:grid;grid-template-columns:2fr 1fr 1fr 1.15fr;border-top:1px solid #fff}
.footer-column{padding:22px 22px 20px 24px}
.footer-column:first-child{padding-left:0}
.footer-column+.footer-column{border-left:1px solid rgba(255,255,255,.25)}
.footer-column h4{font-size:12px;font-weight:800;letter-spacing:.05em;margin:0 0 16px}
.footer-column a{display:block;font-size:14px;line-height:1.9;color:#fff;text-decoration:none}
.footer-column p{font-size:14px;line-height:1.9;margin:0;color:rgba(255,255,255,.85)}
.footer-links-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.footer-bottom{display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,.25);padding:18px 0 26px;font-size:12px;color:rgba(255,255,255,.65)}
.footer-bottom a{color:inherit;text-decoration:none}
@media(max-width:800px){.footer-hero{grid-template-columns:1fr;gap:34px;padding-bottom:30px}.footer-name{font-size:13vw}.footer-columns{grid-template-columns:1fr 1fr}.footer-column{padding:20px 16px 16px 0}.footer-column:nth-child(even){border-left:1px solid rgba(255,255,255,.25);padding-left:16px}.footer-column:nth-child(3){border-left:0;padding-left:0}.footer-links-grid{gap:16px}.footer-big b{font-size:21px}.footer-bottom{flex-direction:column;gap:8px}}
@media(max-width:480px){.footer-columns{grid-template-columns:1fr}.footer-column,.footer-column:nth-child(even),.footer-column:nth-child(3){border-left:0;padding:18px 0;border-top:1px solid rgba(255,255,255,.25)}.footer-links-grid{gap:10px}}
</style>
