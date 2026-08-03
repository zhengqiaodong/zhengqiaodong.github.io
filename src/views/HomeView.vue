<template>
  <div>
    <section class="hero">
      <h1>你好，欢迎来到我的博客 👋</h1>
      <p>记录学习、编程与生活的那些事</p>
    </section>

    <div class="controls">
      <input
        v-model="searchText"
        type="search"
        class="search-input"
        placeholder="搜索文章标题、摘要或标签…"
      />
      <div class="category-buttons">
        <button
          type="button"
          class="cat-btn"
          :class="{ active: !selectedCategory }"
          @click="selectedCategory = ''"
        >
          全部
        </button>
        <button
          v-for="c in categories"
          :key="c"
          type="button"
          class="cat-btn"
          :class="{ active: selectedCategory === c }"
          @click="selectedCategory = c"
        >
          {{ c }}
        </button>
      </div>
    </div>

    <TagFilter v-model="selectedTag" :tags="allTags" />

    <div v-if="filteredPosts.length" class="post-list">
      <PostCard v-for="post in filteredPosts" :key="post.slug" :post="post" />
    </div>
    <div v-else class="empty">
      <p>没有找到相关文章 🤔</p>
      <p>试试换个关键词，或清空筛选条件</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PostCard from '../components/PostCard.vue'
import TagFilter from '../components/TagFilter.vue'
import { getAllPosts } from '../utils/posts'

const allPosts = getAllPosts()

const searchText = ref('')
const selectedCategory = ref('')
const selectedTag = ref('')

const categories = computed(() => [...new Set(allPosts.map((p) => p.category))])
const allTags = computed(() => [...new Set(allPosts.flatMap((p) => p.tags))])

const filteredPosts = computed(() => {
  const kw = searchText.value.trim().toLowerCase()
  return allPosts.filter((p) => {
    const matchKw =
      !kw ||
      p.title.toLowerCase().includes(kw) ||
      p.summary.toLowerCase().includes(kw) ||
      p.tags.some((t) => t.toLowerCase().includes(kw))
    const matchCat = !selectedCategory.value || p.category === selectedCategory.value
    const matchTag = !selectedTag.value || p.tags.includes(selectedTag.value)
    return matchKw && matchCat && matchTag
  })
})
</script>
