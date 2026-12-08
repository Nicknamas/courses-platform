<script setup lang="ts">
import { UiButton, UiFormField, UiIcon } from '@ui-kit'
import { ref } from 'vue'
import AuthLayout from './ui/AuthLayout.vue'

const email = ref('')
const password = ref('')

function handleLogin() {}
</script>

<template>
  <AuthLayout
    title="С возвращением"
    description="Войдите, чтобы продолжить обучение по графику"
    variant="login"
    footer-text="Ещё нет аккаунта?"
    footer-link-label="Зарегистрироваться"
    :footer-to="{ name: 'register' }"
  >
    <form
      :class="$style.form"
      @submit.prevent="handleLogin"
    >
      <div :class="$style.fields">
        <UiFormField
          v-model="email"
          label="Email"
          name="email"
          type="email"
          autocomplete="username"
          placeholder="name@example.com"
          required
        />
        <UiFormField
          v-model="password"
          label="Пароль"
          name="password"
          type="password"
          autocomplete="current-password"
          placeholder="Введите пароль"
          required
        />
      </div>

      <UiButton
        :class="$style.submit"
        label="Войти"
        type="submit"
      >
        <template #trailing>
          <UiIcon
            name="chevronRight"
            :size="16"
          />
        </template>
      </UiButton>
    </form>
  </AuthLayout>
</template>

<style module>
.form {
  display: grid;
  gap: 24px;
}

.fields {
  display: grid;
  gap: 16px;
}

.submit {
  width: 100%;
}
</style>
