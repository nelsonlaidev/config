import type { FlatConfig } from '../types'

import { unicornPlugin } from '../plugins'

export const unicorn = (): FlatConfig => ({
  name: 'nelsonlaidev/unicorn',
  plugins: {
    unicorn: unicornPlugin,
  },
  rules: {
    ...unicornPlugin.configs.recommended.rules,

    'unicorn/text-encoding-identifier-case': ['error', { withDash: true }],

    // Allow TanStack Start route files such as `$photoId.tsx`
    'unicorn/filename-case': ['error', { case: 'kebabCase', ignore: ['\\$'] }],

    // Too opinionated
    'unicorn/prevent-abbreviations': 'off',
    'unicorn/no-null': 'off',

    // Unnecessary
    'unicorn/no-document-cookie': 'off',
    'unicorn/prefer-string-raw': 'off',
    'unicorn/prefer-number-coercion': 'off',
    'unicorn/max-nested-calls': 'off',
  },
})
