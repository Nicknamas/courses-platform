<script setup lang="ts">
interface Category {
  id: string
  name: string
}

interface Props {
  categories: Category[]
  counts: Record<string, number>
}

const { categories, counts } = defineProps<Props>()

const selected = defineModel<string>({ required: true })
</script>

<template>
  <div :class="$style.categories">
    <button
      v-for="category in categories"
      :key="category.id"
      :class="[$style.category, selected === category.id && $style.selected]"
      type="button"
      @click="selected = category.id"
    >
      <p :class="$style.categoryName">
        {{ category.name }}
      </p>
      <p :class="$style.categoryCount">
        {{ counts[category.id] ?? 0 }}
      </p>
    </button>
  </div>
</template>

<style module>
.categories {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.category {
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  color: var(--color-text);
  background: var(--color-surface);
  cursor: pointer;
}

.category .categoryName {
  margin: 0;
  font: var(--label-font);
}

.category .categoryCount {
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
}

.category:hover {
  border-color: var(--color-border-strong);
}

.category:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.selected {
  border-color: var(--color-text);
  color: var(--color-on-accent);
  background: var(--color-text);
}

.selected .categoryCount {
  color: var(--color-on-accent);
}
</style>
