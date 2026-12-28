<script setup>
import { defineAsyncComponent, ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({ kind: { type: String, required: true }, selectedType: { type: String, default: 'landing' }, selectionVersion: { type: Number, default: 0 } })
const emit = defineEmits(['select'])
const tools = {
  explorer: defineAsyncComponent(() => import('./SiteTypeExplorer.vue')),
  quiz: defineAsyncComponent(() => import('./SiteSelectionQuiz.vue')),
  builder: defineAsyncComponent(() => import('./SiteCostBuilder.vue')),
  checklist: defineAsyncComponent(() => import('./ProjectChecklist.vue'))
}
const root = ref(null)
const ready = ref(false)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window)) { ready.value = true; return }
  observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { ready.value = true; observer.disconnect() }
  }, { rootMargin: '400px' })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <div ref="root" class="site-tool-host">
    <component :is="tools[props.kind]" v-if="ready" :selected-type="selectedType" :selection-version="selectionVersion" @select="emit('select', $event)" />
    <p v-else class="tool-placeholder">Интерактивный инструмент загрузится при прокрутке.</p>
  </div>
</template>
<style src="~/assets/css/site-planning.css"></style>
