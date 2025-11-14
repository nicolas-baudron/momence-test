import { eslintConfig } from '@nicolas-baudron/eslint-config'

export default [
  ...eslintConfig,
  {
    ignores: ['tailwind.config.js', 'eslint.config.mjs']
  }
]
