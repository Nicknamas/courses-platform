<script setup lang="ts">
interface Props {
  modelValue?: boolean
  label?: string
  disabled?: boolean
}

interface Emits {
  'update:modelValue': [value: boolean]
}

const {
  modelValue = false,
  label = 'Только отстающие',
  disabled = false,
} = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <label :class="$style.toggle">
    <input
      type="checkbox"
      :checked="modelValue"
      :disabled="disabled"
      @change="
        emit('update:modelValue', ($event.target as HTMLInputElement).checked)
      "
    >
    <span :class="$style.switch"><span :class="$style.knob" /></span>
    <span>{{ label }}</span>
  </label>
</template>

<style module>
.toggle {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  font: var(--body-small-font);
  cursor: pointer;
}

.toggle input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.switch {
  display: flex;
  width: 40px;
  height: 24px;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: var(--color-border-strong);
  transition: background 160ms ease;
}

.knob {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-surface);
  transition: transform 160ms ease;
}

.toggle input:checked + .switch {
  background: var(--color-accent-strong);
}

.toggle input:checked + .switch .knob {
  transform: translateX(16px);
}

.toggle input:focus-visible + .switch {
  box-shadow: var(--shadow-focus);
}
</style>
