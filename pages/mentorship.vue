<template>
  <div class="min-h-screen bg-white text-gray-900 antialiased overflow-x-hidden">
    <!-- Навигация -->
    <nav
      class="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200"
    >
      <div class="max-w-7xl mx-auto px-6 py-4 flex items-center">
        <a href="/" class="text-sm font-semibold text-gray-900 shrink-0">Артём Селифанов</a>

        <div class="hidden md:flex items-center gap-6 flex-1 justify-center">
          <a href="/" class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Главная</a
          >
          <a href="/networking/" class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Нескучный Нетворкинг</a
          >
          <a href="/business/" class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Бизнес Сетка</a
          >
          <a href="/yappie/" class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Веб-разработка</a
          >
          <a href="/blog/" class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Блог</a
          >
          <a
            href="https://t.me/artemselifanov"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >Связаться</a
          >
        </div>

        <div class="hidden md:block w-[100px] shrink-0"></div>

        <button
          class="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors absolute right-4"
          aria-label="Открыть меню"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <Menu v-if="!isMobileMenuOpen" class="w-6 h-6" />
          <X v-else class="w-6 h-6" />
        </button>
      </div>
    </nav>

    <!-- Мобильное меню -->
    <div v-if="isMobileMenuOpen" class="fixed inset-0 z-[100] md:hidden bg-white flex flex-col">
      <div class="flex-1 flex flex-col justify-center items-center px-6">
        <nav class="flex flex-col gap-8 w-full max-w-xs">
          <a
            v-for="item in mobileMenuItems"
            :key="item.href"
            :href="item.href"
            class="text-3xl font-bold text-gray-900 text-center py-4 hover:text-blue-600 transition-colors"
            @click="isMobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
        </nav>
        <button
          class="mt-12 px-10 py-5 text-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 w-full max-w-xs rounded-md"
          @click="isMobileMenuOpen = false"
        >
          <a href="https://t.me/artemselifanov" target="_blank" rel="noopener noreferrer"
            >Связаться</a
          >
        </button>
      </div>
      <button
        class="absolute top-6 right-6 text-gray-700 p-3 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Закрыть меню"
        @click="isMobileMenuOpen = false"
      >
        <X class="w-8 h-8" />
      </button>
    </div>

    <!-- Хлебные крошки -->
    <nav class="pt-24 pb-6 px-4 md:px-6" aria-label="Breadcrumb">
      <div class="max-w-7xl mx-auto">
        <ol class="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-600">
          <li><a href="/" class="text-gray-600 hover:underline font-bold">Главная</a></li>
          <li class="mx-2 text-gray-600">/</li>
          <li class="font-bold text-gray-600">Менторство</li>
        </ol>
      </div>
    </nav>

    <!-- Hero секция -->
    <main role="main" class="pt-20">
      <section
        class="relative min-h-[80vh] flex items-center px-4 sm:px-6 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100"
      >
        <div class="max-w-7xl mx-auto w-full relative z-10">
          <div class="max-w-4xl mx-auto text-center">
            <div
              class="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-blue-200 rounded-2xl mb-8"
            >
              <span class="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse"></span>
              <span class="text-sm font-medium text-blue-700">Персональная работа 1-на-1</span>
            </div>

            <h1
              class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6"
            >
              Менторская программа<br />
              <span class="text-blue-600">по запуску блога</span>
            </h1>

            <p class="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              5 сессий — от нуля до системы, которая приносит клиентов. За месяц работы один на один
              мы выстроим систему, которая работает — даже если сейчас у вас ноль подписчиков.
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
              <div class="text-center">
                <div class="text-5xl font-black text-gray-900 mb-1">45 000 ₽</div>
                <div class="text-sm text-gray-500">за всю программу</div>
              </div>
              <div class="hidden sm:block w-px h-16 bg-gray-300"></div>
              <div class="text-center">
                <div class="text-5xl font-black text-gray-900 mb-1">1 месяц</div>
                <div class="text-sm text-gray-500">интенсивной работы</div>
              </div>
            </div>

            <a
              href="#contact"
              class="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-blue-600/30"
            >
              Записаться на программу
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </a>

            <p class="text-sm text-gray-400 mt-6">
              ⚡ Только 4 места в месяц — пишу лично с каждым участником
            </p>
          </div>
        </div>
      </section>

      <!-- Проблема -->
      <section class="py-20 md:py-28 px-4 sm:px-6 border-t border-gray-100">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-xl mb-6">
              <Icon name="lucide:circle-alert" class="w-5 h-5 text-red-600" />
              <span class="text-sm font-bold text-red-700 uppercase tracking-wider">Знакомо?</span>
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-6">
              Вы эксперт. Но клиентов из блога — нет
            </h2>
          </div>

          <p class="text-lg text-gray-700 leading-relaxed mb-8">
            Вы знаете своё дело. У вас есть опыт, которым стоит делиться. Но каждый раз, когда дело
            доходит до блога, что-то идёт не так: не знаете, о чём писать, боитесь продавать, не
            понимаете, как превратить подписчиков в клиентов.
          </p>

          <div class="bg-red-50 border border-red-200 rounded-2xl p-6 md:p-8 mb-8">
            <p class="text-lg text-gray-900 font-medium">
              За месяц совместной работы я помогу вам выстроить систему, которая приносит заявки —
              даже если сейчас у вас ноль подписчиков и ни одного поста.
            </p>
          </div>
        </div>
      </section>

      <!-- Результаты -->
      <section
        class="py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-br from-blue-50 via-white to-violet-50"
      >
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-16">
            <div
              class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-blue-200 rounded-2xl mb-6"
            >
              <Icon name="lucide:target" class="w-5 h-5 text-blue-600" />
              <span class="text-sm font-bold text-blue-700 uppercase tracking-wider"
                >Результат</span
              >
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              Что вы получите за 5 сессий
            </h2>
          </div>

          <div class="grid md:grid-cols-2 gap-6">
            <div
              class="group p-8 bg-white border-2 border-gray-200 rounded-[2rem] hover:border-blue-300 hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="lucide:lightbulb" class="w-7 h-7 text-blue-600" />
              </div>
              <h3 class="text-2xl font-bold mb-4">
                Вашу экспертную «фишку» — упакованную и понятную
              </h3>
              <p class="text-gray-600 leading-relaxed">
                Мы найдём то, что отличает вас от сотен других экспертов, и сформулируем это так,
                чтобы человек с первых строк думал: «это про меня». Больше никакого «я помогаю людям
                стать лучше» — только конкретное, цепляющее позиционирование.
              </p>
            </div>

            <div
              class="group p-8 bg-white border-2 border-gray-200 rounded-[2rem] hover:border-blue-300 hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="lucide:calendar" class="w-7 h-7 text-blue-600" />
              </div>
              <h3 class="text-2xl font-bold mb-4">Контент-план на месяц — без выгорания</h3>
              <p class="text-gray-600 leading-relaxed">
                Не список тем «на всякий случай», а рабочая система: что, когда и зачем публиковать.
                Такой план, от которого хочется писать, а не откладывать.
              </p>
            </div>

            <div
              class="group p-8 bg-white border-2 border-gray-200 rounded-[2rem] hover:border-blue-300 hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="lucide:funnel" class="w-7 h-7 text-blue-600" />
              </div>
              <h3 class="text-2xl font-bold mb-4">Простую воронку от поста к заявке</h3>
              <p class="text-gray-600 leading-relaxed">
                Без сложных технических схем. Без чат-ботов, которые надо настраивать неделями.
                Логика, которая работает: человек прочитал пост → заинтересовался → написал вам.
                Всё.
              </p>
            </div>

            <div
              class="group p-8 bg-white border-2 border-gray-200 rounded-[2rem] hover:border-blue-300 hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Icon name="lucide:trending-up" class="w-7 h-7 text-blue-600" />
              </div>
              <h3 class="text-2xl font-bold mb-4">Уверенность в продажах</h3>
              <p class="text-gray-600 leading-relaxed">
                Разберём, почему продавать через блог кажется страшным и навязчивым — и почему это
                иллюзия. Вы научитесь приглашать на встречи и закрывать в работу без спама, без
                давления, без ощущения «я впариваю».
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- План по неделям -->
      <section class="py-20 md:py-28 px-4 sm:px-6 border-t border-gray-100">
        <div class="max-w-5xl mx-auto">
          <div class="text-center mb-16">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-violet-50 rounded-xl mb-6">
              <Icon name="lucide:calendar-days" class="w-5 h-5 text-violet-600" />
              <span class="text-sm font-bold text-violet-700 uppercase tracking-wider"
                >Программа</span
              >
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              Как устроен ваш месяц — по неделям
            </h2>
          </div>

          <div class="space-y-8">
            <!-- Неделя 1 -->
            <div
              class="group relative bg-white border-2 border-gray-200 rounded-[2rem] p-8 md:p-10 hover:border-violet-300 hover:shadow-xl transition-all"
            >
              <div
                class="absolute -top-4 -left-4 w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-white font-black text-lg">1</span>
              </div>
              <div class="ml-8">
                <h3 class="text-2xl font-bold mb-2">Неделя 1 — Фундамент: кто вы и для кого</h3>
                <p class="text-sm text-gray-500 mb-6">Сессия 1 + задания</p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Разбираем вашу экспертизу и находим «фишку», которая выделяет вас среди
                      конкурентов</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Формулируем позиционирование: кто вы, кому помогаете, какой результат
                      даёте</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Определяем вашу целевую аудиторию — не абстрактную, а конкретную</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Пишете первый пост-знакомство по готовой структуре</span
                    >
                  </li>
                </ul>
                <div class="bg-violet-50 rounded-xl p-4">
                  <p class="text-sm text-gray-700">
                    <strong class="text-violet-900">К концу недели:</strong> у вас есть чёткий ответ
                    на вопрос «чем ты занимаешься» — такой, после которого люди говорят «о, мне это
                    надо»
                  </p>
                </div>
              </div>
            </div>

            <!-- Неделя 2 -->
            <div
              class="group relative bg-white border-2 border-gray-200 rounded-[2rem] p-8 md:p-10 hover:border-violet-300 hover:shadow-xl transition-all"
            >
              <div
                class="absolute -top-4 -left-4 w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-white font-black text-lg">2</span>
              </div>
              <div class="ml-8">
                <h3 class="text-2xl font-bold mb-2">Неделя 2 — Контент: система вместо хаоса</h3>
                <p class="text-sm text-gray-500 mb-6">Сессия 2 + задания</p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Разбираем, какие типы контента работают в вашей нише</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Составляем контент-план на месяц: темы, форматы, частота</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Прописываем 3–5 «вечнозелёных» постов, которые всегда актуальны</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Разбираем вашу первую публикацию: что зашло, что доработать</span
                    >
                  </li>
                </ul>
                <div class="bg-violet-50 rounded-xl p-4">
                  <p class="text-sm text-gray-700">
                    <strong class="text-violet-900">К концу недели:</strong> у вас есть план на
                    месяц и понимание, о чём писать, — никогда больше не будете сидеть перед пустым
                    экраном
                  </p>
                </div>
              </div>
            </div>

            <!-- Неделя 3 -->
            <div
              class="group relative bg-white border-2 border-gray-200 rounded-[2rem] p-8 md:p-10 hover:border-violet-300 hover:shadow-xl transition-all"
            >
              <div
                class="absolute -top-4 -left-4 w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-white font-black text-lg">3</span>
              </div>
              <div class="ml-8">
                <h3 class="text-2xl font-bold mb-2">
                  Неделя 3 — Воронка: как блог становится источником клиентов
                </h3>
                <p class="text-sm text-gray-500 mb-6">Сессия 3 + задания</p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Выстраиваем путь читателя от первого поста до заявки</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Настраиваем простой механизм сбора заявок (без технических сложностей)</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Прописываем «продающие» посты, которые не ощущаются как реклама</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Разбираем, как приглашать на бесплатную консультацию органично</span
                    >
                  </li>
                </ul>
                <div class="bg-violet-50 rounded-xl p-4">
                  <p class="text-sm text-gray-700">
                    <strong class="text-violet-900">К концу недели:</strong> воронка настроена,
                    первые потенциальные клиенты уже в ней
                  </p>
                </div>
              </div>
            </div>

            <!-- Неделя 4 -->
            <div
              class="group relative bg-white border-2 border-gray-200 rounded-[2rem] p-8 md:p-10 hover:border-violet-300 hover:shadow-xl transition-all"
            >
              <div
                class="absolute -top-4 -left-4 w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-white font-black text-lg">4</span>
              </div>
              <div class="ml-8">
                <h3 class="text-2xl font-bold mb-2">
                  Неделя 4 — Продажи и система: закрепляем результат
                </h3>
                <p class="text-sm text-gray-500 mb-6">Сессии 4 и 5 + финальный разбор</p>
                <ul class="space-y-3 mb-6">
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Разбираем психологию продаж через контент: почему это не навязчиво</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Учимся вести переписку с потенциальным клиентом до встречи</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Прописываем простой скрипт для продающей консультации</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700"
                      >Финальный аудит всего, что вы внедрили за месяц</span
                    >
                  </li>
                  <li class="flex items-start gap-3">
                    <Icon name="lucide:check" class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span class="text-gray-700">Строим план действий на следующие 2 месяца</span>
                  </li>
                </ul>
                <div class="bg-violet-50 rounded-xl p-4">
                  <p class="text-sm text-gray-700">
                    <strong class="text-violet-900">К концу недели:</strong> вы работаете в системе,
                    а не хаотично. Первые заявки уже есть или вы точно знаете, что сделать, чтобы
                    они появились
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Для кого -->
      <section
        class="py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-br from-gray-50 via-white to-gray-100"
      >
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <div
              class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-2xl mb-6"
            >
              <Icon name="lucide:users" class="w-5 h-5 text-gray-600" />
              <span class="text-sm font-bold text-gray-700 uppercase tracking-wider"
                >Аудитория</span
              >
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              Для кого эта программа
            </h2>
          </div>

          <div class="space-y-4">
            <div class="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <Icon
                name="lucide:check-circle-2"
                class="w-6 h-6 text-green-600 flex-shrink-0 mt-1"
              />
              <p class="text-lg text-gray-700">
                Вы эксперт — коуч, консультант, специалист — и хотите привлекать клиентов через
                личный бренд
              </p>
            </div>
            <div class="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <Icon
                name="lucide:check-circle-2"
                class="w-6 h-6 text-green-600 flex-shrink-0 mt-1"
              />
              <p class="text-lg text-gray-700">
                У вас есть блог или вы только планируете его запустить
              </p>
            </div>
            <div class="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <Icon
                name="lucide:check-circle-2"
                class="w-6 h-6 text-green-600 flex-shrink-0 mt-1"
              />
              <p class="text-lg text-gray-700">Вы устали от хаотичных публикаций без результата</p>
            </div>
            <div class="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <Icon
                name="lucide:check-circle-2"
                class="w-6 h-6 text-green-600 flex-shrink-0 mt-1"
              />
              <p class="text-lg text-gray-700">
                Вы боитесь продавать или не знаете, как делать это экологично
              </p>
            </div>
            <div class="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-200">
              <Icon
                name="lucide:check-circle-2"
                class="w-6 h-6 text-green-600 flex-shrink-0 mt-1"
              />
              <p class="text-lg text-gray-700">Вы готовы внедрять, а не просто слушать</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Формат работы -->
      <section class="py-20 md:py-28 px-4 sm:px-6 border-t border-gray-100">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-xl mb-6">
              <Icon name="lucide:settings" class="w-5 h-5 text-blue-600" />
              <span class="text-sm font-bold text-blue-700 uppercase tracking-wider">Формат</span>
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              Формат работы
            </h2>
          </div>

          <div class="grid sm:grid-cols-2 gap-6">
            <div class="p-8 bg-white border-2 border-gray-200 rounded-[2rem]">
              <div class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon name="lucide:video" class="w-6 h-6 text-blue-600" />
              </div>
              <h3 class="text-xl font-bold mb-2">5 индивидуальных встреч</h3>
              <p class="text-gray-600">
                по 1–1,5 часа — только вы и я, без лишних людей и шаблонных советов
              </p>
            </div>

            <div class="p-8 bg-white border-2 border-gray-200 rounded-[2rem]">
              <div class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon name="lucide:message-circle" class="w-6 h-6 text-blue-600" />
              </div>
              <h3 class="text-xl font-bold mb-2">Поддержка в чате</h3>
              <p class="text-gray-600">
                между сессиями — задаёте вопросы по ходу, не застреваете на внедрении
              </p>
            </div>

            <div class="p-8 bg-white border-2 border-gray-200 rounded-[2rem]">
              <div class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon name="lucide:calendar" class="w-6 h-6 text-blue-600" />
              </div>
              <h3 class="text-xl font-bold mb-2">Продолжительность</h3>
              <p class="text-gray-600">1 месяц интенсивной работы</p>
            </div>

            <div class="p-8 bg-white border-2 border-gray-200 rounded-[2rem]">
              <div class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon name="lucide:clock" class="w-6 h-6 text-blue-600" />
              </div>
              <h3 class="text-xl font-bold mb-2">Старт</h3>
              <p class="text-gray-600">по согласованию, обычно в течение 1–3 дней после оплаты</p>
            </div>
          </div>

          <div class="mt-12 text-center">
            <div
              class="inline-block p-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-[2rem] text-white shadow-2xl"
            >
              <div class="text-5xl font-black mb-2">45 000 ₽</div>
              <div class="text-blue-100">за всю программу</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Что будет после -->
      <section
        class="py-20 md:py-28 px-4 sm:px-6 bg-gradient-to-br from-violet-50 via-white to-blue-50"
      >
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <div
              class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-violet-200 rounded-2xl mb-6"
            >
              <Icon name="lucide:rocket" class="w-5 h-5 text-violet-600" />
              <span class="text-sm font-bold text-violet-700 uppercase tracking-wider"
                >Результат</span
              >
            </div>
          </div>

          <div class="bg-white border-2 border-violet-200 rounded-[2rem] p-8 md:p-12 shadow-xl">
            <p class="text-lg text-gray-700 leading-relaxed mb-6">
              После месяца совместной работы вы либо уже получаете первые заявки из блога, либо
              точно понимаете, почему этого ещё не произошло — и знаете конкретный следующий шаг.
            </p>
            <p class="text-lg text-gray-700 leading-relaxed mb-8">
              Это не марафон, после которого остаётся папка с материалами и ощущение «ну и что
              теперь». Это живая работа, результат которой — система, запущенная вашими руками.
            </p>
            <div class="bg-violet-50 rounded-xl p-6 text-center">
              <p class="text-xl font-bold text-violet-900">
                Это инвестиция в ваш доход. Не расход.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Как попасть -->
      <section class="py-20 md:py-28 px-4 sm:px-6 border-t border-gray-100">
        <div class="max-w-4xl mx-auto">
          <div class="text-center mb-12">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-xl mb-6">
              <Icon name="lucide:door-open" class="w-5 h-5 text-green-600" />
              <span class="text-sm font-bold text-green-700 uppercase tracking-wider">Старт</span>
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4">
              Как попасть в программу
            </h2>
          </div>

          <div class="space-y-6">
            <div
              class="flex items-start gap-6 p-8 bg-white border-2 border-gray-200 rounded-[2rem]"
            >
              <div
                class="flex-shrink-0 w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-2xl font-black text-white">1</span>
              </div>
              <div>
                <h3 class="text-2xl font-bold mb-2">Напишите в Telegram слово «ментор»</h3>
                <p class="text-gray-600">Я отвечу в течение нескольких часов</p>
              </div>
            </div>

            <div
              class="flex items-start gap-6 p-8 bg-white border-2 border-gray-200 rounded-[2rem]"
            >
              <div
                class="flex-shrink-0 w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-2xl font-black text-white">2</span>
              </div>
              <div>
                <h3 class="text-2xl font-bold mb-2">Я задам 2–3 вопроса</h3>
                <p class="text-gray-600">
                  Чтобы понять вашу ситуацию и убедиться, что программа вам подойдёт
                </p>
              </div>
            </div>

            <div
              class="flex items-start gap-6 p-8 bg-white border-2 border-gray-200 rounded-[2rem]"
            >
              <div
                class="flex-shrink-0 w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <span class="text-2xl font-black text-white">3</span>
              </div>
              <div>
                <h3 class="text-2xl font-bold mb-2">
                  Если формат подходит — согласуем дату старта
                </h3>
                <p class="text-gray-600">И начинаем работу</p>
              </div>
            </div>
          </div>

          <div class="mt-12 text-center">
            <a
              href="https://t.me/artemselifanov"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-green-600 hover:bg-green-700 rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-green-600/30"
            >
              <Icon name="lucide:send" class="w-5 h-5" />
              Написать «ментор» в Telegram
            </a>
          </div>
        </div>
      </section>

      <!-- Важно -->
      <section class="py-16 px-4 sm:px-6 bg-gradient-to-br from-amber-50 via-white to-orange-50">
        <div class="max-w-3xl mx-auto">
          <div class="bg-white border-2 border-amber-200 rounded-[2rem] p-8 md:p-10 shadow-xl">
            <div class="flex items-start gap-4 mb-6">
              <Icon name="lucide:triangle-alert" class="w-8 h-8 text-amber-600 flex-shrink-0" />
              <div>
                <h3 class="text-2xl font-bold text-gray-900 mb-2">Важно</h3>
                <p class="text-lg text-gray-700 leading-relaxed">
                  Я работаю только с <strong class="text-amber-600">4 людьми в месяц</strong> — это
                  не маркетинговый приём, а реальное ограничение. Индивидуальная работа требует
                  полного погружения в каждого участника.
                </p>
                <p class="text-lg text-gray-700 leading-relaxed mt-4">
                  Если вы читаете это — скорее всего, место ещё есть. Но лучше написать сейчас, чем
                  потом ждать следующего потока.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Секция контактов -->
      <section
        id="contact"
        class="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-br from-blue-50 via-white to-violet-50"
      >
        <div class="w-full flex justify-center">
          <div class="w-full max-w-2xl space-y-6">
            <div
              class="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
              <Icon name="lucide:mail" class="w-4 h-4 text-blue-600" />
              <span class="text-xs font-bold text-gray-700 uppercase tracking-wider"
                >Записаться на программу</span
              >
            </div>

            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-gray-900">
              Готовы начать менторство?
            </h2>

            <p class="text-lg text-gray-600 leading-relaxed">
              Напишите мне в Telegram или на почту — обсудим ваш опыт, цели и я
              предложу индивидуальный план работы.
            </p>

            <div class="space-y-5">
              <div class="flex items-start gap-4">
                <div
                  class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shadow-sm"
                >
                  <Icon name="lucide:clock" class="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">Быстрый ответ</h3>
                  <p class="text-sm text-gray-600">Отвечаю в течение 24 часов в рабочее время</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div
                  class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shadow-sm"
                >
                  <Icon name="lucide:shield-check" class="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">Конфиденциально</h3>
                  <p class="text-sm text-gray-600">
                    Ваши данные под защитой и не передаются третьим лицам
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div
                  class="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center shadow-sm"
                >
                  <Icon name="lucide:user-check" class="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">Персональный подход</h3>
                  <p class="text-sm text-gray-600">Программа адаптируется под ваш опыт и задачи</p>
                </div>
              </div>
            </div>

            <div class="mt-10 pt-8 border-t border-gray-200">
              <p class="text-sm text-gray-600 mb-4 font-medium">Или напишите напрямую:</p>
              <div class="flex flex-wrap gap-3">
                <a
                  href="https://t.me/artemselifanov"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                >
                  <Icon name="lucide:send" class="w-4 h-4" />
                  Telegram
                </a>
                <a
                  href="mailto:a9535487323@yandex.ru"
                  class="inline-flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg"
                >
                  <Icon name="lucide:at-sign" class="w-4 h-4" />
                  Email
                </a>
              </div>
            </div>
          </div>


        </div>
      </section>
    </main>

    <!-- Футер -->
    <Footer :show-cta="false" />

    <!-- Нижняя навигация для мобильных -->
    <MobileBottomNav theme="light" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import Footer from '~/components/layout/Footer.vue'
import MobileBottomNav from '~/components/layout/MobileBottomNav.vue'
import ContactForm from '~/components/ui/ContactForm.vue'

const isMobileMenuOpen = ref(false)

// SEO
import { breadcrumbSchema, jsonLd, siteUrl } from '~/utils/seo'

useHead({
  title: 'Менторская программа по запуску блога | Артём Селифанов',
  meta: [
    {
      name: 'description',
      content:
        '5 сессий 1-на-1 по запуску блога за 45 000 ₽. От позиционирования до первых клиентов. Персональная работа + поддержка в чате.',
    },
    {
      name: 'keywords',
      content:
        'менторство блог, запуск блога ментор, персональная работа, блог с нуля, клиенты из блога, Telegram канал',
    },
    { name: 'robots', content: 'index, follow' },
  ],
  link: [{ rel: 'canonical', href: 'https://artemselifanov.ru/mentorship/' }],
  script: [
    {
      key: 'mentorship-breadcrumbs-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd(
        breadcrumbSchema([
          { label: 'Главная', href: `${siteUrl}/` },
          { label: 'Менторство' },
        ])
      ),
    },
    {
      key: 'mentorship-person-schema',
      type: 'application/ld+json',
      innerHTML: jsonLd({
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${siteUrl}/mentorship/#mentor`,
        name: 'Артём Селифанов',
        url: `${siteUrl}/mentorship/`,
        jobTitle: 'Ментор по запуску блога и личному бренду',
        description:
          'Менторская программа по запуску блога: 5 сессий 1-на-1 от позиционирования до первых клиентов, персональная работа и поддержка в чате.',
        knowsAbout: [
          'Запуск блога',
          'Позиционирование личного бренда',
          'Контент-маркетинг',
          'Продвижение в Telegram',
        ],
        sameAs: ['https://t.me/artemselifanov'],
        inLanguage: 'ru-RU',
        offers: {
          '@type': 'Offer',
          price: '45000',
          priceCurrency: 'RUB',
          url: `${siteUrl}/mentorship/`,
          itemOffered: {
            '@type': 'Service',
            name: 'Менторская программа по запуску блога',
          },
        },
      }),
    },
  ],
})

useSeoMeta({
  ogTitle: 'Менторская программа по запуску блога | Артём Селифанов',
  ogDescription:
    '5 сессий 1-на-1 по запуску блога за 45 000 ₽. От позиционирования до первых клиентов.',
  ogType: 'website',
  ogUrl: 'https://artemselifanov.ru/mentorship/',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Менторская программа по запуску блога | Артём Селифанов',
  twitterDescription:
    '5 сессий 1-на-1 по запуску блога за 45 000 ₽. От позиционирования до первых клиентов.',
})

// Меню
const mobileMenuItems = [
  { label: 'Главная', href: '/' },
  { label: 'Нескучный Нетворкинг', href: '/networking/' },
  { label: 'Бизнес Сетка', href: '/business/' },
  { label: 'Веб-разработка', href: '/yappie/' },
  { label: 'Блог', href: '/blog/' },
]
</script>
