<template>
  <article class="preview">
    <NuxtLink :to="`/blog2/${article.slug}/`" class="preview-link">
      <div class="preview-image">
        <img v-if="article.coverImage" :src="article.coverImage" alt="" loading="lazy" />
      </div>
      <div class="preview-copy">
        <p class="category">{{ article.category }}</p>
        <h3>{{ article.title }}</h3>
        <p v-if="description" class="preview-description">{{ article.description }}</p>
        <time :datetime="article.date">{{ formatDate(article.date) }}</time>
      </div>
    </NuxtLink>
  </article>
</template>

<script setup>
import { formatDate } from '~/data/blog-meta.js'

defineProps({
  article: { type: Object, required: true },
  description: { type: Boolean, default: false }
})
</script>
