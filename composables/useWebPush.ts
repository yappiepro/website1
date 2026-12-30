function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padded = (base64 + '='.repeat((4 - base64.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(padded)
  return Uint8Array.from(raw, character => character.charCodeAt(0))
}

export function useWebPush() {
  const config = useRuntimeConfig()
  const isSupported = ref(false)
  const isSubscribed = ref(false)
  const permissionState = ref<NotificationPermission>('default')
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  async function saveSubscription(subscription: PushSubscription) {
    const response = await fetch(config.public.pushFunctionUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'subscribe', subscription: subscription.toJSON() }),
    })
    if (!response.ok) throw new Error('Не удалось сохранить подписку. Попробуйте ещё раз.')
  }

  async function checkSubscription() {
    if (import.meta.server) return
    isSupported.value = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window
    if (!isSupported.value) return
    permissionState.value = Notification.permission
    try {
      const registration = await navigator.serviceWorker.getRegistration()
      const subscription = await registration?.pushManager.getSubscription()
      if (subscription && permissionState.value === 'granted' && config.public.pushFunctionUrl && config.public.vapidPublicKey) {
        isLoading.value = true
        await saveSubscription(subscription)
        isSubscribed.value = true
      }
    } catch {
      error.value = 'Не удалось проверить подписку. Попробуйте ещё раз.'
    } finally {
      isLoading.value = false
    }
  }

  async function subscribe() {
    if (import.meta.server || !isSupported.value || isLoading.value) return
    isLoading.value = true
    error.value = null
    try {
      if (!config.public.pushFunctionUrl || !config.public.vapidPublicKey) {
        throw new Error('Уведомления пока не настроены.')
      }
      permissionState.value = await Notification.requestPermission()
      if (permissionState.value !== 'granted') return
      const registration = await navigator.serviceWorker.ready
      const subscription = await registration.pushManager.getSubscription() || await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(config.public.vapidPublicKey),
      })
      await saveSubscription(subscription)
      isSubscribed.value = true
    } catch (cause) {
      error.value = cause instanceof Error && cause.message === 'Уведомления пока не настроены.'
        ? cause.message
        : 'Не удалось подключить уведомления. Попробуйте ещё раз.'
    } finally {
      isLoading.value = false
    }
  }

  onMounted(checkSubscription)
  return { isSupported, isSubscribed, permissionState, isLoading, error, checkSubscription, subscribe }
}
