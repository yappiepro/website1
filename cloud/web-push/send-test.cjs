// Run from the repository root, with the browser's subscription JSON on stdin.
const fs = require('node:fs')
const readline = require('node:readline')

function readEnv(path) {
  const result = {}
  if (!fs.existsSync(path)) return result
  for (const line of fs.readFileSync(path, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Z_]+)=(.*)$/)
    if (match) result[match[1]] = match[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return result
}

async function main() {
  const env = { ...readEnv('.env'), ...readEnv('.env.push.local'), ...process.env }
  if (!env.NUXT_PUBLIC_PUSH_FUNCTION_URL || !env.PUSH_ADMIN_TOKEN) throw new Error('Укажите URL функции в .env и токен в .env.push.local')
  let input = ''
  for await (const line of readline.createInterface({ input: process.stdin })) input += line
  const subscription = JSON.parse(input)
  const result = await fetch(env.NUXT_PUBLIC_PUSH_FUNCTION_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Push-Admin-Token': env.PUSH_ADMIN_TOKEN },
    body: JSON.stringify({ action: 'test', subscription }),
  })
  if (!result.ok) throw new Error(`Функция вернула HTTP ${result.status}: ${await result.text()}`)
  console.log('Push-сервис принял тестовое уведомление. Проверьте устройство.')
}
main().catch(error => { console.error(error.message); process.exitCode = 1 })
