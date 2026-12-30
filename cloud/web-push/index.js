const { createHash, timingSafeEqual } = require('node:crypto')
const webpush = require('web-push')

const ALLOWED_ORIGINS = new Set(['https://artemselifanov.ru'])
const PUSH_HOSTS = ['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'web.push.apple.com', 'notify.windows.com']
const MAX_BODY_BYTES = 8192

function response(statusCode, body, origin) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin' }
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
    headers['Access-Control-Allow-Headers'] = 'Content-Type'
  }
  return { statusCode, headers, body: JSON.stringify(body) }
}

function isValidSubscription(subscription) {
  if (!subscription || typeof subscription !== 'object' || typeof subscription.endpoint !== 'string' || subscription.endpoint.length > 4096) return false
  try {
    const url = new URL(subscription.endpoint)
    if (url.protocol !== 'https:' || url.username || url.password || url.port || !PUSH_HOSTS.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`))) return false
  } catch { return false }
  return ['p256dh', 'auth'].every(key => typeof subscription.keys?.[key] === 'string' && /^[A-Za-z0-9_-]{16,256}$/.test(subscription.keys[key]))
}

function isAdmin(headers) {
  const configured = process.env.PUSH_ADMIN_TOKEN || ''
  const supplied = headers['x-push-admin-token'] || ''
  if (!configured || !supplied) return false
  const left = Buffer.from(configured)
  const right = Buffer.from(supplied)
  return left.length === right.length && timingSafeEqual(left, right)
}

async function storage(method, key, token, body) {
  const bucket = process.env.PUSH_BUCKET
  if (!bucket || !token) throw new Error('Storage configuration missing')
  const result = await fetch(`https://storage.yandexcloud.net/${encodeURIComponent(bucket)}/${key}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
    body,
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  })
  if (!result.ok) throw new Error(`Storage returned ${result.status}`)
  return result
}

exports.handler = async (event, context) => {
  const headers = Object.fromEntries(Object.entries(event.headers || {}).map(([key, value]) => [key.toLowerCase(), value]))
  const origin = headers.origin || ''
  if (event.httpMethod === 'OPTIONS') return response(ALLOWED_ORIGINS.has(origin) ? 204 : 403, {}, origin)
  if (event.httpMethod !== 'POST') return response(405, { error: 'Method not allowed' }, origin)
  try {
    const raw = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '')
    if (typeof raw !== 'string' || Buffer.byteLength(raw) > MAX_BODY_BYTES) return response(400, { error: 'Invalid body' }, origin)
    let input
    try { input = JSON.parse(raw) } catch { return response(400, { error: 'Invalid JSON' }, origin) }
    if (!input || typeof input !== 'object' || !isValidSubscription(input.subscription)) return response(400, { error: 'Invalid subscription' }, origin)
    const key = `subscriptions/${createHash('sha256').update(input.subscription.endpoint).digest('hex')}.json`
    const token = context?.token?.access_token
    if (input.action === 'subscribe') {
      if (!ALLOWED_ORIGINS.has(origin)) return response(403, { error: 'Origin not allowed' }, origin)
      await storage('PUT', key, token, JSON.stringify(input.subscription))
      return response(200, { ok: true }, origin)
    }
    if (input.action === 'test') {
      if (!isAdmin(headers)) return response(401, { error: 'Unauthorized' }, origin)
      const saved = await storage('GET', key, token)
      const subscription = await saved.json()
      if (!isValidSubscription(subscription) || subscription.endpoint !== input.subscription.endpoint) throw new Error('Invalid stored subscription')
      const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT } = process.env
      if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !VAPID_SUBJECT) throw new Error('VAPID configuration missing')
      webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)
      await webpush.sendNotification(subscription, JSON.stringify({ title: 'Проверка уведомлений', body: 'Web Push работает!', url: '/blog/' }), { TTL: 60 })
      return response(200, { ok: true }, origin)
    }
    return response(400, { error: 'Unknown action' }, origin)
  } catch (error) {
    console.error('Web Push request failed:', error.statusCode || error.message)
    return response(500, { error: 'Request failed' }, origin)
  }
}
