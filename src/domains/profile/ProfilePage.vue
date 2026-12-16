<script setup lang="ts">
import { removeAccessToken } from '@core/auth/accessToken'
import { useCurrentUserId } from '@core/auth/useCurrentUserId'
import { usersKeys } from '@domains/users/api/keys'
import { usersCurrentOptions } from '@domains/users/api/queries'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { UiButton, UiFormField } from '@ui-kit'
import { reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { usersControllerUpdateMutation } from '../../generated/courses-api/@tanstack/vue-query.gen'

const router = useRouter()
const userId = useCurrentUserId()
const queryClient = useQueryClient()
const profileOptions = usersCurrentOptions(userId)

const { data: user } = useQuery(profileOptions)

const { mutate: save, isPending: isSaving } = useMutation({
  ...usersControllerUpdateMutation(),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: usersKeys.lists(),
    })
    queryClient.invalidateQueries({
      queryKey: usersKeys.current(userId),
    })
  },
})

const form = reactive({ firstName: '', lastName: '', username: '' })

function restoreForm() {
  if (user.value) {
    const { firstName, lastName, username } = user.value
    Object.assign(form, { firstName, lastName, username })
  }
}

watch(user, restoreForm, { immediate: true })

function logout() {
  removeAccessToken()
  return router.replace({ name: 'login' })
}

function saveProfile() {
  if (userId === undefined || !user.value || isSaving.value) {
    return
  }

  const firstName = form.firstName.trim()
  const lastName = form.lastName.trim()

  if (!firstName || !lastName) {
    return
  }

  save({
    path: { userId },
    body: { firstName, lastName, username: form.username },
  })
}
</script>

<template>
  <main :class="$style.page">
    <h1 :class="$style.title">
      Профиль
    </h1>
    <section :class="$style.card">
      <h2 :class="$style.subtitle">
        Личные данные
      </h2>
      <form @submit.prevent="saveProfile">
        <fieldset
          v-if="user"
          :class="$style.fields"
          :disabled="isSaving"
        >
          <UiFormField
            v-model="form.firstName"
            label="Имя"
            name="firstName"
            autocomplete="given-name"
            placeholder=""
            required
          />
          <UiFormField
            v-model="form.lastName"
            label="Фамилия"
            name="lastName"
            autocomplete="family-name"
            placeholder=""
            required
          />
          <UiFormField
            v-model="form.username"
            :class="$style.email"
            label="Username"
            name="username"
            autocomplete="username"
            placeholder=""
            required
          />
        </fieldset>
        <div :class="$style.actions">
          <UiButton
            label="Выйти"
            variant="secondary"
            @click="logout"
          />
          <UiButton
            v-if="user"
            label="Сохранить изменения"
            :disabled="isSaving || !form.firstName.trim() || !form.lastName.trim()"
            type="submit"
          />
        </div>
      </form>
    </section>
  </main>
</template>

<style module>
.page {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 40px 0;
}

.title {
  margin: 0 0 24px;
  font: var(--heading-one-font);
}

.card {
  width: min(100%, 720px);
  padding: 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.subtitle {
  margin: 0 0 16px;
  font: var(--heading-three-font);
}

.fields {
  display: grid;
  min-width: 0;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  border: 0;
}

.email {
  grid-column: 1 / -1;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}

.status,
.error {
  margin: 12px 0;
  font: var(--body-small-font);
}

.error {
  color: var(--color-danger);
}

@media (width <= 520px) {
  .fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
