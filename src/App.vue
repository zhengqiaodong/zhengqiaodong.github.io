<template>
  <div class="app">
    <NavBar />
    <main class="container main">
      <RouterView />
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>© {{ year }} 我的博客 · 用 Vue 3 + Vite 构建</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
// 博客根组件：负责整体布局（导航栏 + 页面内容 + 页脚）
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'

const year = new Date().getFullYear()
</script>
