// Stable across server rendering and client navigation.
export function getDemoVisitCount(slug) {
  let hash = 2166136261
  for (const char of slug) {
    hash ^= char.codePointAt(0)
    hash = Math.imul(hash, 16777619) >>> 0
  }
  return (hash % 1000) + 1
}
