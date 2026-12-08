<script setup lang="ts">
import type { Course, CourseLevel } from './model/courses'
import {
  UiButton,
  UiCourseCard,
  UiIcon,
  UiPagination,
  UiSearch,
} from '@ui-kit'
import { computed, ref, useTemplateRef, watch } from 'vue'
import { courseCategories, courseLevels, demoCourses } from './model/courses'

const searchText = ref('')

const selectedCategory = ref('all')
const selectedLevels = ref<CourseLevel[]>([])

const currentPage = ref(1)
const coursesPerPage = 9

const resultsElement = useTemplateRef<HTMLDivElement>('resultsElement')

const categoryCounts = computed(() => {
  const counts: Record<string, number> = {
    all: demoCourses.length,
  }

  for (const course of demoCourses) {
    counts[course.category] = (counts[course.category] ?? 0) + 1
  }

  return counts
})

const levelCounts = computed(() => {
  const counts: Record<CourseLevel, number> = {
    junior: 0,
    middle: 0,
    senior: 0,
  }

  for (const course of demoCourses) {
    counts[course.level] += 1
  }

  return counts
})

const filteredCourses = computed(() => {
  const courses: Course[] = []

  for (const course of demoCourses) {
    if (
      selectedCategory.value !== 'all'
      && course.category !== selectedCategory.value
    ) {
      continue
    }

    if (
      selectedLevels.value.length
      && !selectedLevels.value.includes(course.level)
    ) {
      continue
    }

    courses.push(course)
  }

  return courses
})

const totalPages = computed(() => {
  return Math.ceil(filteredCourses.value.length / coursesPerPage)
})

const visibleCourses = computed(() => {
  const startIndex = (currentPage.value - 1) * coursesPerPage

  return filteredCourses.value.slice(startIndex, startIndex + coursesPerPage)
})

const resultLabel = computed(() => {
  const count = filteredCourses.value.length
  const lastTwoDigits = count % 100
  const lastDigit = count % 10

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `Найдено ${count} курсов`
  }

  if (lastDigit === 1) {
    return `Найден ${count} курс`
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `Найдено ${count} курса`
  }

  return `Найдено ${count} курсов`
})

watch([
  selectedCategory,
  selectedLevels,
], () => {
  currentPage.value = 1
})

function handleSearch() {}

function resetFilters() {
  searchText.value = ''

  selectedCategory.value = 'all'
  selectedLevels.value = []

  currentPage.value = 1
}

function changePage(page: number) {
  if (page < 1 || page > totalPages.value) {
    return
  }

  currentPage.value = page
  resultsElement.value?.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <main :class="$style.catalog">
    <div :class="$style.hero">
      <p :class="$style.title">
        Каталог курсов
      </p>
      <form
        :class="$style.searchForm"
        @submit.prevent="handleSearch"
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
    <div :class="$style.categories">
      <button
        v-for="category in courseCategories"
        :key="category.id"
        :class="[$style.category, selectedCategory === category.id && $style.selected]"
        type="button"
        @click="selectedCategory = category.id"
      >
        <p :class="$style.categoryName">
          {{ category.label }}
        </p>
        <p :class="$style.categoryCount">
          {{ categoryCounts[category.id] ?? 0 }}
        </p>
      </button>
    </div>
    <div :class="$style.content">
      <aside :class="$style.filters">
        <div :class="$style.filterHeader">
          <div :class="$style.filterHeading">
            <UiIcon
              name="filter"
              :size="20"
            />
            <p :class="$style.filterTitle">
              Фильтры
            </p>
          </div>
          <UiButton
            :class="$style.reset"
            label="Сбросить"
            variant="ghost"
            size="s"
            @click="resetFilters"
          />
        </div>
        <fieldset :class="$style.levels">
          <legend :class="$style.legend">
            Уровень
          </legend>
          <label
            v-for="level in courseLevels"
            :key="level"
            :class="$style.level"
          >
            <input
              v-model="selectedLevels"
              :class="$style.checkbox"
              :value="level"
              type="checkbox"
            >
            <p :class="$style.levelName">
              {{ level }}
            </p>
            <p :class="$style.levelCount">
              {{ levelCounts[level] }}
            </p>
          </label>
        </fieldset>
      </aside>
      <div
        ref="resultsElement"
        :class="$style.results"
      >
        <p :class="$style.resultCount">
          {{ resultLabel }}
        </p>
        <div
          v-if="visibleCourses.length"
          :class="$style.grid"
        >
          <UiCourseCard
            v-for="course in visibleCourses"
            :key="course.id"
            :title="course.title"
            :author="course.author"
            :initials="course.initials"
            :tags="course.tags"
            :level="course.level"
            :meta="course.meta"
            :command="course.command"
            :to="{
              name: 'course',
              params: { courseId: course.id },
            }"
          />
        </div>
        <div
          v-else
          :class="$style.empty"
        >
          <UiIcon
            name="search"
            :size="32"
          />
          <p :class="$style.emptyTitle">
            Курсы не найдены
          </p>
          <p :class="$style.emptyDescription">
            Попробуйте другой запрос или сбросьте фильтры.
          </p>
          <UiButton
            label="Сбросить фильтры"
            variant="secondary"
            @click="resetFilters"
          />
        </div>
        <UiPagination
          v-if="visibleCourses.length"
          :class="$style.pagination"
          :page="currentPage"
          :total-pages="totalPages"
          @change="changePage"
        />
      </div>
    </div>
  </main>
</template>

<style module>
.catalog {
  display: grid;
  width: 1280px;
  gap: 28px;
  margin: 0 auto;
  padding-bottom: 72px;
}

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

.categories {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.category {
  display: inline-flex;
  min-height: 38px;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  color: var(--color-text);
  background: var(--color-surface);
  cursor: pointer;
}

.category .categoryName {
  margin: 0;
  font: var(--label-font);
}

.category .categoryCount {
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
}

.category:hover {
  border-color: var(--color-border-strong);
}

.category:focus-visible,
.level .checkbox:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.selected {
  border-color: var(--color-text);
  color: var(--color-on-accent);
  background: var(--color-text);
}

.selected .categoryCount {
  color: var(--color-on-accent);
}

.content {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}

.filters {
  padding: 16px 24px 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.filterHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.filterHeading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filterHeading .filterTitle {
  margin: 0;
  font: var(--heading-three-font);
}

.filterHeader .reset {
  padding: 0;
}

.levels {
  display: grid;
  min-width: 0;
  gap: 8px;
  margin: 20px 0 0;
  padding: 0;
  border: 0;
}

.levels .legend {
  margin-bottom: 12px;
  padding: 0;
  font: var(--label-font);
}

.level {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.level .checkbox {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--color-accent-strong);
  cursor: pointer;
}

.level .levelName {
  margin: 0;
  color: var(--color-body);
  font: var(--body-small-font);
}

.level .levelCount {
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
}

.results {
  display: grid;
  gap: 24px;
  scroll-margin-top: 24px;
}

.results .resultCount {
  margin: 0;
  font: var(--heading-three-font);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 24px;
}

.results .pagination {
  justify-content: center;
  margin-top: 12px;
}

.empty {
  display: grid;
  min-height: 320px;
  align-content: center;
  justify-items: center;
  gap: 16px;
  padding: 40px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  color: var(--color-muted);
  background: var(--color-surface);
}

.empty .emptyTitle {
  margin: 0;
  color: var(--color-text);
  font: var(--heading-two-font);
}

.empty .emptyDescription {
  margin: 0;
  font: var(--body-small-font);
}
</style>
