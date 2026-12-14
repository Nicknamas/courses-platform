<script setup lang="ts">
import { useQuery } from '@tanstack/vue-query'
import { usersListOptions } from './api/queries'
import { userRoleLabels } from './model/role'

const { data: users } = useQuery(usersListOptions())
</script>

<template>
  <main :class="$style.page">
    <h1 :class="$style.title">
      Пользователи
    </h1>
    <div :class="$style.card">
      <table>
        <thead>
          <tr>
            <th scope="col">
              Имя
            </th>
            <th scope="col">
              Email
            </th>
            <th scope="col">
              Роль
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in users"
            :key="user.id"
          >
            <td>{{ user.firstName }} {{ user.lastName }}</td>
            <td>{{ user.username }}</td>
            <td>{{ userRoleLabels[user.role] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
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
  overflow-x: auto;
  padding: 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.card p {
  margin: 0 0 16px;
}

.card p:last-child {
  margin-bottom: 0;
}

.card table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font: var(--body-small-font);
}

.card th,
.card td {
  padding: 12px 16px 12px 0;
  border-bottom: 1px solid var(--color-border);
}

.card tbody tr:last-child td {
  border-bottom: 0;
}
</style>
