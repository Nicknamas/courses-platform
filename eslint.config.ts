import antfu from '@antfu/eslint-config'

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
)
