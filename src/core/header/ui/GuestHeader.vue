<script setup lang="ts">
import { UiButton } from '@ui-kit'
import HeaderLayout from './HeaderLayout.vue'
</script>

<template>
  <HeaderLayout>
    <template #actions>
      <UiButton
        label="Войти"
        variant="ghost"
        :to="{ name: 'login' }"
      />
      <UiButton
        :class="$style.registration"
        label="Регистрация"
        :to="{ name: 'register' }"
      />
    </template>
  </HeaderLayout>
</template>

<style module>
.registration {
  padding: 0 20px;
}
</style>
