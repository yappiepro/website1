export default defineNuxtPlugin(() => {
  if (!('serviceWorker' in navigator)) {
    return
  }

  const hadController = Boolean(navigator.serviceWorker.controller)

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) {
      return
    }
    const lastReload = Number(sessionStorage.getItem('pwa-reload-at') || 0)
    if (Date.now() - lastReload < 20000) {
      return
    }
    sessionStorage.setItem('pwa-reload-at', String(Date.now()))
    window.location.reload()
  })

  const checkUpdate = () => {
    navigator.serviceWorker
      .getRegistration()
      .then(registration => registration?.update())
      .catch(() => {})
  }

  checkUpdate()
  setInterval(checkUpdate, 60000)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkUpdate()
    }
  })
  window.addEventListener('focus', checkUpdate)
})
