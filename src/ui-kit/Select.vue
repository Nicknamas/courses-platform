<script setup lang="ts">
interface SelectOption {
  label: string
  value: string
}

interface Props {
  modelValue?: string
  options?: SelectOption[]
  ariaLabel?: string
}

interface Emits {
  'update:modelValue': [value: string]
}

const {
  modelValue = '',
  options = [],
  ariaLabel = 'Выберите значение',
} = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <select
    :class="$style.select"
    :value="modelValue"
    :aria-label="ariaLabel"
    @change="
      emit('update:modelValue', ($event.target as HTMLSelectElement).value)
    "
  >
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
    >
      {{ option.label }}
    </option>
  </select>
</template>

<style module>
.select {
  min-height: 44px;
  padding: 0 40px 0 15px;
  border: 1px solid var(--color-border-input);
  border-radius: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  font: var(--body-small-font);
}

.select:focus {
  outline: 0;
  border-color: var(--color-accent);
  box-shadow: var(--shadow-focus);
}
</style>
