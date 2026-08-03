<template>
  <div class="tag-cloud">
    <button
      v-for="tag in tags"
      :key="tag"
      type="button"
      class="tag-btn"
      :class="{ active: tag === modelValue }"
      @click="$emit('update:modelValue', tag === modelValue ? '' : tag)"
    >
      #{{ tag }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  tags: {
    type: Array,
    default: () => [],
  },
  modelValue: {
    type: String,
    default: '',
  },
})

defineEmits(['update:modelValue'])
</script>
