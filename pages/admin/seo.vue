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
          <div class="flex items-center gap-2">
            <button
              @click="refreshData"
              :disabled="refreshing"
              class="px-4 py-2 rounded-lg bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ refreshing ? 'Обновляю…' : 'Обновить данные' }}
            </button>
            <button
              @click="handleLogout"
              class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-all"
            >
              Выйти
            </button>
          </div>
        </div>
      </nav>

      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        <div
          v-if="refreshMsg"
          class="rounded-xl border p-4 text-sm leading-relaxed"
          :class="refreshOk === true ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : refreshOk === false ? 'bg-red-50 border-red-200 text-red-900' : 'bg-gray-50 border-gray-200 text-gray-800'"
        >
          <div class="flex items-start justify-between gap-4">
            <p class="whitespace-pre-line">{{ refreshMsg }}</p>
            <button @click="refreshMsg = ''" class="text-gray-400 hover:text-gray-700 shrink-0" aria-label="Закрыть">✕</button>
          </div>
          <ul v-if="refreshSteps.length" class="mt-2 space-y-1">
            <li v-for="s in refreshSteps" :key="s.step">
              <span :class="s.ok ? 'text-emerald-700' : 'text-red-700'">{{ s.ok ? '✓' : '✗' }}</span>
              <span class="font-medium"> {{ s.step }}</span>
              <span v-if="s.tail" class="block text-xs opacity-70 whitespace-pre-line mt-0.5">{{ s.tail }}</span>
            </li>
          </ul>
          <button
            v-if="refreshOk === false"
            @click="copyCommands"
            class="mt-3 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-medium hover:bg-gray-800"
          >
            {{ copied ? 'Скопировано' : 'Скопировать команды обновления' }}
          </button>
          <p v-if="refreshOk === false" class="mt-2 text-xs opacity-70 font-mono break-all">{{ REFRESH_CMDS }}</p>
        </div>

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

        <div v-if="indexing" class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Индексация Google</h2>
            <p class="text-sm text-gray-500 mb-4">Проверка по sitemap (URL Inspection API) на {{ fmtDateRu(indexing.checkedAt) }}</p>
            <div class="flex items-baseline gap-6 flex-wrap mb-3">
              <div>
                <span class="text-3xl font-bold text-emerald-600">{{ indexing.indexed }}</span>
                <span class="text-sm text-gray-500 ml-2">в индексе</span>
              </div>
              <div>
                <span class="text-3xl font-bold text-red-600">{{ indexing.notIndexedCount }}</span>
                <span class="text-sm text-gray-500 ml-2">не в индексе</span>
              </div>
              <div>
                <span class="text-3xl font-bold text-gray-900">{{ indexing.total }}</span>
                <span class="text-sm text-gray-500 ml-2">проверено</span>
              </div>
            </div>
            <div class="h-3 bg-red-100 rounded overflow-hidden mb-5">
              <div class="h-3 bg-emerald-500" :style="{ width: Math.round(indexing.indexed / indexing.total * 100) + '%' }" />
            </div>
            <ul class="space-y-3">
              <li v-for="g in reasonGroups" :key="g.key">
                <div class="flex items-baseline justify-between gap-3">
                  <span class="text-sm font-medium text-gray-900">{{ g.label }}</span>
                  <span class="text-sm font-bold text-gray-900 whitespace-nowrap">{{ g.count }}</span>
                </div>
                <p class="text-xs text-gray-500 mt-0.5 leading-relaxed">{{ g.advice }}</p>
              </li>
            </ul>
            <p class="text-xs text-gray-400 mt-4">Из не проиндексированных нет и в Яндексе: {{ indexing.bothMissingYandexCount }} · всем {{ indexing.notIndexedCount }} отправлено уведомление в Indexing API (принято Google, индексацию не гарантирует) — эффект смотреть повторной проверкой через 3–7 дней.</p>
          </section>

          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">На что смотреть</h2>
            <p class="text-sm text-gray-500 mb-4">Сигналы из таблицы страниц, куда копать в первую очередь</p>
            <ul class="space-y-3 text-sm">
              <li class="flex items-baseline justify-between gap-3">
                <span class="text-gray-700">Страниц без входящих внутренних ссылок (сироты) <span class="text-gray-400">— проверить перелинковку</span></span>
                <span class="font-bold text-gray-900 whitespace-nowrap">{{ insights.orphans }}</span>
              </li>
              <li class="flex items-baseline justify-between gap-3">
                <span class="text-gray-700">Показы &gt; 100, кликов 0, позиция хуже 11 <span class="text-gray-400">— кандидаты на правку Title/H1 под CTR</span></span>
                <span class="font-bold text-gray-900 whitespace-nowrap">{{ insights.ctrCandidates }}</span>
              </li>
              <li class="flex items-baseline justify-between gap-3">
                <span class="text-gray-700">Не в индексе, но уже с показами в GSC <span class="text-gray-400">— в приоритет на доработку</span></span>
                <span class="font-bold text-gray-900 whitespace-nowrap">{{ insights.notIndexedWithImpressions }}</span>
              </li>
              <li class="flex items-baseline justify-between gap-3">
                <span class="text-gray-700">Расхождений canonical с Google <span class="text-gray-400">— по проверке равно 0, источник проблем не здесь</span></span>
                <span class="font-bold text-gray-900 whitespace-nowrap">{{ indexing.canonMismatchCount }}</span>
              </li>
              <li class="flex items-baseline justify-between gap-3">
                <span class="text-gray-700">Не в индексе и нет в таблице страниц <span class="text-gray-400">— добавить в pages.csv</span></span>
                <span class="font-bold text-gray-900 whitespace-nowrap">{{ insights.notInTable }}</span>
              </li>
            </ul>
          </section>
        </div>

        <section v-if="indexing" class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 overflow-x-auto">
          <h2 class="text-lg font-bold text-gray-900 mb-1">Не в индексе — над чем работать</h2>
          <p class="text-sm text-gray-500 mb-4">Все {{ indexing.notIndexedCount }} страниц из проверки по sitemap, сгруппированы по причине сверху вниз</p>
          <table class="min-w-full text-sm">
            <thead>
              <tr class="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
                <th class="py-2 pr-3">Страница</th>
                <th class="py-2 px-3">Причина</th>
                <th class="py-2 px-3">Краул</th>
                <th class="py-2 px-3">Яндекс</th>
                <th class="py-2 px-3 text-right">Клики / Показы / Поз. G</th>
                <th class="py-2 pl-3">Что делать</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="r in notIndexed" :key="r.path" class="hover:bg-gray-50 align-top">
                <td class="py-2.5 pr-3">
                  <a :href="r.url" target="_blank" rel="noopener" class="font-medium text-gray-900 hover:underline">{{ r.page || r.path }}</a>
                  <span class="block text-xs text-gray-400 truncate max-w-[280px]">{{ r.path }}</span>
                  <span v-if="!r.inTable" class="inline-block mt-1 px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs">нет в таблице</span>
                </td>
                <td class="py-2.5 px-3 whitespace-nowrap">
                  <span class="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-xs font-medium">{{ coverageLabel(r.coverage) }}</span>
                  <span v-if="r.canonMismatch" class="block text-xs text-red-600 mt-1">canonical расходится с Google</span>
                </td>
                <td class="py-2.5 px-3 text-gray-600 whitespace-nowrap">
                  {{ r.lastCrawl ? fmtDateRu(r.lastCrawl) : 'не краулилась' }}
                  <span v-if="r.notified" class="block text-xs text-gray-400">уведомлено {{ fmtDateRu(r.notified) }}</span>
                </td>
                <td class="py-2.5 px-3 whitespace-nowrap">
                  <span v-if="r.bothMissingYandex" class="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-xs font-medium">нет и в Яндексе</span>
                  <span v-else class="text-gray-400">—</span>
                </td>
                <td class="py-2.5 px-3 text-right text-gray-600 whitespace-nowrap">
                  <template v-if="r.inTable">{{ fmtInt(r.clicksG) }} / {{ fmtInt(r.impressionsG) }} / {{ fmtPos(r.posG) }}</template>
                  <template v-else>—</template>
                </td>
                <td class="py-2.5 pl-3 text-gray-600 leading-relaxed min-w-[240px]">{{ adviceShort(r.coverage) }}</td>
              </tr>
            </tbody>
          </table>
        </section>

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

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Топ-10 по кликам · Google</h2>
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
                <div v-if="r.topQueriesG && r.topQueriesG.length" class="text-xs text-gray-500 mt-0.5 truncate">топ-запрос: «{{ r.topQueriesG[0].q }}» · клики {{ fmtInt(r.topQueriesG[0].clicks) }} · позиция {{ fmtPos(r.topQueriesG[0].pos) }}</div>
              </li>
            </ul>
          </section>

          <section class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <h2 class="text-lg font-bold text-gray-900 mb-1">Топ-10 · Яндекс</h2>
            <p class="text-sm text-gray-500 mb-4">Яндекс.Вебмастер, окно ~2 недели; сортировка по кликам, затем по показам</p>
            <ul class="space-y-3">
              <li v-for="r in yandexTop10" :key="r.url">
                <div class="flex items-baseline justify-between gap-3">
                  <a :href="r.url" target="_blank" rel="noopener" class="text-sm font-medium text-gray-900 hover:underline truncate">{{ shortUrl(r.url) }}</a>
                  <span class="text-sm font-bold text-gray-900 whitespace-nowrap">{{ fmtInt(r.clicksY) }} клик.</span>
                </div>
                <div class="h-2 bg-gray-100 rounded mt-1">
                  <div class="h-2 bg-purple-600 rounded" :style="{ width: barPct(Math.max(r.clicksY || 0, r.impressionsY || 0), yandexTopMax) + '%' }" />
                </div>
                <div class="text-xs text-gray-400 mt-0.5">показы {{ fmtInt(r.impressionsY) }} · позиция {{ fmtPos(r.posY) }} · Google: клики {{ fmtInt(r.clicksG) }}, позиция {{ fmtPos(r.posG) }}</div>
                <div v-if="r.popularQueryY" class="text-xs text-gray-500 mt-0.5 truncate">популярный запрос: «{{ r.popularQueryY }}»</div>
              </li>
              <li v-if="yandexTop10.length === 0" class="text-sm text-gray-500">Нет данных Яндекса по страницам</li>
            </ul>
          </section>
        </div>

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
              <option value="clicksY">Клики Яндекс</option>
              <option value="posY">Позиция Яндекс (лучшие)</option>
              <option value="deltaClicks">Δ клики</option>
              <option value="deltaPos">Δ позиция</option>
            </select>
            <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input v-model="onlyImpressions" type="checkbox" class="w-4 h-4 accent-gray-900" />
              Только с показами
            </label>
            <label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input v-model="onlyNotIndexed" type="checkbox" class="w-4 h-4 accent-red-600" />
              Только не в индексе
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
                  <th class="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Индекс G</th>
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
                    <td class="px-4 py-3 text-sm whitespace-nowrap">
                      <span v-if="r.indexed === true" class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">В индексе</span>
                      <span v-else-if="r.indexed === false" class="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-xs font-medium">Нет</span>
                      <span v-else class="text-gray-400">—</span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-900 text-right font-medium whitespace-nowrap">{{ fmtInt(r.clicksG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtInt(r.impressionsG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtPct(r.ctrG) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtPos(r.posG) }}</td>
                    <td class="px-4 py-3 text-sm text-right font-medium whitespace-nowrap" :class="deltaClass(r.deltaClicks)">{{ fmtDelta(r.deltaClicks) }}</td>
                    <td class="px-4 py-3 text-sm text-right whitespace-nowrap" :class="deltaPosClass(r.deltaPos)">{{ fmtDelta(r.deltaPos) }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500 text-right whitespace-nowrap">{{ fmtInt(r.clicksY) }} / {{ fmtPos(r.posY) }}</td>
                  </tr>
                  <tr v-if="expanded.includes(r.url)" class="bg-gray-50">
                    <td colspan="10" class="px-6 py-4">
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                        <div v-if="r.coverage">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Индексация Google</div>
                          <p class="text-gray-800 font-medium">{{ coverageLabel(r.coverage) }}</p>
                          <p class="text-gray-500 text-xs mt-0.5">
                            краул: {{ r.lastCrawl ? fmtDateRu(r.lastCrawl) : 'нет' }}
                            <span v-if="r.notified"> · уведомлено {{ fmtDateRu(r.notified) }}</span>
                            <span v-if="r.canonMismatch" class="text-red-600 font-medium"> · canonical пользователя отличается от Google</span>
                          </p>
                          <p v-if="r.indexed === false" class="text-gray-600 text-xs mt-1 leading-relaxed">{{ adviceShort(r.coverage) }}</p>
                        </div>
                        <div v-if="r.popularQueryY">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Популярный запрос в Яндексе</div>
                          <p class="text-gray-800">«{{ r.popularQueryY }}»</p>
                          <p class="text-gray-500 text-xs mt-0.5">клики {{ fmtInt(r.clicksY) }} · показы {{ fmtInt(r.impressionsY) }} · позиция {{ fmtPos(r.posY) }} (окно ~2 недели)</p>
                        </div>
                        <div v-if="r.queries && r.queries.length">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Запросы, на которые приходит</div>
                          <div class="flex flex-wrap gap-1.5">
                            <span v-for="q in r.queries" :key="q" class="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700 text-xs">{{ q }}</span>
                          </div>
                        </div>
                        <div v-if="r.yandexDaily && r.yandexDaily.length" class="md:col-span-2">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Динамика в Яндексе · показы по дням (~2 недели)</div>
                          <div class="flex items-end gap-1 h-24 border-b border-gray-200 pb-0">
                            <div
                              v-for="d in r.yandexDaily"
                              :key="d.date"
                              class="flex-1 h-full flex items-end justify-center"
                              :title="`${fmtDateRu(d.date)}: клики ${fmtInt(d.clicks)}, показы ${fmtInt(d.impressions)}, позиция ${fmtPos(d.pos)}`"
                            >
                              <div class="w-full max-w-[22px] bg-violet-500/80 rounded-t" :style="{ height: barPct(d.impressions, trendMax(r)) + '%' }"></div>
                            </div>
                          </div>
                          <p class="text-gray-500 text-xs mt-1.5">
                            {{ fmtDateRu(r.yandexDaily[0].date) }} — {{ fmtDateRu(r.yandexDaily[r.yandexDaily.length - 1].date) }}
                            · клики {{ fmtInt(r.yandexDaily.reduce((s, d) => s + (d.clicks || 0), 0)) }}
                            · показы {{ fmtInt(r.yandexDaily.reduce((s, d) => s + (d.impressions || 0), 0)) }}
                            · позиция {{ fmtPos(r.yandexDaily[0].pos) }} → {{ fmtPos(r.yandexDaily[r.yandexDaily.length - 1].pos) }}
                          </p>
                        </div>
                        <div v-if="r.topQueriesG && r.topQueriesG.length" class="md:col-span-2">
                          <div class="text-gray-500 text-xs uppercase tracking-wider mb-1">Топ запросов в Google · клики / показы / позиция</div>
                          <table class="min-w-full text-sm">
                            <tbody class="divide-y divide-gray-100">
                              <tr v-for="q in r.topQueriesG.slice(0, 7)" :key="q.q" class="hover:bg-white">
                                <td class="py-1.5 pr-3 text-gray-800">{{ q.q }}</td>
                                <td class="py-1.5 px-3 text-right text-gray-600 whitespace-nowrap">{{ fmtInt(q.clicks) }}</td>
                                <td class="py-1.5 px-3 text-right text-gray-600 whitespace-nowrap">{{ fmtInt(q.impressions) }}</td>
                                <td class="py-1.5 pl-3 text-right text-gray-600 whitespace-nowrap">{{ fmtPos(q.pos) }}</td>
                              </tr>
                            </tbody>
                          </table>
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
const onlyNotIndexed = ref(false)
const sortKey = ref('clicksG')
const expanded = ref([])
const refreshing = ref(false)
const refreshMsg = ref('')
const refreshOk = ref(null)
const refreshSteps = ref([])
const copied = ref(false)
const REFRESH_CMDS = 'python3 SEO/export-gsc.py && python3 SEO/export-webmaster-pages.py && python3 SEO/export-pages-json.py'
const REFRESH_AGENT_URL = 'http://127.0.0.1:8765/refresh'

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

const yandexTop10 = computed(() => rows
  .filter(r => r.clicksY !== null || r.posY !== null || r.impressionsY !== null)
  .sort((a, b) => (b.clicksY || 0) - (a.clicksY || 0) || (b.impressionsY || 0) - (a.impressionsY || 0) || (a.posY ?? 999) - (b.posY ?? 999))
  .slice(0, 10))
const yandexTopMax = computed(() => Math.max(1, ...yandexTop10.value.map(r => Math.max(r.clicksY || 0, r.impressionsY || 0))))

const indexing = seoData.indexing || null
const notIndexed = computed(() => indexing ? indexing.notIndexed : [])

const REASON_ORDER = [
  'URL is unknown to Google',
  'Discovered - currently not indexed',
  'Crawled - currently not indexed',
]
const REASON_LABELS = {
  'Submitted and indexed': 'В индексе',
  'URL is unknown to Google': 'Неизвестна Google',
  'Discovered - currently not indexed': 'Найдена по ссылкам, ещё не краулилась',
  'Crawled - currently not indexed': 'Краулилась, не проиндексирована',
}
const REASON_ADVICE = {
  'URL is unknown to Google': 'Google ещё не знает адрес: страница есть в sitemap, но на неё нет или почти нет ссылок с проиндексированных страниц. Смотреть: входящие внутренние ссылки в раскрытии строки таблицы ниже; добавить перелинковку с сильных статей и ждать краула после уведомления.',
  'Discovered - currently not indexed': 'Google знает адрес (из ссылок или sitemap), но ещё не краулил страницу. Смотреть: приоритет в перелинковке — ссылки с посещаемых страниц; краул обычно подтягивается сам после уведомления.',
  'Crawled - currently not indexed': 'Google краулил страницу и не взял её в индекс, при этом запрета нет (indexed allowed, canonical совпадает — расхождений 0). Смотреть: дубли и тонкость контента, соответствие Title/H1 запросу, перелинковку; после правок — повторная проверка.',
}
const REASON_ADVICE_SHORT = {
  'URL is unknown to Google': 'Добавить входящие ссылки с проиндексированных страниц, ждать краула',
  'Discovered - currently not indexed': 'Поднять приоритет перелинковкой, ждать краула',
  'Crawled - currently not indexed': 'Смотреть контент, дубли и перелинковку; canonical в порядке',
}

const reasonGroups = computed(() => REASON_ORDER
  .map(key => ({
    key,
    label: REASON_LABELS[key] || key,
    advice: REASON_ADVICE[key] || '',
    count: notIndexed.value.filter(r => r.coverage === key).length,
  }))
  .filter(g => g.count > 0))

const insights = computed(() => ({
  orphans: rows.filter(r => r.inLinks === 0).length,
  ctrCandidates: rows.filter(r => !r.clicksG && (r.impressionsG || 0) > 100 && (r.posG || 0) > 11).length,
  notIndexedWithImpressions: notIndexed.value.filter(r => (r.impressionsG || 0) > 0).length,
  notInTable: notIndexed.value.filter(r => !r.inTable).length,
}))

function coverageLabel(coverage) {
  return REASON_LABELS[coverage] || coverage || '—'
}

function adviceShort(coverage) {
  return REASON_ADVICE_SHORT[coverage] || '—'
}

function fmtDateRu(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })
}

const filteredRows = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = rows.filter((r) => {
    if (clusterFilter.value !== 'all' && (r.cluster || '') !== clusterFilter.value) return false
    if (onlyImpressions.value && !(r.impressionsG > 0)) return false
    if (onlyNotIndexed.value && r.indexed !== false) return false
    if (!q) return true
    const hay = [r.url, r.title, r.h1, r.cluster, r.page].join(' ').toLowerCase()
    return hay.includes(q)
  })
  const key = sortKey.value
  const dir = key === 'posG' || key === 'posY' || key === 'deltaPos' ? 1 : -1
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

function trendMax(r) {
  if (!r.yandexDaily || !r.yandexDaily.length) return 1
  return Math.max(1, ...r.yandexDaily.map(d => d.impressions || 0))
}

async function refreshData() {
  if (refreshing.value) return
  refreshing.value = true
  refreshOk.value = null
  refreshSteps.value = []
  copied.value = false
  refreshMsg.value = 'Запускаю обновление через локальный агент на этом Mac…\nШаги: Google (GSC) → Яндекс.Вебмастер по страницам → конвертер в data/seo-pages.json. Это может занять несколько минут.'
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 600000)
  try {
    const resp = await fetch(REFRESH_AGENT_URL, { method: 'POST', signal: controller.signal })
    const data = await resp.json().catch(() => null)
    if (data && data.steps) refreshSteps.value = data.steps
    if (resp.ok && data && data.ok) {
      refreshOk.value = true
      refreshMsg.value += '\n\nГотово: data/seo-pages.json обновлён локально. Теперь закоммить его и запушь в main — после деплоя страница покажет свежие данные (сейчас на экране снимок на момент сборки).'
    } else {
      refreshOk.value = false
      refreshMsg.value += `\n\nАгент ответил ошибкой (${resp.status})${data && data.error ? ': ' + data.error : ''}. Проверь шаги выше или обнови вручную командами ниже.`
    }
  } catch (e) {
    refreshOk.value = false
    const aborted = e && e.name === 'AbortError'
    refreshMsg.value = `Локальный агент недоступен${aborted ? ' (превышено время ожидания)' : ''}. Статический сайт не может сам запускать скрипты — запусти агент на этом Mac одной командой в терминале:\npython3 SEO/refresh-server.py\n\n…или выполни обновление вручную — кнопка ниже скопирует команды, после них закоммить data/seo-pages.json и запушь.`
  } finally {
    clearTimeout(timer)
    refreshing.value = false
  }
}

async function copyCommands() {
  try {
    await navigator.clipboard.writeText(REFRESH_CMDS)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = REFRESH_CMDS
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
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
