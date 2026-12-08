<script setup lang="ts">
interface Props {
  label?: string
  tone?:
    | 'neutral'
    | 'accent'
    | 'success'
    | 'info'
    | 'review'
    | 'danger'
    | 'behind'
}

const { label = 'Метка', tone = 'neutral' } = defineProps<Props>()
</script>

<template>
  <span
    :class="[
      $style.badge,
      $style[`badge${tone[0].toUpperCase() + tone.slice(1)}`],
    ]"
  >
    <slot name="leading" />
    {{ label }}
  </span>
</template>

<style module>
.badge {
  display: inline-flex;
  min-height: 24px;
  align-items: center;
  gap: 5px;
  padding: 0 10px;
  border-radius: 999px;
  font: var(--label-small-font);
  white-space: nowrap;
}

.badgeNeutral {
  color: var(--color-muted);
  background: var(--color-subtle);
}

.badgeAccent {
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.badgeSuccess {
  color: var(--color-success);
  background: var(--color-success-light);
}

.badgeInfo {
  color: var(--color-info);
  background: var(--color-info-light);
}

.badgeReview,
.badgeBehind {
  color: var(--color-warning);
  background: var(--color-warning-light);
}

.badgeDanger {
  color: var(--color-danger);
  background: var(--color-danger-light);
}
</style>
