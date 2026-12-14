import {
  fileURLToPath,
  URL,
} from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@ui-kit': fileURLToPath(new URL('./src/ui-kit', import.meta.url)),
      '@core': fileURLToPath(new URL('./src/core', import.meta.url)),
      '@domains': fileURLToPath(new URL('./src/domains', import.meta.url)),
    },
  },
  base: '/pa',
})
