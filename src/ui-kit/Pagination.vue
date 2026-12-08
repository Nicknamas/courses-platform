<script setup lang="ts">
import UiIcon from './Icon.vue'

interface Props {
  page?: number
  totalPages?: number
}

interface Emits {
  change: [page: number]
}

const {
  page = 1,
  totalPages = 8,
} = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <nav :class="$style.pagination">
    <button
      :class="$style.control"
      :disabled="page <= 1"
      title="Предыдущая страница"
      type="button"
      @click="emit('change', page - 1)"
    >
      <UiIcon
        name="chevronLeft"
        :size="16"
      />
    </button>
    <button
      v-for="pageNumber in totalPages"
      :key="pageNumber"
      :class="[$style.control, pageNumber === page && $style.active]"
      :title="`Страница ${pageNumber}`"
      type="button"
      @click="emit('change', pageNumber)"
    >
      {{ pageNumber }}
    </button>
    <button
      :class="$style.control"
      :disabled="page >= totalPages"
      title="Следующая страница"
      type="button"
      @click="emit('change', page + 1)"
    >
      <UiIcon
        name="chevronRight"
        :size="16"
      />
    </button>
  </nav>
</template>

<style module>
.pagination {
  display: flex;
  align-items: center;
  gap: 6px;
}

.control {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  color: var(--color-text);
  background: var(--color-surface);
  font: var(--label-font);
  cursor: pointer;
}

.control:hover:not(:disabled) {
  border-color: var(--color-accent);
}

.control:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.active {
  border-color: var(--color-accent-strong);
  color: var(--color-on-accent);
  background: var(--color-accent-strong);
}

.control:disabled {
  color: var(--color-muted);
  cursor: not-allowed;
}
</style>
