import { createClient } from '@hey-api/openapi-ts'

const schemaUrl = process.env.OPENAPI_SCHEMA_URL ?? 'http://localhost:3000/api/docs-json'

createClient({
  input: {
    path: schemaUrl,
  },
  output: 'src/generated/courses-api',
  interactive: false,
  plugins: [
    {
      name: '@hey-api/client-fetch',
      throwOnError: true,
    },
    '@hey-api/typescript',
    '@tanstack/vue-query',
  ],
})
