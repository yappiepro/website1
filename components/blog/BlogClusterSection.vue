<template>
  <section :id="'topic-' + cluster" class="section cluster-section" :aria-labelledby="'heading-' + cluster">
    <div class="section-heading">
      <div class="cluster-heading">
        <h2 :id="'heading-' + cluster">{{ name }}</h2>
        <span>{{ total }}</span>
      </div>
      <button type="button" class="text-link" @click="$emit('open', cluster)">Все статьи <ArrowUpRight :size="16" aria-hidden="true" /></button>
    </div>
    <div class="cluster-grid">
      <ArticlePreview v-for="(article, index) in previews" :key="article.slug" :article="article" :description="index === 0" />
    </div>
  </section>
</template>

<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import ArticlePreview from '~/components/blog/ArticlePreview.vue'

defineProps({
  cluster: { type: String, required: true },
  name: { type: String, required: true },
  total: { type: Number, required: true },
  previews: { type: Array, required: true }
})
defineEmits(['open'])
</script>
