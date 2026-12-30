<template>
  <article class="story" :class="['variant-' + variant, 'tone-' + tone]">
    <NuxtLink :to="`/blog/${article.slug}/`" class="story-link" :prefetch="false">
      <div v-if="variant !== 'text'" class="story-image">
        <picture>
          <source v-if="imageSources.avifSrcset" type="image/avif" :srcset="imageSources.avifSrcset" :sizes="imageSizes" />
          <img :src="imageSources.src" :srcset="imageSources.srcset" :sizes="imageSizes" :style="imageSources.style" alt="" decoding="async"
            :loading="priority ? 'eager' : 'lazy'" :fetchpriority="priority ? 'high' : undefined" />
        </picture>
      </div>
      <div class="story-copy">
        <h3>{{ article.title }}</h3>
        <p v-if="excerpt && article.description" class="story-excerpt">{{ article.description }}</p>
      </div>
    </NuxtLink>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { getBlog2ImageSources } from '~/utils/blog2ImageSources.js'

const props = defineProps({
  article: { type: Object, required: true },
  variant: { type: String, default: 'tile' },
  tone: { type: String, default: 'white' },
  excerpt: { type: Boolean, default: false },
  priority: { type: Boolean, default: false }
})

const imageSources = computed(() => getBlog2ImageSources(props.article.slug, props.article.coverImage || props.article.image))
const imageSizes = computed(() => {
  if (props.variant === 'row') return '(max-width: 700px) 38vw, 20vw'
  if (props.variant === 'feature') return '(max-width: 850px) 285px, (max-width: 1000px) 90vw, 48vw'
  if (props.variant === 'side' || props.variant === 'wide') return '(max-width: 700px) clamp(150px, 39vw, 248px), (max-width: 1000px) 90vw, 48vw'
  return '(max-width: 760px) 90vw, (max-width: 850px) 48vw, 25vw'
})
</script>

<style scoped>
.story { --card-bg: #fff; --card-ink: #141412; position: relative; min-width: 0; overflow: hidden; border-radius: 14px; background: var(--card-bg); color: var(--card-ink); transition: box-shadow .18s ease; }
.tone-white .story-image { border-radius: 14px; }
.story.tone-blue { --card-bg: #d44100; --card-ink: #fff; }
.story.tone-coral { --card-bg: #d44100; --card-ink: #fff; }
.story.tone-purple { --card-bg: #141412; --card-ink: #fff; }
.story.tone-cream { --card-bg: #fff0e6; }
.story.tone-lilac { --card-bg: #f5f5f2; }
.story:hover, .story:focus-within { box-shadow: 0 0 0 2px #d44100; }
.story-link { display: flex; flex-direction: column; height: 100%; color: inherit; text-decoration: none; }
.story-link:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; border-radius: inherit; }
.story-image { position: relative; flex: none; overflow: hidden; height: clamp(110px, 11vw, 164px); background: #e5e7eb; }
.story-image img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: cover; }
.story-copy { padding: clamp(12px, 1.15vw, 18px); min-width: 0; }
h3 { margin: 0; font-size: clamp(16px, 1.35vw, 21px); font-weight: 750; line-height: 1.22; letter-spacing: -.035em; overflow-wrap: anywhere; }
.variant-feature .story-image { height: clamp(145px, 13.5vw, 195px); }
.variant-feature h3 { font-size: clamp(21px, 1.85vw, 28px); }
.variant-side .story-image { flex: 1; height: auto; min-height: 130px; }
.variant-side h3 { font-size: clamp(19px, 1.65vw, 26px); }
.variant-wide .story-image { height: clamp(130px, 13vw, 190px); }
.variant-wide h3 { font-size: clamp(19px, 1.7vw, 26px); }
.variant-row .story-link { flex-direction: row; align-items: stretch; }
.variant-row .story-image { width: 38%; height: auto; min-height: 86px; }
.variant-row .story-copy { align-self: center; padding: 12px 14px; }
.variant-row h3, .variant-text h3 { font-size: clamp(15px, 1.15vw, 18px); }
.variant-text .story-copy { padding: 16px; }
.story-excerpt { margin: 7px 0 0; font-size: 14px; line-height: 1.4; opacity: .8; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
@media (max-width: 700px) {
  .story { border-radius: 12px; }
  .story-image, .variant-wide .story-image { height: clamp(100px, 26vw, 165px); }
  .variant-feature .story-image { height: clamp(145px, 45vw, 230px); }
  .variant-side .story-image { flex: none; height: clamp(100px, 26vw, 165px); min-height: 0; }
  .story-copy { padding: 12px; }
  .story-excerpt { display: none; }
  .variant-side h3, .variant-tile h3 { font-size: 15px; }
  .variant-text .story-copy { padding: 12px; }
}
@media (prefers-reduced-motion: reduce) { .story { transition: none; } }
</style>
