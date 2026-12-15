<template>
  <div class="min-h-screen bg-white">
    <div v-if="!isAuthenticated" class="min-h-screen flex items-center justify-center px-4">
      <div class="max-w-md w-full bg-white rounded-xl shadow-xl p-8 border border-gray-200">
        <h1 class="text-2xl font-bold text-gray-900 mb-6 text-center">
          🔐 Вход в админ-панель
        </h1>
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Пароль
            </label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              class="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
              placeholder="Введите пароль"
            />
          </div>
          <button
            type="submit"
            :disabled="isLoggingIn"
            class="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isLoggingIn ? 'Проверка...' : 'Войти' }}
          </button>
          <div v-if="loginError" class="p-4 bg-red-50 text-red-800 rounded-lg border border-red-200">
            {{ loginError }}
          </div>
        </form>
        <p class="mt-6 text-center text-sm text-gray-500">
          <a href="/" class="text-purple-600 hover:underline">← Вернуться на сайт</a>
        </p>
      </div>
    </div>

    <div v-else>
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div class="flex items-center gap-4 flex-wrap">
            <h1 class="text-xl font-bold text-gray-900">SEO-аналитика</h1>
            <span class="text-sm text-gray-500">Данные на {{ updatedAtRu }} · {{ rows.length }} страниц</span>
            <div class="flex gap-2">
              <a href="/admin/contacts" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200">Заявки</a>
              <span class="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-900 text-white">SEO</span>
            </div>
          </div>
          <button
            @click="handleLogout"
            class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-all"
          >
            Выйти
          </button>
        </div>
      </nav>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="text-sm text-gray-500">Клики Google · 12 мес</div>
            <div class="text-3xl font-bold text-gray-900 mt-2">{{ fmtInt(totalClicks) }}</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="text-sm text-gray-500">Показы Google · 12 мес</div>
            <div class="text-3xl font-bold text-gray-900 mt-2">{{ fmtInt(totalImpressions) }}</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="text-sm text-gray-500">Страниц с кликами</div>
            <div class="text-3xl font-bold text-gray-900 mt-2">{{ withClicks }}<span class="text-lg text-gray-400">/{{ rows.length }}</span></div>
          </div>
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="text-sm text-gray-500">Растут · Δ клики &gt; 0</div>
            <div class="text-3xl font-bold text-emerald-600 mt-2">{{ growingCount }}</div>
          </div>
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="text-sm text-gray-500">Проседают · Δ клики &lt; 0</div>
            <div class="text-3xl font-bold text-red-600 mt-2">{{ fallingCount }}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Растут</h2>
            <p class="text-sm text-gray-500 mb-4">Топ по Δ кликов к точке 10.12.2026</p>
            <ul class="space-y-3">
              <li v-for="r in growers" :key="r.url">
                <div class="flex items-baseline justify-between gap-3">
                  <a :href="r.url" target="_blank" rel="noopener" class="text-sm font-medium text-gray-900 hover:underline truncate">{{ shortUrl(r.url) }}</a>
                  <span class="text-sm font-bold text-emerald-600 whitespace-nowrap">{{ fmtDelta(r.deltaClicks) }} клик.</span>
                </div>
                <div class="h-2 bg-gray-100 rounded mt-1">
                  <div class="h-2 bg-emerald-500 rounded" :style="{ width: barPct(r.deltaClicks, growersMax) + '%' }" />
                </div>
                <div class="text-xs text-gray-400 mt-0.5">позиция {{ fmtPos(r.posG) }} · Δ {{ fmtDelta(r.deltaPos) }}</div>
              </li>
              <li v-if="growers.length === 0" class="text-sm text-gray-500">Нет растущих страниц</li>
            </ul>
          </section>

          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Проседают</h2>
            <p class="text-sm text-gray-500 mb-4">Худшие по Δ кликов к точке 10.12.2026</p>
            <ul class="space-y-3">
              <li v-for="r in fallers" :key="r.url">
                <div class="flex items-baseline justify-between gap-3">
                  <a :href="r.url" target="_blank" rel="noopener" class="text-sm font-medium text-gray-900 hover:underline truncate">{{ shortUrl(r.url) }}</a>
                  <span class="text-sm font-bold text-red-600 whitespace-nowrap">{{ fmtDelta(r.deltaClicks) }} клик.</span>
                </div>
                <div class="h-2 bg-gray-100 rounded mt-1">
                  <div class="h-2 bg-red-500 rounded" :style="{ width: barPct(Math.abs(r.deltaClicks), fallersMax) + '%' }" />
                </div>
                <div class="text-xs text-gray-400 mt-0.5">позиция {{ fmtPos(r.posG) }} · Δ {{ fmtDelta(r.deltaPos) }}</div>
              </li>
              <li v-if="fallers.length === 0" class="text-sm text-gray-500">Нет проседающих страниц</li>
            </ul>
          </section>
        </div>

        <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <h2 class="text-lg font-bold text-gray-900 mb-1">Топ-10 по кликам</h2>
          <p class="text-sm text-gray-500 mb-4">Google Search Console, 12 месяцев</p>
          <ul class="space-y-3">
            <li v-for="r in topClicks" :key="r.url">
              <div class="flex items-baseline justify-between gap-3">
                <a :href="r.url" target="_blank" rel="noopener" class="text-sm font-medium text-gray-900 hover:underline truncate">{{ shortUrl(r.url) }}</a>
                <span class="text-sm font-bold text-gray-900 whitespace-nowrap">{{ fmtInt(r.clicksG) }}</span>
              </div>
              <div class="h-2 bg-gray-100 rounded mt-1">
                <div class="h-2 bg-gray-900 rounded" :style="{ width: barPct(r.clicksG, topClicksMax) + '%' }" />
              </div>
              <div class="text-xs text-gray-400 mt-0.5">показы {{ fmtInt(r.impressionsG) }} · позиция {{ fmtPos(r.posG) }} · Δ клики {{ fmtDelta(r.deltaClicks) }}</div>
            </li>
          </ul>
        </section>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 overflow-x-auto">
            <h2 class="text-lg font-bold text-gray-900 mb-1">По кластерам</h2>
            <p class="text-sm text-gray-500 mb-4">Google, 12 месяцев; Δ — к точке 10.12.2026</p>
            <table class="min-w-full text-sm">
              <thead>
                <tr class="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
                  <th class="py-2 pr-3">Кластер</th>
                  <th class="py-2 px-3 text-right">Стр.</th>
                  <th class="py-2 px-3 text-right">Клики</th>
                  <th class="py-2 px-3 text-right">Показы</th>
                  <th class="py-2 pl-3 text-right">Δ клики</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr v-for="c in clusters" :key="c.name" class="hover:bg-gray-50">
                  <td class="py-2 pr-3 font-medium text-gray-900">{{ c.name }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ c.pages }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ fmtInt(c.clicks) }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ fmtInt(c.impressions) }}</td>
                  <td class="py-2 pl-3 text-right font-medium" :class="c.delta > 0 ? 'text-emerald-600' : c.delta < 0 ? 'text-red-600' : 'text-gray-600'">{{ fmtDelta(c.delta) }}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 overflow-x-auto">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Яндекс vs Google</h2>
            <p class="text-sm text-gray-500 mb-4">Яндекс.Вебмастер — окно ~2 недели, Google — 12 месяцев</p>
            <table class="min-w-full text-sm">
              <thead>
                <tr class="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
                  <th class="py-2 pr-3">Страница</th>
                  <th class="py-2 px-3 text-right">Клик. Я</th>
                  <th class="py-2 px-3 text-right">Поз. Я</th>
                  <th class="py-2 px-3 text-right">Клик. G</th>
                  <th class="py-2 pl-3 text-right">Поз. G</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-100">
                <tr v-for="r in yandexRows" :key="r.url" class="hover:bg-gray-50">
                  <td class="py-2 pr-3 font-medium text-gray-900 truncate max-w-[220px]">{{ shortUrl(r.url) }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ fmtInt(r.clicksY) }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ fmtPos(r.posY) }}</td>
                  <td class="py-2 px-3 text-right text-gray-600">{{ fmtInt(r.clicksG) }}</td>
                  <td class="py-2 pl-3 text-right text-gray-600">{{ fmtPos(r.posG) }}</td>
                </tr>
                <tr v-if="yandexRows.length === 0">
                  <td colspan="5" class="py-3 text-gray-500">Нет данных Яндекса по страницам</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>

        <section>
          <h2 class="text-lg font-bold text-gray-900 mb-4">Все страницы · {{ filteredRows.length }} из {{ rows.length }}</h2>
          <div class="mb-4 flex flex-wrap items-center gap-3">
            <input
              v-model="search"
              type="search"
              placeholder="Поиск: URL, Title, H1, кластер…"
              class="flex-1 min-w-[220px] px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
            />
            <select
              v-model="clusterFilter"
              class="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            >
              <option value="all">Все кластеры</option>
              <option v-for="c in clusterNames" :key="c" :value="c">{{ c }}</option>
            </select>
            <select
              v-model="sortKey"
              class="px-4 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            >
              <option value="clicksG">Сортировка: клики G</option>
              <option value="impressionsG">Показы G</option>
              <option value="ctrG">CTR G</option>
              <option value="posG">Позиция G (лучшие)</option>
              <option value="deltaClicks">Δ клики</option>
              <option value="deltaPos">Δ позиция</option>
            </select>
            <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input v-model="onlyImpressions" type="checkbox" class="w-4 h-4 accent-gray-900" />
              Только с показами
            </label>
          </div>

          <div v-if="filteredRows.length === 0" class="text-center py-12 bg-white border border-gray-200 rounded-xl shadow-sm">
            <p class="text-gray-500">Ничего не найдено</p>
          </div>

          <div v-else class="overflow-x-auto bg-white border border-gray-200 rounded-xl shadow-sm">
            <table class="min-w-full">
              <thead class="bg-gray-900">
                <tr>
                  <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Страница</th>
                  <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Кластер</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Клики G</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Показы</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">CTR</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Поз. G</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Δ клики</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Δ поз.</th>
                  <th class="px-4 py-3 text-right text-xs font-medium text-white uppercase tracking-wider">Я клики/поз.</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <template v-for="r in filteredRows" :key="r.url">
                  <tr class="hover:bg-gray-50 transition-all cursor-pointer" @click="toggleRow(r.url)">
                    <td class="px-4 py-3 text-sm">
                      <span class="font-medium text-gray-900">{{ r.page || shortUrl(r.url) }}</span>
                      <span class="block text-xs text-gray-400 truncate max-w-[320px]">{{ shortUrl(r.url) }}</span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">{{ r.cluster || '—' }}</td>
                    <td class="px-4 py-3 text-sm text-gray-900 text-right font-medium whitespace-nowrap">{{ fmtInt(r.clicksG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtInt(r.impressionsG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtPct(r.ctrG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtPos(r.posG) }}</td>
                    <td class="px-4 py-3 text-sm text-right font-medium whitespace-nowrap" :class="deltaClass(r.deltaClicks)">{{ fmtDelta(r.deltaClicks) }}</td>
                    <td class="px-4 py-3 text-sm text-right whitespace-nowrap" :class="deltaPosClass(r.deltaPos)">{{ fmtDelta(r.deltaPos) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtInt(r.clicksY) }} / {{ fmtPos(r.posY) }}</td>
                  </tr>
                  <tr v-if="expanded.includes(r.url)" class="bg-gray-50">
                    <td colspan="9" class="px-6 py-4">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                        <div v-if="r.queries && r.queries.length">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Запросы, на которые приходит</div>
                          <div class="flex flex-wrap gap-1.5">
                            <span v-for="q in r.queries" :key="q" class="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs">{{ q }}</span>
                          </div>
                        </div>
                        <div>
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Title</div>
                          <p class="text-gray-800">{{ r.title || '—' }}</p>
                        </div>
                        <div>
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">H1</div>
                          <p class="text-gray-800">{{ r.h1 || '—' }}</p>
                        </div>
                        <div>
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Метрика</div>
                          <p class="text-gray-800">визиты {{ fmtInt(r.visits) }} · посетители {{ fmtInt(r.visitors) }} · отказы {{ fmtPct(r.bounce) }} · глубина {{ fmtPos(r.depth) }} · время {{ r.timeOnSite || '—' }}</p>
                        </div>
                        <div>
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Структура</div>
                          <p class="text-gray-800">слов {{ fmtInt(r.words) }} · входящие ссылки {{ fmtInt(r.inLinks) }} · исходящие {{ fmtInt(r.outLinks) }} · canonical {{ r.canonical || '—' }} · картинки {{ r.images || '—' }}</p>
                        </div>
                        <div v-if="r.changeDate || r.changed || r.result">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Изменения{{ r.changeDate ? ' · ' + r.changeDate : '' }}</div>
                          <p v-if="r.changed" class="text-gray-800">{{ r.changed }}</p>
                          <p v-if="r.result" class="text-gray-800 mt-1"><span class="text-gray-500">Итог:</span> {{ r.result }}</p>
                        </div>
                        <div v-if="r.taskStatus">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Статус задачи</div>
                          <p class="text-gray-800">{{ r.taskStatus }}</p>
                        </div>
                        <div v-if="r.schema">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Schema.org</div>
                          <p class="text-gray-800">{{ r.schema }}</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import seoData from '~/data/seo-pages.json'

useSeoMeta({
  title: 'Админ-панель — SEO-аналитика | Артём Селифанов',
  description: 'Административная панель для анализа продвижения страниц сайта.',
  robots: 'noindex, nofollow',
})

const isAuthenticated = ref(false)
const isLoggingIn = ref(false)
const password = ref('')
const loginError = ref('')

const ADMIN_PASSWORD = useRuntimeConfig().public.adminPassword || 'Bk62li4z'

const rows = seoData.rows || []
const updatedAtRu = computed(() => {
  const d = seoData.updatedAt ? new Date(seoData.updatedAt + 'T00:00:00') : null
  return d ? d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'
})

const search = ref('')
const clusterFilter = ref('all')
const onlyImpressions = ref(false)
const sortKey = ref('clicksG')
const expanded = ref([])

const totalClicks = computed(() => rows.reduce((s, r) => s + (r.clicksG || 0), 0))
const totalImpressions = computed(() => rows.reduce((s, r) => s + (r.impressionsG || 0), 0))
const withClicks = computed(() => rows.filter(r => r.clicksG > 0).length)
const growingCount = computed(() => rows.filter(r => r.deltaClicks > 0).length)
const fallingCount = computed(() => rows.filter(r => r.deltaClicks < 0).length)

const withDelta = rows.filter(r => r.deltaClicks !== null)
const growers = computed(() => [...withDelta].filter(r => r.deltaClicks > 0).sort((a, b) => b.deltaClicks - a.deltaClicks).slice(0, 7))
const fallers = computed(() => [...withDelta].filter(r => r.deltaClicks < 0).sort((a, b) => a.deltaClicks - b.deltaClicks).slice(0, 7))
const growersMax = computed(() => Math.max(1, ...growers.value.map(r => r.deltaClicks)))
const fallersMax = computed(() => Math.max(1, ...fallers.value.map(r => Math.abs(r.deltaClicks))))

const topClicks = computed(() => [...rows].filter(r => r.clicksG > 0).sort((a, b) => b.clicksG - a.clicksG).slice(0, 10))
const topClicksMax = computed(() => Math.max(1, ...topClicks.value.map(r => r.clicksG)))

const clusters = computed(() => {
  const map = new Map()
  for (const r of rows) {
    const name = r.cluster || '— без кластера'
    if (!map.has(name)) map.set(name, { name, pages: 0, clicks: 0, impressions: 0, delta: 0 })
    const c = map.get(name)
    c.pages += 1
    c.clicks += r.clicksG || 0
    c.impressions += r.impressionsG || 0
    c.delta += r.deltaClicks || 0
  }
  return [...map.values()].sort((a, b) => b.clicks - a.clicks)
})

const clusterNames = computed(() => [...new Set(rows.map(r => r.cluster).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru')))

const yandexRows = computed(() => rows
  .filter(r => r.clicksY !== null || r.posY !== null)
  .sort((a, b) => (b.clicksY || 0) - (a.clicksY || 0))
  .slice(0, 15))

const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = rows.filter((r) => {
    if (clusterFilter.value !== 'all' && (r.cluster || '') !== clusterFilter.value) return false
    if (onlyImpressions.value && !(r.impressionsG > 0)) return false
    if (!q) return true
    const hay = [r.url, r.title, r.h1, r.cluster, r.page].join(' ').toLowerCase()
    return hay.includes(q)
  })
  const key = sortKey.value
  const dir = key === 'posG' || key === 'deltaPos' ? 1 : -1
  return list.sort((a, b) => {
    const av = a[key]
    const bv = b[key]
    if (av === null || av === undefined) return 1
    if (bv === null || bv === undefined) return -1
    return (av - bv) * dir
  })
})

function toggleRow(url) {
  expanded.value = expanded.value.includes(url)
    ? expanded.value.filter(u => u !== url)
    : [...expanded.value, url]
}

function shortUrl(url) {
  if (!url) return '—'
  const s = url.replace('https://artemselifanov.ru', '')
  return s || '/'
}

function fmtInt(v) {
  if (v === null || v === undefined) return '—'
  return v.toLocaleString('ru-RU')
}

function fmtPct(v) {
  if (v === null || v === undefined) return '—'
  return (v * 100).toFixed(1).replace('.', ',') + '%'
}

function fmtPos(v) {
  if (v === null || v === undefined) return '—'
  return v.toLocaleString('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

function fmtDelta(v) {
  if (v === null || v === undefined) return '—'
  return (v > 0 ? '+' : '') + String(v).replace('-', '−')
}

function deltaClass(v) {
  if (v > 0) return 'text-emerald-600'
  if (v < 0) return 'text-red-600'
  return 'text-gray-500'
}

function deltaPosClass(v) {
  if (v === null || v === undefined) return 'text-gray-500'
  if (v < 0) return 'text-emerald-600 font-medium'
  if (v > 0) return 'text-red-600 font-medium'
  return 'text-gray-500'
}

function barPct(v, max) {
  if (!v || !max) return 0
  return Math.max(3, Math.round((v / max) * 100))
}

function handleLogin() {
  isLoggingIn.value = true
  loginError.value = ''

  setTimeout(() => {
    if (password.value === ADMIN_PASSWORD) {
      isAuthenticated.value = true
      localStorage.setItem('admin_authenticated', 'true')
    } else {
      loginError.value = 'Неверный пароль'
    }
    isLoggingIn.value = false
  }, 500)
}

function handleLogout() {
  isAuthenticated.value = false
  localStorage.removeItem('admin_authenticated')
  password.value = ''
}

onMounted(() => {
  if (localStorage.getItem('admin_authenticated') === 'true') {
    isAuthenticated.value = true
  }
})
</script>
