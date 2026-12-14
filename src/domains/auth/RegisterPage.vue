<script setup lang="ts">
import { UiButton, UiFormField, UiIcon } from '@ui-kit'
import { ref, useId } from 'vue'
import { useRouter } from 'vue-router'
import { authControllerRegister } from '../../generated/courses-api'
import AuthLayout from './ui/AuthLayout.vue'

type RegistrationRole = 'learner' | 'author'

const selectedRole = ref<RegistrationRole>('learner')

const roleGroupId = useId()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const isPending = ref(false)
const router = useRouter()

const roles = [
  { value: 'learner', label: 'Слушатель', icon: 'book' },
  { value: 'author', label: 'Автор', icon: 'edit' },
] as const

async function handleRegister() {
  const givenName = firstName.value.trim()
  const familyName = lastName.value.trim()
  if (isPending.value || !givenName || !familyName) {
    return
  }

  isPending.value = true
  const isAuthor = selectedRole.value === 'author'
  try {
    await authControllerRegister({
      baseUrl: import.meta.env.VITE_API_URL,
      body: {
        firstName: givenName,
        lastName: familyName,
        username: email.value,
        password: password.value,
        role: isAuthor ? 'Author' : 'User',
      },
    })
    const query = isAuthor
      ? { redirect: router.resolve({ name: 'author-courses' }).fullPath }
      : {}

    await router.replace({
      name: 'login',
      query,
    })
  }
  finally {
    isPending.value = false
  }
}
</script>

<template>
  <AuthLayout
    title="Создать аккаунт"
    description="Выберите роль и заполните данные"
    variant="register"
    footer-text="Уже есть аккаунт?"
    footer-link-label="Войти"
    :footer-to="{ name: 'login' }"
  >
    <form
      :class="$style.form"
      @submit.prevent="handleRegister"
    >
      <fieldset :class="$style.roles">
        <legend :class="$style.legend">
          Я регистрируюсь как
        </legend>

        <div :class="$style.roleOptions">
          <div
            v-for="role in roles"
            :key="role.value"
            :class="[
              $style.role,
              selectedRole === role.value && $style.selected,
            ]"
          >
            <div :class="$style.roleHeader">
              <span :class="$style.roleIcon">
                <UiIcon
                  :name="role.icon"
                  :size="20"
                />
              </span>
              <input
                :id="`${roleGroupId}-${role.value}`"
                v-model="selectedRole"
                :class="$style.radio"
                :value="role.value"
                name="role"
                type="radio"
              >
            </div>
            <p :class="$style.roleLabel">
              <label
                :class="$style.roleTarget"
                :for="`${roleGroupId}-${role.value}`"
              >
                {{ role.label }}
              </label>
            </p>
          </div>
        </div>
      </fieldset>

      <div :class="$style.fields">
        <UiFormField
          v-model="firstName"
          label="Имя"
          name="firstName"
          autocomplete="given-name"
          placeholder="Ваше имя"
          required
        />
        <UiFormField
          v-model="lastName"
          label="Фамилия"
          name="lastName"
          autocomplete="family-name"
          placeholder="Ваша фамилия"
          required
        />
        <UiFormField
          v-model="email"
          label="Email"
          name="email"
          type="email"
          autocomplete="email"
          placeholder="name@example.com"
          required
        />
        <UiFormField
          v-model="password"
          label="Пароль"
          name="password"
          type="password"
          autocomplete="new-password"
          placeholder="Придумайте пароль"
          required
        />
      </div>

      <UiButton
        :class="$style.submit"
        :label="isPending ? 'Создание…' : 'Создать аккаунт'"
        :disabled="isPending || !firstName.trim() || !lastName.trim()"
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
  gap: 16px;
}

.error {
  margin: 0;
  color: var(--color-danger);
  font: var(--body-small-font);
}

.roles {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.roles .legend {
  margin-bottom: 8px;
  padding: 0;
  color: var(--color-body);
  font: var(--caption-font);
}

.roleOptions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.role {
  position: relative;
  display: grid;
  min-height: 100px;
  gap: 12px;
  padding: 14px 16px;
  border: 2px solid var(--color-border);
  border-radius: 20px;
  cursor: pointer;
}

.role:hover:not(.selected) {
  border-color: var(--color-border-strong);
}

.roleHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.roleHeader .roleIcon {
  display: inline-flex;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  color: var(--color-muted);
  background: var(--color-subtle);
}

.roleHeader .radio {
  position: relative;
  z-index: 1;
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--color-accent-strong);
}

.roleHeader .radio:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.role .roleLabel {
  margin: 0;
  font: var(--label-font);
}

.roleTarget::after {
  position: absolute;
  inset: 0;
  content: '';
}

.selected {
  border-color: var(--color-accent);
  background: var(--color-accent-light);
}

.selected .roleIcon {
  color: var(--color-on-accent);
  background: var(--color-accent);
}

.fields {
  display: grid;
  gap: 16px;
}

.submit {
  width: 100%;
}
</style>
