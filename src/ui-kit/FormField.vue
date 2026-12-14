<script setup lang="ts">
import { useId } from 'vue'

interface Props {
  label?: string
  modelValue?: string
  placeholder?: string
  hint?: string
  error?: string
  multiline?: boolean
  type?: 'text' | 'email' | 'password'
  name?: string
  autocomplete?: string
  maxlength?: number
  required?: boolean
}

interface Emits {
  'update:modelValue': [value: string]
}

const {
  label = 'Email',
  modelValue = '',
  placeholder = 'Например, ivan@mail.ru',
  hint = '',
  error = '',
  multiline = false,
  type = 'text',
  name,
  autocomplete,
  maxlength,
  required = false,
} = defineProps<Props>()

const emit = defineEmits<Emits>()

const controlId = useId()
</script>

<template>
  <div :class="$style.field">
    <p :class="$style.label">
      <label :for="controlId">
        {{ label }}
      </label>
    </p>
    <textarea
      v-if="multiline"
      :id="controlId"
      :class="[$style.control, $style.textarea, error && $style.controlError]"
      :value="modelValue"
      :name="name"
      :autocomplete="autocomplete"
      :maxlength="maxlength"
      :required="required"
      :placeholder="placeholder"
      @input="
        emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)
      "
    />
    <input
      v-else
      :id="controlId"
      :type="type"
      :class="[$style.control, error && $style.controlError]"
      :value="modelValue"
      :name="name"
      :autocomplete="autocomplete"
      :maxlength="maxlength"
      :required="required"
      :placeholder="placeholder"
      @input="
        emit('update:modelValue', ($event.target as HTMLInputElement).value)
      "
    >
    <p
      v-if="error"
      :class="$style.error"
    >
      {{ error }}
    </p>
    <p
      v-else-if="hint"
      :class="$style.hint"
    >
      {{ hint }}
    </p>
  </div>
</template>

<style module>
.field {
  display: grid;
  gap: 6px;
}

.label {
  margin: 0;
  color: var(--color-text);
  font: var(--label-font);
}

.control {
  width: 100%;
  min-height: 52px;
  padding: 12px 15px;
  border: 1px solid var(--color-border-input);
  border-radius: 12px;
  outline: 0;
  color: var(--color-text);
  background: var(--color-surface);
  font: var(--body-font);
}

.control::placeholder {
  color: var(--color-muted);
}

.control:focus {
  border-color: var(--color-accent);
  box-shadow: var(--shadow-focus);
}

.controlError {
  border-color: var(--color-danger);
}

.textarea {
  min-height: 104px;
  resize: vertical;
}

.hint,
.error {
  margin: 0;
  font: var(--caption-font);
}

.hint {
  color: var(--color-muted);
}

.error {
  color: var(--color-danger);
}
</style>
