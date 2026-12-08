<script setup lang="ts">
interface TabItem {
  label: string
  value: string
  count?: number
}

interface Props {
  modelValue?: string
  items?: TabItem[]
}

interface Emits {
  'update:modelValue': [value: string]
}

const { modelValue = '', items = [] } = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <div
    :class="$style.tabs"
    role="tablist"
  >
    <button
      v-for="item in items"
      :key="item.value"
      :class="[$style.tab, item.value === modelValue && $style.active]"
      role="tab"
      :aria-selected="item.value === modelValue"
      @click="emit('update:modelValue', item.value)"
    >
      {{ item.label }}
      <span
        v-if="item.count !== undefined"
        :class="$style.count"
      >
        {{ item.count }}
      </span>
    </button>
  </div>
</template>

<style module>
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tab {
  display: inline-flex;
  min-height: 36px;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border: 0;
  border-radius: 999px;
  color: var(--color-body);
  background: transparent;
  font: var(--label-font);
  cursor: pointer;
}

.tab:hover,
.active {
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.count {
  display: inline-flex;
  min-width: 22px;
  height: 18px;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  border-radius: 999px;
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
  font: var(--label-small-font);
}
</style>
