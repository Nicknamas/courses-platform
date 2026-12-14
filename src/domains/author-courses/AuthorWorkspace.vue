<script setup lang="ts">
import { useCurrentUserId } from '@core/auth/useCurrentUserId'
import { usersCurrentOptions } from '@domains/users/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { RouterView } from 'vue-router'

const userId = useCurrentUserId()

const { data: user } = useQuery(usersCurrentOptions(userId))
</script>

<template>
  <RouterView
    v-if="user?.role === 'Author'"
    v-slot="{ Component, route }"
  >
    <component
      :is="Component"
      :key="`${user.id}:${route.path}`"
      :author-id="user.id"
    />
  </RouterView>
  <main
    v-else-if="user || userId === undefined"
    :class="$style.page"
  >
    <h1 :class="$style.title">
      Мои курсы
    </h1>
    <p>Управление курсами доступно только авторам.</p>
  </main>
</template>

<style module>
.page {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 40px 0 64px;
}

.title {
  margin: 0;
  font: var(--heading-one-font);
  overflow-wrap: anywhere;
}
</style>
