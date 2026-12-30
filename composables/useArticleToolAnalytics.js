export function useArticleToolAnalytics() {
  const config = useRuntimeConfig()
  return (event, details = {}) => {
    if (!import.meta.client) return
    try {
      const payload = { article: 'skolko-stoit-razrabotka-sayta', ...details }
      const id = Number(config.public.yandexMetrikaId)
      if (id && typeof window.ym === 'function') window.ym(id, 'reachGoal', event, payload)
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event, ...payload })
    } catch { /* Analytics must not interrupt the tool. */ }
  }
}
