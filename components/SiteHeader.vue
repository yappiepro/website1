<script setup>
import { onMounted, ref } from 'vue'

const props = defineProps({
  home: { type: Boolean, default: false },
  sections: { type: Array, default: null },
})

const menuOpen = ref(false)
const menuItems = ref([])
const tg = 'https://t.me/artemselifanov'
const max = 'https://max.ru/u/f9LHodD0cOLO_FSLoMnfL87zUzWaeDrIUVzSccI1rSSfL24Xr81W37H7wmk'
const menuTelegram = `${tg}?text=${encodeURIComponent('Привет Артем, я с сайта (меню), хочу обсудить свой проект.')}`
const pageLinks = [
  { href: '/services/', label: 'Услуги' },
  { href: '/services/sozdanie-sajtov/', label: 'Сайты' },
  { href: '/networking/', label: 'Нескучный Нетворкинг' },
  { href: '/business/', label: 'Бизнес Сетка' },
  { href: '/blog/', label: 'Блог' },
  { href: '/knowledge/', label: 'База знаний' },
]

function collectPageSections() {
  const sections = [...document.querySelectorAll('section.screen')]
  if (props.home || props.sections) {
    const homeItems = props.sections ?? [
      ['case-detail', 'Кейсы'],
      ['services', 'Услуги'],
      ['about', 'Обо мне'],
      ['faq', 'Вопросы'],
      ['contacts', 'Контакты'],
    ]
    menuItems.value = homeItems
      .filter(([id]) => document.getElementById(id))
      .map(([id, title]) => ({ title, href: `#${id}` }))
    return
  }

  const sectionText = (section) => [
    section.querySelector('.sec-label')?.innerText,
    section.querySelector('.eyebrow')?.innerText,
    section.querySelector('h1, h2, h3')?.innerText,
  ].filter(Boolean).join(' ').replace(/\s+/g, ' ').toLowerCase()
  const selected = []
  const used = new Set()
  const findSection = (pattern) => sections.find((section) => !used.has(section) && pattern.test(sectionText(section)))
  const add = (section, title) => {
    if (!section || used.has(section)) return
    used.add(section)
    selected.push({ section, title })
  }

  add(sections[0], 'Об услуге')
  add(findSection(/состав|входит|направлен|что входит|пакет|формат|виды сайта/), 'Форматы')
  add(findSection(/стоим|цена|тариф|условия/), 'Стоимость')
  add(findSection(/частые вопросы|faq|вопросы/), 'Вопросы')
  add(sections.at(-1), 'Контакты')

  menuItems.value = selected.map(({ section, title }, index) => {
    if (!section.id) section.id = `page-section-${sections.indexOf(section) + 1}`
    return { title, href: `#${section.id}`, key: `${index}-${section.id}` }
  })
}

function goToSection(href) {
  menuOpen.value = false
  const id = decodeURIComponent(href.slice(1))
  const section = document.getElementById(id)
  if (section) window.scrollTo({
    top: section.getBoundingClientRect().top + window.scrollY - 82,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  })
}

onMounted(collectPageSections)
</script>

<template>
  <div class="site-header-shell">
    <header class="site-header">
      <a class="site-name" :href="home ? '#top' : '/'">АРТЁМ СЕЛИФАНОВ</a>
      <nav class="site-nav" aria-label="Основная навигация">
        <NuxtLink v-for="item in pageLinks" :key="item.href" :to="item.href" :prefetch-on="item.href === '/business/' ? 'interaction' : 'visibility'">{{ item.label }}</NuxtLink>
      </nav>
      <div class="site-header-contact">
        <button class="site-header-cta" type="button" aria-haspopup="true">Обсудить развитие бизнеса <span aria-hidden="true">⌄</span></button>
        <div class="site-contact-options" aria-label="Выберите мессенджер">
          <a :href="menuTelegram" target="_blank" rel="noopener">Telegram</a>
          <a :href="max" target="_blank" rel="noopener">MAX</a>
        </div>
      </div>
      <slot name="compact-action" />
      <button class="site-menu-button" type="button" :aria-expanded="menuOpen" @click="menuOpen = true" aria-label="Открыть навигацию по странице">≡</button>
    </header>

    <div v-if="menuOpen" class="site-menu-backdrop" @click="menuOpen = false"></div>
    <nav v-if="menuOpen" class="site-menu" aria-label="Меню сайта">
      <header class="site-menu-head">
        <b>АРТЁМ СЕЛИФАНОВ</b>
        <button type="button" @click="menuOpen = false">ЗАКРЫТЬ [ × ]</button>
      </header>
      <a v-for="item in menuItems" :key="item.key || item.href" :href="item.href" @click.prevent="goToSection(item.href)">
        <strong>{{ item.title }}</strong>
      </a>
      <slot name="menu-links" :links="pageLinks" />
      <div class="site-menu-contact"><a :href="menuTelegram">TELEGRAM →</a><a :href="max">MAX →</a></div>
    </nav>
  </div>
</template>

<style scoped>
.site-header-shell{position:relative;z-index:60;height:72px}
.site-header{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;gap:0;box-sizing:border-box;width:100%;min-height:72px;margin:0;padding:16px max(18px,calc((100vw - 1180px)/2));border-bottom:1px solid rgba(17,17,17,.08);background:linear-gradient(rgba(255,255,255,.78),rgba(255,255,255,.62));backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);box-shadow:inset 0 1px 0 rgba(255,255,255,.6);color:#111;font-family:Manrope,Arial,sans-serif;font-size:12px}
.site-name{flex:none;color:inherit;text-decoration:none;font-weight:800;line-height:1.05;white-space:nowrap}
.site-nav{display:flex;align-items:center;gap:clamp(10px,1.35vw,22px);margin-left:auto;margin-right:20px;min-width:0}
.site-nav a{color:inherit;text-decoration:none;font-size:13px;font-weight:600;white-space:nowrap}
.site-nav a:hover,.site-menu>a:hover{color:#686868}
.site-header-contact{position:relative;flex:none;margin-right:12px}
.site-header-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border:1px solid rgba(17,17,17,.12);border-radius:8px;background:#111;color:#fff;font:inherit;font-size:11px;font-weight:700;white-space:nowrap;cursor:pointer;transition:background .18s ease,color .18s ease}
.site-header-cta:hover,.site-header-contact:focus-within .site-header-cta{background:#333;color:#fff}
.site-header-cta span{font-size:13px;line-height:1}
.site-contact-options{position:absolute;top:100%;right:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;min-width:166px;padding:8px 5px 5px;border:1px solid rgba(17,17,17,.1);border-radius:10px;background:rgba(255,255,255,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 12px 30px rgba(17,17,17,.12);opacity:0;visibility:hidden;transform:translateY(-4px);transition:opacity .16s ease,transform .16s ease,visibility .16s ease}
.site-header-contact:hover .site-contact-options,.site-header-contact:focus-within .site-contact-options{opacity:1;visibility:visible;transform:translateY(0)}
.site-contact-options a{padding:9px 11px;border-radius:7px;color:#111;text-align:center;text-decoration:none;font-size:12px;font-weight:700;transition:background .16s ease,color .16s ease}
.site-contact-options a:hover,.site-contact-options a:focus-visible{background:#f1f1f1;color:#555}
.site-menu-button{flex:none;width:38px;height:38px;border:1px solid rgba(17,17,17,.12);border-radius:999px;background:rgba(255,255,255,.42);color:#111;font-size:23px;line-height:1;cursor:pointer;backdrop-filter:blur(12px) saturate(1.4);-webkit-backdrop-filter:blur(12px) saturate(1.4)}
.site-menu-backdrop{position:fixed;inset:0;z-index:65;background:rgba(17,17,17,.18);animation:site-menu-fade .2s ease both}
.site-menu{position:fixed;top:0;right:0;bottom:0;z-index:70;box-sizing:border-box;width:min(340px,86vw);height:100dvh;padding:24px;border-left:1px solid rgba(255,255,255,.55);background:linear-gradient(135deg,rgba(255,255,255,.82),rgba(255,255,255,.68));backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);box-shadow:-16px 0 40px rgba(17,17,17,.12),inset 1px 0 0 rgba(255,255,255,.65);font-family:Manrope,Arial,sans-serif;color:#111;overflow:auto;animation:site-menu-in .28s ease both}
.site-menu-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:16px}
.site-menu-head b{font-size:14px;letter-spacing:.02em}
.site-menu-head button{border:0;background:none;padding:0;color:inherit;font:inherit;font-size:12px;cursor:pointer}
.site-menu>a{display:grid;grid-template-columns:1fr;align-items:center;padding:12px 0;border-top:1px solid rgba(17,17,17,.12);color:inherit;text-decoration:none}
.site-menu>a strong{font-size:20px;line-height:1.2;font-weight:700;letter-spacing:-.01em}
.site-menu-contact{display:flex;gap:24px;margin-top:12px;padding:16px 0 0;border-top:1px solid rgba(17,17,17,.12);font-size:13px}
.site-menu-contact a{color:inherit;text-decoration:none;font-weight:700}
.site-menu-contact a:hover{color:#686868}
@keyframes site-menu-in{from{transform:translateX(100%)}to{transform:none}}
@keyframes site-menu-fade{from{opacity:0}to{opacity:1}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.site-header,.site-menu{background:rgba(255,255,255,.9)}}
@media(prefers-reduced-motion:reduce){.site-menu,.site-menu-backdrop{animation:none}}
@media(max-width:1120px){.site-nav{gap:12px}.site-nav a{font-size:12px}}
@media(max-width:880px){.site-header{min-height:64px;padding-top:12px;padding-bottom:12px}.site-header-shell{height:64px}.site-name{font-size:11px}.site-nav{gap:14px;overflow-x:auto;scrollbar-width:none;white-space:nowrap;margin-right:12px}.site-nav::-webkit-scrollbar{display:none}.site-header-contact{display:none}.site-menu{padding:24px 18px}.site-menu>a{padding:11px 0}.site-menu>a strong{font-size:18px}}
@media(max-width:560px){.site-header{gap:12px;padding-left:14px;padding-right:14px}.site-name{max-width:80px;white-space:normal}.site-nav{margin-left:0;flex:1}.site-nav a{font-size:11px}.site-menu-button{width:34px;height:34px}}
</style>
