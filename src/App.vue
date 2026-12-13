<script setup lang="ts">
import { VueQueryDevtools } from '@tanstack/vue-query-devtools'
import { client } from './generated/courses-api/client.gen'

function getAccessToken() {
  return localStorage.getItem('accessToken') ?? undefined
}

const defaultBaseUrl = import.meta.env.DEV
  ? 'http://localhost:8000'
  : ''

client.setConfig({
  baseUrl: import.meta.env.VITE_API_URL ?? defaultBaseUrl,
  auth: getAccessToken,
})

client.interceptors.request.use((request, options) => {
  if (!options.security?.length && !request.headers.has('Authorization')) {
    const token = getAccessToken()
    if (token) {
      request.headers.set('Authorization', `Bearer ${token}`)
    }
  }

  return request
})
</script>

<template>
  <VueQueryDevtools />
  <RouterView />
</template>
