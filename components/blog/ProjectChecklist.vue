<script setup>
import { computed, ref, onMounted } from 'vue'
import { copyArticleText } from '~/utils/copyArticleText'
const items = [
  'Определить цель сайта', 'Подготовить список услуг или товаров', 'Собрать фотографии и материалы',
  'Определить способ приёма заявок', 'Подобрать примеры сайтов', 'Продумать интеграции'
]
const checked = ref([])
const status = ref('')
const count = computed(() => checked.value.filter(Boolean).length)
const track = useArticleToolAnalytics()
const key = 'blog2-site-project-checklist'
onMounted(() => {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || 'null')
    if (Array.isArray(stored)) checked.value = items.map((_, i) => stored[i] === true)
  } catch { /* Storage can be unavailable. */ }
})
function update() {
  try { localStorage.setItem(key, JSON.stringify(checked.value)) } catch { /* Optional persistence. */ }
  if (count.value === items.length) track('site_checklist_completed')
}
async function copy() {
  const text = items.map((item, i) => `${checked.value[i] ? '☑' : '☐'} ${item}`).join('\n')
  try { status.value = await copyArticleText(text) ? 'Список скопирован' : 'Не удалось скопировать список' }
  catch { status.value = 'Не удалось скопировать список' }
}
</script>
<template>
  <div class="site-tool">
    <p class="tool-muted" aria-live="polite">Готово {{ count }} из {{ items.length }}</p>
    <div class="tool-progress"><i :style="{ width: count / items.length * 100 + '%' }" class="active"></i></div>
    <label v-for="(item, i) in items" :key="item" class="tool-check"><input v-model="checked[i]" type="checkbox" @change="update"> {{ item }}</label>
    <button class="tool-secondary" type="button" @click="copy">Скопировать чек-лист</button>
    <p v-if="status" role="status">{{ status }}</p>
  </div>
</template>
