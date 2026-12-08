<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { RouterLink } from 'vue-router'
import UiAvatar from './Avatar.vue'
import UiLevel from './Level.vue'
import UiTechTag from './TechTag.vue'

interface Props {
  title?: string
  author?: string
  initials?: string
  tags?: string[]
  level?: 'junior' | 'middle' | 'senior'
  meta?: string
  command?: string
  to?: RouteLocationRaw
}

interface Emits {
  open: []
}

const {
  title = 'NestJS: от основ до продакшена',
  author = 'Илья Петров',
  initials = 'ИП',
  tags = ['NestJS', 'TypeScript', 'PostgreSQL'],
  level = 'middle',
  meta = '12 уроков · старт 1 дек · 5 мест',
  command = 'nest new api',
  to,
} = defineProps<Props>()

const emit = defineEmits<Emits>()
</script>

<template>
  <article :class="$style.card">
    <div :class="$style.cover">
      <div :class="$style.dots">
        <span :class="$style.dot" />
        <span :class="$style.dot" />
        <span :class="$style.dot" />
      </div>
      <p :class="$style.command">
        <span :class="$style.prompt">$</span>
        {{ command }}<span :class="$style.cursor" />
      </p>
    </div>
    <div :class="$style.body">
      <div :class="$style.tags">
        <UiTechTag
          v-for="tag in tags"
          :key="tag"
          :label="tag"
        />
      </div>
      <p :class="$style.title">
        <RouterLink
          v-if="to"
          :to="to"
          :class="$style.titleLink"
        >
          {{ title }}
        </RouterLink>
        <button
          v-else
          :class="$style.titleButton"
          type="button"
          @click="emit('open')"
        >
          {{ title }}
        </button>
      </p>
      <div :class="$style.author">
        <UiAvatar
          :initials="initials"
          size="s"
        />
        <p :class="$style.authorName">
          {{ author }}
        </p>
      </div>
      <div :class="$style.footer">
        <UiLevel :value="level" />
        <p :class="$style.meta">
          {{ meta }}
        </p>
      </div>
    </div>
  </article>
</template>

<style module>
.card {
  min-width: 0;
  padding: 8px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.cover {
  display: grid;
  height: 160px;
  align-content: space-between;
  padding: 16px;
  border-radius: 16px;
  color: var(--color-code-text);
  background: var(--color-code-bg);
}

.dots {
  display: flex;
  gap: 6px;
}

.dots .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-danger);
}

.dots .dot:nth-child(2) {
  background: var(--color-accent);
}

.dots .dot:nth-child(3) {
  background: var(--color-success);
}

.cover .command {
  overflow: hidden;
  margin: 0;
  font: var(--mono-font);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.command .prompt {
  margin-right: 4px;
  color: var(--color-accent);
}

.command .cursor {
  display: inline-block;
  width: 8px;
  height: 16px;
  margin-left: 8px;
  vertical-align: -3px;
  border-radius: 2px;
  background: var(--color-accent);
}

.body {
  display: grid;
  gap: 12px;
  padding: 16px 8px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.body .title,
.author .authorName,
.footer .meta {
  margin: 0;
}

.title .titleLink,
.title .titleButton {
  color: var(--color-text);
  font: var(--heading-three-font);
}

.title .titleLink {
  display: block;
}

.title .titleButton {
  padding: 0;
  border: 0;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.title .titleLink:hover,
.title .titleButton:hover {
  color: var(--color-accent-deep);
}

.title .titleLink:focus-visible,
.title .titleButton:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.author,
.footer {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-body);
  font: var(--meta-font);
}

.footer .meta {
  min-width: 0;
}
</style>
