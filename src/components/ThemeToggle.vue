<template>
  <button
    class="theme-toggle"
    type="button"
    :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
    :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
    @click="toggleTheme"
  >
    {{ isDark ? '🌙' : '☀️' }}
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const isDark = ref(false)

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem('theme', theme)
  isDark.value = theme === 'dark'
}

function toggleTheme() {
  applyTheme(isDark.value ? 'light' : 'dark')
}

onMounted(() => {
  // 初始值由 index.html 中的内联脚本写入 documentElement.dataset.theme
  isDark.value = document.documentElement.dataset.theme === 'dark'
})
</script>
