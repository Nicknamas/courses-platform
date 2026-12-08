<script setup lang="ts">
interface Props {
  label?: string
}

const { label = 'devpath' } = defineProps<Props>()
</script>

<template>
  <div :class="$style.logo">
    <span :class="$style.mark">&gt;_</span>
    <span>{{ label }}</span>
  </div>
</template>

<style module>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text);
  font: var(--logo-font);
}

.mark {
  display: inline-flex;
  width: 34px;
  height: 34px;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  color: var(--color-surface);
  background: var(--color-accent);
  font: var(--logo-mark-font);
}
</style>
