<script setup lang="ts">
interface Props {
  message?: string
  tone?: 'success' | 'error'
}

interface Emits {
  close: []
}

const { message = 'Работа отправлена на проверку', tone = 'success' }
  = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <div
    :class="$style.toast"
    role="status"
  >
    <span
      :class="[
        $style.icon,
        $style[`icon${tone[0].toUpperCase() + tone.slice(1)}`],
      ]"
      aria-hidden="true"
    >
      {{ tone === 'success' ? '✓' : '!' }}
    </span>
    <span>{{ message }}</span>
    <button
      :class="$style.close"
      type="button"
      aria-label="Закрыть"
      @click="emit('close')"
    >
      ×
    </button>
  </div>
</template>

<style module>
.toast {
  display: inline-flex;
  min-height: 52px;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  border-radius: 16px;
  color: var(--color-code-text);
  background: var(--color-code-bg);
  font: var(--label-font);
  box-shadow: var(--shadow-raised);
}

.icon {
  display: inline-flex;
  width: 28px;
  height: 28px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: var(--color-on-accent);
  font-weight: 700;
}

.iconSuccess {
  background: var(--color-success);
}

.iconError {
  background: var(--color-danger);
}

.close {
  display: inline-flex;
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  margin-left: 12px;
  padding: 0;
  border: 0;
  color: var(--color-code-text);
  background: transparent;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}
</style>
