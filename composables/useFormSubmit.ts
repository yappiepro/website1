import { computed, onMounted, ref } from 'vue'

type Lead = { name: string; contact: string; message: string; website: string }
type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const LAST_SUBMISSION_KEY = 'contact-form-last-success'
const COOLDOWN_MS = 60_000

export function useFormSubmit() {
  const config = useRuntimeConfig()
  const route = useRoute()
  const status = ref<FormStatus>('idle')
  const errorMessage = ref('')
  const isLoading = computed(() => status.value === 'loading')
  let mountedAt = 0
  let interacted = false
  let lastSuccess = 0

  onMounted(() => { mountedAt = Date.now() })

  function markInteraction(event: Event) {
    if (event.isTrusted) interacted = true
  }

  async function submit(data: Lead) {
    if (isLoading.value) return false
    status.value = 'loading'
    errorMessage.value = ''

    if (!mountedAt || Date.now() - mountedAt < 2500 || !interacted || data.website.trim()) {
      status.value = 'success'
      return true
    }

    try {
      try {
        lastSuccess = Math.max(lastSuccess, Number(localStorage.getItem(LAST_SUBMISSION_KEY)) || 0)
      } catch { /* Storage can be unavailable in private browsing. */ }
      if (Date.now() - lastSuccess < COOLDOWN_MS) {
        errorMessage.value = 'Заявка уже отправлена. Повторно отправить можно через минуту.'
        status.value = 'error'
        return false
      }
      const endpoint = config.public.formEndpoint
      if (typeof endpoint !== 'string' || !endpoint) throw new Error('Form endpoint is not configured')
      const source = new URL(route.path, window.location.origin).href
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Form-Source': 'artemselifanov-web' },
        body: JSON.stringify({ ...data, source }),
      })
      if (response.status !== 200 || (await response.json())?.ok !== true) throw new Error(`Form request failed: ${response.status}`)
      lastSuccess = Date.now()
      try { localStorage.setItem(LAST_SUBMISSION_KEY, String(lastSuccess)) } catch { /* See above. */ }
      status.value = 'success'
      try {
        const analytics = window as unknown as { ym?: (...args: unknown[]) => void; dataLayer?: unknown[] }
        analytics.ym?.(Number(config.public.yandexMetrikaId), 'reachGoal', 'contact_form_submit')
        if (analytics.dataLayer) {
          function gtag(..._args: unknown[]) { analytics.dataLayer?.push(arguments) }
          gtag('event', 'contact_form_submit', { form_source: source })
        }
      } catch { /* Analytics must not turn a successful submission into an error. */ }
      return true
    } catch {
      status.value = 'error'
      errorMessage.value = 'Не удалось отправить заявку. Попробуйте позже или напишите в Telegram.'
      return false
    }
  }

  return { status, errorMessage, isLoading, markInteraction, submit }
}
