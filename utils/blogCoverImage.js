// Production builds generate these variants before Nuxt starts. In dev,
// use the original so the site does not depend on generated build output.
export function mobileBlogCover(slug, coverImage) {
  if (import.meta.dev || !/^[a-z0-9-]+$/.test(slug || '') || !coverImage?.startsWith('/images/blog/') || !coverImage.endsWith('.webp')) return undefined
  return `/images/blog/mobile/${slug}.webp`
}
