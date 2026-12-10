<script setup lang="ts">
interface Props {
  value?: number
  label?: string
  expected?: number
}

const {
  value = 68,
  label = '8 из 12 уроков',
  expected = 50,
} = defineProps<Props>()
</script>

<template>
  <div :class="$style.progress">
    <div :class="$style.header">
      <span>{{ label }}</span>
      <span :class="$style.percent">{{ value }}%</span>
    </div>
    <div :class="$style.track">
      <span
        :class="$style.fill"
        :style="{
          width: `${Math.min(100, Math.max(0, value))}%`,
        }"
      />
      <span
        v-if="expected"
        :class="$style.expected"
        :style="{
          left: `${expected}%`,
        }"
      />
    </div>
  </div>
</template>

<style module>
.progress {
  display: grid;
  gap: 8px;
  width: 240px;
}

.header {
  display: flex;
  justify-content: space-between;
  color: var(--color-body);
  font: var(--meta-font);
}

.percent {
  color: var(--color-text);
  font: var(--mono-small-font);
}

.track {
  position: relative;
  height: 8px;
  overflow: visible;
  border-radius: 999px;
  background: var(--color-hover);
}

.fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--progress-fill, var(--color-accent));
}

.expected {
  position: absolute;
  top: -5px;
  width: 4px;
  height: 18px;
  border: 1px solid var(--color-surface);
  border-radius: 2px;
  background: var(--color-text);
  transform: translateX(-50%);
}
</style>
