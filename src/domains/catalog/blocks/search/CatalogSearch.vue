<script setup lang="ts">
import { UiButton, UiSearch } from '@ui-kit'

const emit = defineEmits<{ search: [] }>()
const searchText = defineModel<string>({ required: true })
</script>

<template>
  <div :class="$style.hero">
    <p :class="$style.title">
      Каталог курсов
    </p>
    <form
      :class="$style.searchForm"
      @submit.prevent="emit('search')"
    >
      <UiSearch
        v-model="searchText"
        :class="$style.search"
        placeholder="NestJS, Docker, SQL, React..."
      >
        <template #trailing>
          <UiButton
            label="Найти"
            type="submit"
          />
        </template>
      </UiSearch>
    </form>
  </div>
</template>

<style module>
.hero {
  display: grid;
  width: 640px;
  justify-self: center;
  gap: 20px;
  padding: 48px 0 8px;
}

.hero .title {
  margin: 0;
  font: var(--display-font);
  text-align: center;
}

.searchForm {
  width: 100%;
}

.searchForm .search {
  min-height: 56px;
  padding: 6px 6px 6px 20px;
  border: 0;
  box-shadow: var(--shadow-card);
}

.searchForm .search:focus-within {
  box-shadow: var(--shadow-focus);
}
</style>
