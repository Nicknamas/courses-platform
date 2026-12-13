import antfu from '@antfu/eslint-config'
import pluginQuery from '@tanstack/eslint-plugin-query'

export default antfu(
  {
    vue: {
      overrides: {
        'vue/max-attributes-per-line': [
          'error',
          {
            singleline: {
              max: 1,
            },
            multiline: {
              max: 1,
            },
          },
        ],
        'vue/multiline-html-element-content-newline': [
          'error',
          {
            ignores: [],
          },
        ],
      },
    },
    formatters: true,
    ignores: ['src/generated/**'],
    rules: {
      'node/prefer-global/process': 'off',
      'no-console': [
        'error',
        {
          allow: ['warn', 'error', 'debug'],
        },
      ],
    },
  },
  ...pluginQuery.configs['flat/recommended'],
)
