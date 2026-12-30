<template>
  <aside class="service-banner" :class="{ compact }" aria-label="Подходящая услуга">
    <span class="label">Услуги</span>
    <strong>{{ offer.title }}</strong>
    <p>{{ offer.description }}</p>
    <NuxtLink :to="offer.href">Подробнее об услуге <ArrowUpRight :size="16" aria-hidden="true" /></NuxtLink>
  </aside>
</template>

<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
defineProps({
  offer: { type: Object, required: true },
  compact: { type: Boolean, default: false }
})
</script>

<style scoped>
.service-banner { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 20px; border-radius: 12px; background: #f5f5f2; color: #141412; font: 15px/1.45 Manrope, Arial, sans-serif; }
.label { font-size: 11px; font-weight: 750; letter-spacing: .06em; text-transform: uppercase; color: #d44100; }
strong { font-size: 21px; line-height: 1.22; font-weight: 800; letter-spacing: -.03em; }
p { margin: 0; color: #585853; }
a { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; color: #d44100; font-weight: 750; font-size: 14px; }
a:hover { text-decoration: underline; text-underline-offset: 3px; }
.compact { padding: 14px; gap: 7px; }
.compact strong { font-size: 17px; }
.compact p, .compact a { font-size: 13px; }
</style>
