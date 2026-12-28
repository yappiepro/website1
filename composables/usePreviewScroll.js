// Opt-in wheel smoothing for the preview. Touch and nested scroll areas stay native.
export function usePreviewScroll() {
  let dispose
  onMounted(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let target = window.scrollY
    let last = target
    let previousTime = 0
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      target = window.scrollY
      last = target
      previousTime = 0
    }
    const tick = time => {
      const elapsed = Math.min(previousTime ? time - previousTime : 16.7, 40)
      previousTime = time
      const next = last + (target - last) * (1 - Math.exp(-elapsed / 85))
      const done = Math.abs(target - next) < 2.5
      window.scrollTo({ top: done ? target : next, behavior: 'instant' })
      last = window.scrollY
      frame = done ? 0 : requestAnimationFrame(tick)
      if (done) previousTime = 0
    }
    const wheel = event => {
      if (preference.matches || !pointer.matches || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return
      if (document.querySelector('dialog[open], .site-menu')) return
      // Respect any independently scrollable container, including at its limits.
      for (let node = event.target; node instanceof Element &&
        node !== document.body; node = node.parentElement) {
        if (node.scrollHeight > node.clientHeight + 1 &&
          /auto|scroll/.test(getComputedStyle(node).overflowY)) return
      }
      const amount = event.deltaY * (event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? innerHeight : 1)
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight)
      if (!frame) {
        target = window.scrollY
        last = target
      }
      target = Math.max(0, Math.min(max, target + amount))
      // At the document edge keep browser overscroll and navigation gestures.
      if (!frame && target === last) return
      if (!event.cancelable) return
      event.preventDefault()
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const externalScroll = () => {
      if (frame && Math.abs(window.scrollY - last) > 2) stop()
    }
    window.addEventListener('wheel', wheel, { passive: false })
    window.addEventListener('scroll', externalScroll, { passive: true })
    for (const name of ['keydown', 'pointerdown', 'touchstart', 'hashchange', 'blur']) {
      window.addEventListener(name, stop, { passive: true })
    }
    preference.addEventListener('change', stop)
    dispose = () => {
      stop()
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('scroll', externalScroll)
      for (const name of ['keydown', 'pointerdown', 'touchstart', 'hashchange', 'blur']) {
        window.removeEventListener(name, stop)
      }
      preference.removeEventListener('change', stop)
    }
  })
  onUnmounted(() => dispose?.())
}
