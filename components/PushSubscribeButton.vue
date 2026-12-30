<script setup lang="ts">
import { Bell } from 'lucide-vue-next'

const { isSupported, isSubscribed, permissionState, isLoading, error, subscribe } = useWebPush()
</script>

<template>
  <div v-if="isSupported" class="push-subscribe">
    <p v-if="permissionState === 'denied'" class="push-status">Уведомления заблокированы в настройках браузера.</p>
    <p v-else-if="isSubscribed" class="push-status"><Bell :size="18" aria-hidden="true" /> Уведомления включены</p>
    <button v-else type="button" class="push-button" :disabled="isLoading" @click="subscribe">
      <Bell :size="18" aria-hidden="true" /> {{ isLoading ? 'Подключаем...' : 'Уведомлять о новых статьях' }}
    </button>
    <p v-if="error && permissionState !== 'denied'" class="push-error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.push-subscribe{margin:28px 0}
.push-button,.push-status{display:inline-flex;align-items:center;gap:9px;font:inherit;font-size:14px;font-weight:700}
.push-button{padding:12px 16px;border:1px solid #222;border-radius:8px;background:transparent;color:inherit;cursor:pointer}
.push-button:hover:not(:disabled){background:#222;color:#fff}
.push-button:disabled{opacity:.6;cursor:wait}
.push-status{color:#555}
.push-error{margin:8px 0 0;color:#a33;font-size:13px}
</style>
