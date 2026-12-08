<script setup lang="ts">
interface Props {
  initials?: string
  size?: 's' | 'm' | 'l'
}

const { initials = 'ИП', size = 'm' } = defineProps<Props>()
</script>

<template>
  <span
    :class="[
      $style.avatar,
      $style[
        `avatar${size === 's' ? 'Small' : size === 'm' ? 'Medium' : 'Large'}`
      ],
    ]"
  >
    {{ initials }}
  </span>
</template>

<style module>
.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
  font: var(--label-small-font);
}

.avatarSmall {
  width: 28px;
  height: 28px;
}

.avatarMedium {
  width: 32px;
  height: 32px;
}

.avatarLarge {
  width: 48px;
  height: 48px;
  font-size: 16px;
}
</style>
