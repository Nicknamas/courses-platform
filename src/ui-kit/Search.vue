<script setup lang="ts">
import UiIcon from './Icon.vue'

interface Props {
  modelValue?: string
  placeholder?: string
}

interface Emits {
  'update:modelValue': [value: string]
}

const { modelValue = '', placeholder = 'Поиск' } = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <div :class="$style.search">
    <UiIcon
      name="search"
      :size="20"
    />
    <input
      :class="$style.input"
      :value="modelValue"
      :placeholder="placeholder"
      :title="placeholder"
      type="search"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
    <slot name="trailing" />
  </div>
</template>

<style module>
.search {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  border: 1px solid var(--color-border-input);
  border-radius: 999px;
  color: var(--color-muted);
  background: var(--color-surface);
}

.search:focus-within {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-focus);
}

.search .input {
  min-width: 0;
  flex-grow: 1;
  flex-basis: 0%;
  border: 0;
  outline: 0;
  color: var(--color-text);
  background: transparent;
  font: var(--body-small-font);
}
</style>
