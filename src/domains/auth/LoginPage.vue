<script setup lang="ts">
import { setAccessToken } from '@core/auth/accessToken'
import { authorCourseKeys } from '@domains/author-courses/api/keys'
import { usersKeys } from '@domains/users/api/keys'
import { useQueryClient } from '@tanstack/vue-query'
import { UiButton, UiFormField, UiIcon } from '@ui-kit'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authControllerLoging } from '../../generated/courses-api'
import AuthLayout from './ui/AuthLayout.vue'

const email = ref('')
const password = ref('')
const isPending = ref(false)
const router = useRouter()
const route = useRoute()
const queryClient = useQueryClient()

async function handleLogin() {
  if (isPending.value) {
    return
  }

  isPending.value = true
  try {
    const { data } = await authControllerLoging({
      baseUrl: import.meta.env.VITE_API_URL,
      body: { username: email.value, password: password.value },
    })
    queryClient.removeQueries({
      queryKey: usersKeys.all,
    })
    queryClient.removeQueries({
      queryKey: authorCourseKeys.all,
    })
    setAccessToken(data.access_token)

    const redirect = (route.query.redirect as string) ?? ''

    const target = redirect.startsWith('/')
      ? router.resolve(redirect)
      : undefined
    const destination = target?.meta.requiresAuth === true
      ? target.fullPath
      : { name: 'catalog' }

    await router.replace(destination)
  }
  finally {
    isPending.value = false
  }
}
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
          autocomplete="username"
          placeholder="username"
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
        :disabled="isPending"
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

.error {
  margin: 0;
  color: var(--color-danger);
  font: var(--body-small-font);
}

.submit {
  width: 100%;
}
</style>
