<script setup lang="ts">
interface Props {
  label?: string
}

const { label = 'TypeScript' } = defineProps<Props>()
</script>

<template>
  <span :class="$style.tag">{{ label }}</span>
</template>

<style module>
.tag {
  display: inline-flex;
  min-height: 22px;
  align-items: center;
  padding: 0 10px;
  border-radius: 999px;
  color: var(--color-body);
  background: var(--color-subtle);
  font: var(--mono-small-font);
}
</style>
