<script setup lang="ts">
interface Props {
  value?: 'junior' | 'middle' | 'senior'
}

const { value = 'middle' } = defineProps<Props>()

const levels = ['junior', 'middle', 'senior'] as const
</script>

<template>
  <span :class="$style.level">
    <span
      v-for="level in levels"
      :key="level"
      :class="[
        $style.dot,
        levels.indexOf(level) <= levels.indexOf(value) && $style.filled,
      ]"
    />
    {{ value }}
  </span>
</template>

<style module>
.level {
  display: inline-flex;
  min-height: 22px;
  align-items: center;
  gap: 3px;
  padding: 0 10px;
  border-radius: 999px;
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
  font: var(--mono-small-font);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-border-strong);
}

.filled {
  background: var(--color-accent);
}
</style>
