<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <RouterLink to="/" class="navbar-brand">我的博客</RouterLink>
      <nav class="navbar-links">
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/about">关于我</RouterLink>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>

<script setup>
import ThemeToggle from './ThemeToggle.vue'
</script>
