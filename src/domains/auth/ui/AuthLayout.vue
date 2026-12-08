<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { UiLogo } from '@ui-kit'
import { RouterLink } from 'vue-router'

interface Props {
  title: string
  description: string
  variant: 'login' | 'register'
  footerText: string
  footerLinkLabel: string
  footerTo: RouteLocationRaw
}

const {
  title,
  description,
  variant,
  footerText,
  footerLinkLabel,
  footerTo,
} = defineProps<Props>()
</script>

<template>
  <main :class="$style.page">
    <div :class="$style.content">
      <RouterLink
        :to="{ name: 'home' }"
        :class="$style.logo"
      >
        <UiLogo />
      </RouterLink>

      <section :class="[$style.card, $style[variant]]">
        <div :class="$style.heading">
          <p :class="$style.title">
            {{ title }}
          </p>
          <p :class="$style.description">
            {{ description }}
          </p>
        </div>

        <slot />

        <div :class="$style.footer">
          <p :class="$style.footerText">
            {{ footerText }}
          </p>
          <RouterLink
            :to="footerTo"
            :class="$style.footerLink"
          >
            {{ footerLinkLabel }}
          </RouterLink>
        </div>
      </section>
    </div>
  </main>
</template>

<style module>
.page {
  display: grid;
  height: 100dvh;
  overflow: auto;
}

.content {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 24px;
  padding: 48px;
}

.logo {
  display: inline-flex;
  border-radius: 11px;
}

.card {
  display: grid;
  width: 480px;
  gap: 24px;
  padding: 40px;
  border-radius: 28px;
  background: var(--color-surface);
  box-shadow: var(--shadow-raised);
}

.heading {
  display: grid;
  gap: 4px;
}

.heading .title {
  margin: 0;
  font: var(--heading-one-font);
}

.heading .description {
  margin: 0;
  color: var(--color-body);
  font: var(--body-small-font);
}

.register {
  gap: 16px;
  padding: 36px;
}

.register .title {
  font: var(--heading-two-font);
}

.footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.footer .footerText {
  margin: 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.footer .footerLink {
  color: var(--color-accent-deep);
  font: var(--label-font);
}

.footer .footerLink:hover {
  color: var(--color-accent-strong);
}

.logo:focus-visible,
.footer .footerLink:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}
</style>
