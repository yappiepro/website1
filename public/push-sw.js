self.addEventListener('push', event => {
  let payload = {}
  try {
    payload = event.data?.json() || {}
  } catch {
    payload = { body: event.data?.text() || '' }
  }
  if (!payload || typeof payload !== 'object') payload = {}

  event.waitUntil(self.registration.showNotification(payload.title || 'Новая статья', {
    body: payload.body || '',
    icon: payload.icon || '/favicons/android-chrome-192x192.png',
    data: { url: payload.url || '/' },
  }))
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil((async () => {
    let targetUrl
    try {
      targetUrl = new URL(event.notification.data?.url || '/', self.location.origin)
      if (targetUrl.origin !== self.location.origin) targetUrl = new URL('/', self.location.origin)
    } catch {
      targetUrl = new URL('/', self.location.origin)
    }
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const matchingWindow = windows.find(client => client.url === targetUrl.href)
    if (matchingWindow) return matchingWindow.focus()
    return self.clients.openWindow(targetUrl.href)
  })())
})
