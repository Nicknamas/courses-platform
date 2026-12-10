<script setup lang="ts">
import { ref } from 'vue'
import UiIcon from './Icon.vue'

interface Props {
  hint?: string
  accept?: string
  disabled?: boolean
}

interface Emits {
  select: [file: File]
}

const {
  hint = 'ZIP или PDF · до 10 МБ',
  accept = '.zip,.pdf',
  disabled = false,
} = defineProps<Props>()

const emit = defineEmits<Emits>()
const isDragging = ref(false)

function handleChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]

  if (file)
    emit('select', file)

  input.value = ''
}

function handleDrop(event: DragEvent) {
  isDragging.value = false
  const file = event.dataTransfer?.files[0]

  if (!disabled && file)
    emit('select', file)
}
</script>

<template>
  <label
    :class="[$style.upload, disabled && $style.disabled, isDragging && !disabled && $style.dragging]"
    @dragover.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="handleDrop"
  >
    <input
      type="file"
      :accept="accept"
      :disabled="disabled"
      @change="handleChange"
    >
    <span :class="$style.icon">
      <UiIcon
        name="upload"
        :size="20"
      />
    </span>
    <span>
      Перетащите файл сюда или
      <strong>выберите на компьютере</strong>
    </span>
    <small>{{ hint }}</small>
  </label>
</template>

<style module>
.upload {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 8px;
  min-height: 168px;
  align-content: center;
  padding: 24px;
  border: 1px dashed var(--color-border-input);
  border-radius: 20px;
  color: var(--color-body);
  background: var(--color-subtle);
  font: var(--body-small-font);
  text-align: center;
  cursor: pointer;
}

.upload:focus-within,
.dragging {
  border-color: var(--color-accent);
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.upload input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
}

.upload strong {
  color: var(--color-accent-deep);
}

.upload small {
  color: var(--color-muted);
  font: var(--meta-font);
}

.icon {
  display: inline-flex;
  width: 48px;
  height: 48px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--color-accent-deep);
  background: var(--color-surface);
  pointer-events: none;
}

.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
