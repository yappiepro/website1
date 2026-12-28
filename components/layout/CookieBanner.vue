<template>
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="translate-y-full opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition ease-in duration-300"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-full opacity-0"
  >
    <div
      v-if="isVisible && !isAccepted"
      class="cookie-banner fixed bottom-0 left-0 right-0 z-50"
      :class="isBlog ? 'is-editorial' : 'bg-gray-900/95 backdrop-blur-md border-t border-gray-700 shadow-2xl'"
    >
      <div class="cookie-inner max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <!-- Текст -->
          <div class="flex-1">
            <h2 v-if="isBlog" class="cookie-title">Мы используем cookies</h2>
            <p class="text-sm sm:text-base text-gray-200 leading-relaxed">
              Мы используем файлы <strong>cookies</strong> и сервис <strong>Яндекс.Метрика</strong> для анализа посещаемости и улучшения работы сайта.
              Продолжая использовать сайт, вы соглашаетесь с нашей
              <a href="/cookie/" class="text-violet-400 hover:text-violet-300 underline">политикой cookies</a>.
            </p>
          </div>

          <!-- Кнопки -->
          <div class="flex items-center gap-3 flex-shrink-0">
            <button
              @click="acceptCookies"
              class="cookie-accept px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 rounded-lg transition-all whitespace-nowrap"
            >
              Принять все
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const route = useRoute()
const isBlog = computed(() => /^\/blog2(?:\/|$)/.test(route.path))

const isVisible = ref(false)
const isAccepted = ref(false)

const COOKIE_ACCEPTED_KEY = 'cookie-accepted'

onMounted(() => {
  // Проверяем, было ли уже дано согласие
  const accepted = localStorage.getItem(COOKIE_ACCEPTED_KEY)
  
  if (!accepted) {
    // Показываем баннер с задержкой
    setTimeout(() => {
      isVisible.value = true
    }, 1000)
  } else {
    isAccepted.value = true
  }
})

function acceptCookies() {
  localStorage.setItem(COOKIE_ACCEPTED_KEY, 'true')
  isAccepted.value = true
  isVisible.value = false
  
  // Уведомляем Яндекс.Метрику о согласии (если нужно)
  if (window.ym) {
    // Метрика уже инициализирована, но можно отправить событие
    window.ym(107703484, 'userParams', { cookiesAccepted: true })
  }
}
</script>

<style scoped>
.cookie-banner.is-editorial {
  background: #fff;
  color: #171817;
  border-top: 2px solid #171817;
  font-family: Manrope, Arial, sans-serif;
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
.is-editorial .cookie-inner {
  max-width: none;
  padding: 18px clamp(18px, 3.5vw, 64px);
}
.is-editorial .cookie-title {
  margin: 0 0 4px;
  font-size: 19px;
  line-height: 1.25;
  font-weight: 800;
}
.is-editorial p { color: #555854; font-size: 14px; line-height: 1.5; margin: 0; }
.is-editorial p a { color: #254bd8; text-decoration: underline; text-underline-offset: 3px; }
.is-editorial .cookie-accept {
  background: #254bd8;
  color: #fff;
  border: 0;
  border-radius: 2px;
  min-height: 44px;
  padding: 10px 20px;
  font-weight: 800;
  cursor: pointer;
}
.is-editorial .cookie-accept:hover { background: #1739b5; }
.is-editorial :is(a, button):focus-visible { outline: 2px solid #171817; outline-offset: 3px; }
@media (max-width: 640px) {
  .cookie-banner.is-editorial { max-height: 60dvh; overflow-y: auto; padding: 0 0 env(safe-area-inset-bottom, 0px); }
  .is-editorial .cookie-inner { padding: 12px 16px; }
  .is-editorial p { font-size: 13px; line-height: 1.4; }
  .is-editorial .cookie-accept { min-height: 44px; }
  .is-editorial .cookie-title { font-size: 17px; }
}
/* Адаптация для мобильных */
@media (max-width: 640px) {
  .cookie-banner:not(.is-editorial) {
    padding: 1rem;
  }
}
</style>
