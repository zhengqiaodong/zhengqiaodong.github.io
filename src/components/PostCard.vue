<template>
  <article class="post-card">
    <RouterLink :to="`/post/${post.slug}`" class="post-card-link">
      <h2 class="post-card-title">{{ post.title }}</h2>
      <p v-if="post.summary" class="post-card-summary">{{ post.summary }}</p>
      <div class="post-card-meta">
        <span>{{ formatDate(post.date) }}</span>
        <span class="post-card-category">{{ post.category }}</span>
        <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </RouterLink>
  </article>
</template>

<script setup>
import { formatDate } from '../utils/posts'

defineProps({
  post: {
    type: Object,
    required: true,
  },
})
</script>
