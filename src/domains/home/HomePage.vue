<script setup lang="ts">
import { ref } from 'vue'
import { UiBadge, UiButton, UiToast } from '../../ui-kit'

const showToast = ref(true)
</script>

<template>
  <main :class="$style.page">
    <section :class="$style.hero">
      <UiBadge
        label="UI-kit · v1"
        tone="accent"
      />
      <h1 :class="$style.title">
        Платформа онлайн-курсов
      </h1>
      <p :class="$style.description">
        Базовые токены и компоненты дизайн-системы перенесены из Figma и готовы
        для экранов платформы.
      </p>
      <div :class="$style.actions">
        <UiButton label="Начать обучение" />
        <UiButton
          label="Посмотреть каталог"
          variant="secondary"
        />
        <UiButton
          label="Подробнее"
          variant="ghost"
          size="s"
        />
      </div>
    </section>

    <section :class="$style.panel">
      <div>
        <span :class="$style.eyebrow">Foundation</span>
        <h2 :class="$style.heading">
          Состояния и статусы
        </h2>
      </div>
      <div :class="$style.badges">
        <UiBadge
          label="Доступно"
          tone="success"
        />
        <UiBadge
          label="На проверке"
          tone="review"
        />
        <UiBadge
          label="Заблокировано"
          tone="danger"
        />
        <UiBadge
          label="TypeScript"
          tone="info"
        />
      </div>
    </section>

    <UiToast
      v-if="showToast"
      @close="showToast = false"
    />
  </main>
</template>

<style module>
.page {
  display: grid;
  gap: 24px;
  width: min(100% - 32px, 1120px);
  margin: 0 auto;
  padding: 64px 0;
}

.hero,
.panel {
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.hero {
  display: grid;
  justify-items: start;
  gap: 20px;
}

.title,
.heading {
  margin: 0;
  color: var(--color-text);
}

.title {
  max-width: 720px;
  font: var(--display-font);
  font-size: clamp(32px, 6vw, 56px);
  letter-spacing: -1.5px;
}

.heading {
  margin-top: 6px;
  font: var(--heading-two-font);
}

.description {
  max-width: 680px;
  margin: 0;
  color: var(--color-body);
  font-size: 16px;
  line-height: 26px;
}

.actions,
.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.panel {
  display: grid;
  gap: 24px;
}

.eyebrow {
  color: var(--color-muted);
  font: var(--meta-font);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

@media (min-width: 720px) {
  .panel {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
}
</style>
