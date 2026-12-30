export function cleanContactName(value: string) {
  return value.replace(/[^\p{L}\p{M}\s'’-]/gu, '')
}

export function phoneDigits(value: string) {
  const trimmed = value.trimStart()
  const digits = trimmed.replace(/\D/g, '')
  if (trimmed.startsWith('+7')) return digits.slice(1, 11)
  if (digits.length === 11 && /^[78]/.test(digits)) return digits.slice(1)
  return digits.slice(0, 10)
}

export function formatContactPhone(digits: string) {
  const value = digits.replace(/\D/g, '').slice(0, 10)
  if (!value) return '+7'
  let result = '+7 (' + value.slice(0, 3)
  if (value.length >= 3) result += ')'
  if (value.length > 3) result += ' ' + value.slice(3, 6)
  if (value.length > 6) result += '-' + value.slice(6, 8)
  if (value.length > 8) result += '-' + value.slice(8, 10)
  return result
}

export function phoneDigitPositions(value: string) {
  return Array.from(value.matchAll(/\d/g), (match) => match.index).slice(1)
}

export function phoneCaret(value: string, digitCount: number) {
  if (digitCount <= 0) return 2
  const positions = phoneDigitPositions(value)
  if (digitCount >= positions.length) return value.length
  return positions[digitCount - 1]! + 1
}
