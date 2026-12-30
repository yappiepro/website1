// Yandex Cloud Functions: Node.js 20+, entry point index.handler.
const https = require('node:https')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const HEADERS = {
  'Access-Control-Allow-Origin': process.env.FORM_ALLOWED_ORIGIN || 'https://artemselifanov.ru',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Form-Source',
  'Content-Type': 'application/json; charset=utf-8',
}
const MAX_BODY_BYTES = 16_384
const TIMEOUT_MS = 8_000

function response(statusCode, body) {
  return { statusCode, headers: HEADERS, body: body === null ? '' : JSON.stringify(body) }
}

async function sendTelegram(text) {
  const result = await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: process.env.TG_CHAT_ID, text }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!result.ok) throw new Error(`Telegram HTTP ${result.status}`)
  const body = await result.json()
  if (body.ok !== true) throw new Error('Telegram API rejected the message')
}

async function sendMax(text) {
  const url = new URL('https://platform-api2.max.ru/messages')
  url.searchParams.set('chat_id', process.env.MAX_CHAT_ID)
  const payload = JSON.stringify({ text })
  // Trust this CA only for MAX, without changing global certificate settings.
  const ca = readFileSync(join(__dirname, 'max-root-ca.pem'))
  await new Promise((resolve, reject) => {
    const request = https.request(url, {
      method: 'POST', ca,
      headers: { 'Content-Type': 'application/json', Authorization: process.env.MAX_TOKEN, 'Content-Length': Buffer.byteLength(payload) },
    }, (result) => {
      result.resume()
      result.on('end', () => {
        if (result.statusCode >= 200 && result.statusCode < 300) resolve()
        else reject(new Error(`MAX HTTP ${result.statusCode}`))
      })
      result.on('error', reject)
    })
    request.setTimeout(TIMEOUT_MS, () => request.destroy(new Error('MAX timeout')))
    request.on('error', reject)
    request.end(payload)
  })
}

module.exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return response(204, null)
  if (event.httpMethod !== 'POST') return response(405, { ok: false, error: 'Method not allowed' })

  const sourceHeader = Object.entries(event.headers || {}).find(
    ([key]) => key.toLowerCase() === 'x-form-source'
  )?.[1]
  if (sourceHeader !== 'artemselifanov-web') return response(403, { ok: false, error: 'Forbidden' })

  let body
  try {
    if (typeof event.body !== 'string' || Buffer.byteLength(event.body, 'utf8') > MAX_BODY_BYTES * 2) {
      return response(400, { ok: false, error: 'Invalid request body' })
    }
    const raw = event.isBase64Encoded ? Buffer.from(event.body, 'base64').toString('utf8') : event.body
    if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) return response(413, { ok: false, error: 'Request too large' })
    body = JSON.parse(raw)
  } catch {
    return response(400, { ok: false, error: 'Invalid JSON' })
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return response(400, { ok: false, error: 'Invalid request body' })
  const { name, contact, message = '', website = '', source = '' } = body
  if (typeof website !== 'string') return response(400, { ok: false, error: 'Invalid fields' })
  if (website.trim()) return response(200, { ok: true })
  if (typeof name !== 'string' || !name.trim() || name.length > 150 ||
      typeof contact !== 'string' || !contact.trim() || contact.length > 250 ||
      typeof message !== 'string' || message.length > 3300 ||
      typeof source !== 'string' || source.length > 200) {
    return response(400, { ok: false, error: 'Invalid fields' })
  }
  if (!process.env.TG_TOKEN || !process.env.TG_CHAT_ID) {
    console.error('Contact form: messenger configuration is incomplete')
    return response(503, { ok: false, error: 'Delivery unavailable' })
  }

  const text = [
    '📩 Новая заявка с сайта:',
    `Имя: ${name.trim()}`,
    `Контакт: ${contact.trim()}`,
    message.trim(),
    `Страница: ${source.trim() || '—'}`,
  ].join('\n')
  const channels = [{ name: 'Telegram', send: () => sendTelegram(text) }]
  if (process.env.MAX_TOKEN && process.env.MAX_CHAT_ID) {
    channels.push({ name: 'MAX', send: () => sendMax(text) })
  } else if (process.env.MAX_TOKEN || process.env.MAX_CHAT_ID) {
    console.error('Contact form: MAX configuration is incomplete')
  }
  const results = await Promise.allSettled(channels.map((channel) => channel.send()))
  results.forEach((result, index) => {
    if (result.status === 'rejected') console.error(`Contact form: ${channels[index].name} delivery failed`)
  })
  // One confirmed delivery is sufficient: asking the visitor to retry would duplicate it.
  if (results.some((result) => result.status === 'fulfilled')) return response(200, { ok: true })
  return response(502, { ok: false, error: 'Delivery failed' })
}
