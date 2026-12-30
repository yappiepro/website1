<template>
  <NuxtLink :to="promo.to" class="promo" :class="'promo-' + promo.kind">
    <img v-if="promo.image" :src="promo.image" alt="" loading="lazy" />
    <div class="promo-copy">
      <p class="eyebrow">{{ promo.label }}</p>
      <h2>{{ promo.title }}</h2>
      <p v-if="promo.description" class="description">{{ promo.description }}</p>
    </div>
    <ArrowUpRight class="arrow" :size="32" aria-hidden="true" />
  </NuxtLink>
</template>

<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
defineProps({ promo: { type: Object, required: true } })
</script>

<style scoped>
.promo { display: flex; align-items: center; gap: clamp(14px, 2vw, 30px); padding: clamp(20px, 2.5vw, 38px); margin-top: clamp(30px, 4vw, 60px); border-radius: 18px; text-decoration: none; color: #17191c; }
.promo-copy { flex: 1; min-width: 0; }
.eyebrow { font-size: 13px; font-weight: 750; margin: 0 0 6px; }
h2 { font-size: clamp(23px, 2.6vw, 40px); line-height: 1.1; letter-spacing: -.05em; margin: 0; font-weight: 800; }
.description { font-size: 16px; margin: 7px 0 0; line-height: 1.4; }
.arrow { flex-shrink: 0; }
.promo:hover .arrow { transform: translate(2px, -2px); }
.promo.promo-strip { background: #2148bb; color: white; }
.promo.promo-panel { background: #f0eafa; color: #39245b; }
.promo-line { border: 1px solid #d5d9df; border-left: 5px solid #c34d27; border-radius: 0; background: white; }
.promo-photo { background: #f3f1ed; }
.promo img { width: min(30%, 300px); aspect-ratio: 1.9; object-fit: cover; border-radius: 12px; }
.promo:focus-visible { outline: 3px solid #2148bb; outline-offset: 3px; }
@media (max-width: 600px) {
  .promo { padding: 16px; gap: 10px; }
  .promo img { width: 30%; aspect-ratio: 1; }
  .description { font-size: 14px; }
  .arrow { width: 22px; }
}
@media (prefers-reduced-motion: reduce) { .promo:hover .arrow { transform: none; } }
</style>
