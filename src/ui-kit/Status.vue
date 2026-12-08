<script setup lang="ts">
interface Props {
  label?: string
  tone?:
    | 'done'
    | 'available'
    | 'review'
    | 'returned'
    | 'waiting'
    | 'overdue'
    | 'behind'
    | 'locked'
}

const { label = 'Пройден', tone = 'done' } = defineProps<Props>()
</script>

<template>
  <span
    :class="[
      $style.status,
      $style[`status${tone[0].toUpperCase() + tone.slice(1)}`],
    ]"
  >
    <span aria-hidden="true">
      {{ tone === 'done' ? '✓' : tone === 'locked' ? '•' : '!' }}
    </span>
    {{ label }}
  </span>
</template>

<style module>
.status {
  display: inline-flex;
  min-height: 24px;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border-radius: 999px;
  font: var(--label-small-font);
}

.statusDone {
  color: var(--color-success);
  background: var(--color-success-light);
}

.statusAvailable {
  color: var(--color-info);
  background: var(--color-info-light);
}

.statusReview,
.statusBehind {
  color: var(--color-warning);
  background: var(--color-warning-light);
}

.statusReturned,
.statusOverdue {
  color: var(--color-danger);
  background: var(--color-danger-light);
}

.statusWaiting,
.statusLocked {
  color: var(--color-muted);
  background: var(--color-subtle);
}
</style>
