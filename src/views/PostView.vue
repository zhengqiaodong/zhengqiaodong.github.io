<template>
  <div v-if="post" class="post-page">
    <header class="post-page-header">
      <h1>{{ post.title }}</h1>
      <div class="post-page-meta">
        <span>🕐 {{ formatDate(post.date) }}</span>
        <span class="post-card-category">{{ post.category }}</span>
        <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </header>
    <div class="markdown-body" v-html="post.html"></div>
    <nav class="post-nav">
      <RouterLink to="/">← 返回首页</RouterLink>
    </nav>
  </div>
  <NotFoundView v-else />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPost, formatDate } from '../utils/posts'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const post = computed(() => getPost(route.params.slug))
</script>
