# @nelsonlaidev/eslint-config

## 6.2.0

### Minor Changes

- 8265ed3: Add optional `pandacss()` presets for ESLint and Oxlint using `@pandacss/eslint-plugin`.

## 6.1.3

### Patch Changes

- d5ff134: Disable `better-tailwindcss/enforce-canonical-classes`, `better-tailwindcss/no-restricted-classes`, and all `sonarjs/aws-*` rules in both presets to improve linting performance and remove unused rules.

## 6.1.2

### Patch Changes

- 01201f3: Ignore `$` in `unicorn/filename-case` so TanStack Start route files such as `$photoId.tsx` no longer trigger the rule.

## 6.1.1

### Patch Changes

- dde59f5: Limit `sonarjs/no-empty-test-file` to JavaScript and TypeScript files with `.spec`, `.test`, or `.cy` before the extension so ordinary source files no longer trigger the rule.

## 6.1.0

### Minor Changes

- 82a21a1: Add an optional `paraglide()` preset that reports dynamic access to Paraglide messages.

## 6.0.4

### Patch Changes

- 2e00990: Disable `sonarjs/no-unused-vars` in both presets so unused variables are reported once by the existing unused-variable rule.

## 6.0.3

### Patch Changes

- ae0eaed: Allow throwing TanStack Router's `NotFoundError` in the `only-throw-error` rule so `throw notFound()` passes linting.

## 6.0.2

### Patch Changes

- Updated dependencies [01a289b]
  - @nelsonlaidev/eslint-plugin@0.2.6

## 6.0.1

### Patch Changes

- a9aca63: Ignore boolean primitives in the prefer-nullish-coalescing rule.

## 6.0.0

### Major Changes

- 1b49601: Move optional preset dependencies to optional peers and load them only when their presets are called. Install the dependencies for React, Next.js, StyleX, Tailwind CSS, Vitest, Playwright, and Prettier explicitly when enabling those presets.

  Optional presets now return promises to load their dependencies with native dynamic imports. Await each preset before passing it to `defineConfig()` or `defineConfig.withOptions()`, for example `defineConfig(await react(), await stylex())`. The base configuration remains synchronous.

## 5.2.1

### Patch Changes

- 02ee7ca: Disable `@stylexjs/no-lookahead-selectors` in the `stylex()` preset.

## 5.2.0

### Minor Changes

- cf10794: Add a new `stylex()` preset that enables the `@stylexjs/eslint-plugin` rules for StyleX projects.

## 5.1.0

### Minor Changes

- 8266a77: Enable the `better-tailwindcss/no-concatenated-classes` rule in the Tailwind CSS preset and update ESLint plugin dependencies.

## 5.0.0

### Major Changes

- 8d92337: Refactor the package around an explicit, composable ESLint flat-config API.

  This release includes a few breaking changes:
  - `defineConfig()` no longer accepts framework and tool options. Pass project-specific flat configs and optional presets directly as arguments instead.
  - React, Next.js, and Prettier are no longer enabled automatically when their packages are installed. Enable every optional integration explicitly.
  - The `react`, `nextjs`, `tailwindcss`, `vitest`, `playwright`, and `prettier` preset factories are now exported from the package root.
  - Optional preset factories now accept an ESLint flat config object for overrides. Configure `files`, `settings`, `rules`, and other ESLint fields using their native flat-config shapes.
  - The specialized `JsxA11yConfigOptions`, `PlaywrightOptions`, `TailwindCSSOptions`, and `VitestOptions` types have been removed.
  - React and Tailwind CSS presets do not set `files`, so they apply to every file matched by ESLint unless a `files` override is provided. Vitest and Playwright should normally receive an explicit `files` override as well.
  - Prettier conflict rules are only enabled when `prettier()` is passed explicitly. Keep it last so it can disable rules added by earlier configs.
  - Config names have been consolidated from separate setup and rules entries to `nelsonlaidev/<preset>` names.

  Use `defineConfig.withOptions(options, ...configs)` for the two options consumed while creating the base config: `ignores` and `typescriptResolver`.

  Before:

  ```ts
  import { defineConfig } from '@nelsonlaidev/eslint-config'

  export default defineConfig({
    ignores: ['generated/**'],
    react: true,
    nextjs: true,
    tailwindcss: {
      entryPoint: './src/globals.css',
    },
    vitest: {
      files: ['**/*.test.ts'],
    },
    prettier: true,
  })
  ```

  After:

  ```ts
  import { defineConfig, nextjs, prettier, react, tailwindcss, vitest } from '@nelsonlaidev/eslint-config'

  export default defineConfig.withOptions(
    {
      ignores: ['generated/**'],
    },
    react(),
    nextjs(),
    tailwindcss({
      settings: {
        'better-tailwindcss': {
          entryPoint: './src/globals.css',
        },
      },
    }),
    vitest({
      files: ['**/*.test.ts'],
    }),
    prettier(),
  )
  ```

  Projects that do not need base options can use the shorter form:

  ```ts
  export default defineConfig(react(), nextjs(), prettier())
  ```

## 4.2.0

### Minor Changes

- 30e58fa: Refactor built-in presets to handle array-form rule options and numeric severity.
- 30e58fa: Stop injecting default and custom `better-tailwindcss` selectors in shared configs. Consumers can now provide `tailwindcss.selectors` explicitly when they need custom class detection.
- 30e58fa: Add `cwd` setting support for `better-tailwindcss`, bump eslint plugin dependencies to latest versions, add `enforce-consistent-variant-order` tailwindcss rule, disable `@eslint-react/static-components` (not production-ready), disable `sonarjs/assertions-in-tests`.

### Patch Changes

- 30e58fa: Drop `@eslint/core` dependency, use built-in `Linter.RuleEntry` type from ESLint instead of `RuleConfig` for rule severity handling.
- Updated dependencies [30e58fa]
  - @nelsonlaidev/eslint-plugin@0.2.5

## 4.1.0

### Minor Changes

- 9242277: Add a `typescriptResolver` option.
  - Configure `import-x` to use `eslint-import-resolver-typescript` with monorepo-friendly default project globs.
  - Allow overriding resolver behavior through `defineConfig({ typescriptResolver })`.
  - Document resolver defaults and customization in the package README.

## 4.0.0

### Major Changes

- ae4fd8d: Restore and undeprecate `@nelsonlaidev/eslint-config`, and refresh the shared preset against the previous `3.7.1` release.

  This release includes a few breaking option changes:
  - Rename the `jsx` option to `jsxA11y`.
  - Rename Tailwind CSS options to the new shape: `canonicalClasses` -> `canonical`, `consistentClassOrder` -> `classOrder`, `noRestrictedClasses` -> `restrict`, `noUnknownClasses` -> `ignore`, and `noUnnecessaryWhitespace` -> `whitespace`.
  - Simplify the `playwright` options to only accept `files`, `assertFunctionNames`, and `assertFunctionPatterns`.
  - Remove `importX` options entirely. `importX` no longer accepts configuration because the related configurable rules, `import-x/no-namespace` and `import-x/no-unassigned-import`, are now disabled in the preset.

  It also updates the preset behavior by enabling `unused-imports`, adding built-in JSDoc validation with `jsdoc/check-tag-names` and `jsdoc/empty-tags`, splitting several setup and rules configs for clearer composition, tightening some `import-x` and React rules, disabling overlapping SonarJS rules, and refreshing the underlying ESLint plugin dependency set, including `eslint-plugin-jsdoc`.

  Migration guide:

  ```ts
  // Before
  defineConfig({
    jsx: {
      a11y: {
        components: {
          Link: 'a',
        },
      },
    },
  })

  // After
  defineConfig({
    jsxA11y: {
      a11y: {
        components: {
          Link: 'a',
        },
      },
    },
  })
  ```

  ```ts
  // Before
  defineConfig({
    tailwindcss: {
      canonicalClasses: {
        logical: true,
      },
      consistentClassOrder: {
        order: 'official',
      },
      noRestrictedClasses: {
        restrict: ['container'],
      },
      noUnknownClasses: {
        ignore: ['prose-custom'],
      },
      noUnnecessaryWhitespace: {
        allowMultiline: true,
      },
    },
  })

  // After
  defineConfig({
    tailwindcss: {
      canonical: {
        logical: true,
      },
      classOrder: {
        order: 'official',
      },
      restrict: ['container'],
      ignore: ['prose-custom'],
      whitespace: {
        allowMultiline: true,
      },
    },
  })
  ```

  ```ts
  // Before
  defineConfig({
    playwright: {
      files: ['e2e/**/*.spec.ts'],
      expectExpect: {
        assertFunctionNames: ['expectStatus'],
      },
      validTitle: {
        disallowedWords: ['only'],
      },
    },
  })

  // After
  defineConfig({
    playwright: {
      files: ['e2e/**/*.spec.ts'],
      assertFunctionNames: ['expectStatus'],
    },
  })
  ```

  ```ts
  // Before
  defineConfig({
    importX: {
      noNamespace: {
        ignore: ['zod'],
      },
      noUnassignedImport: {
        allow: ['**/*.css'],
      },
    },
  })

  // After
  defineConfig({
    // Remove the importX option entirely.
  })
  ```

### Patch Changes

- Updated dependencies [d84896c]
  - @nelsonlaidev/eslint-plugin@0.2.4

## 3.7.1

### Patch Changes

- 65a56c6: Move `eslint-import-resolver-typescript` to dependencies

## 3.7.0

### Minor Changes

- d69bd3e: Integrate `@nelsonlaidev/eslint-plugin` into the shared ESLint config
  - Add `@nelsonlaidev/eslint-plugin` as a dependency
  - Enable all custom rules by default (`lucide-icon-suffix`, `lucide-prefer-loader-icon`, `lucide-prefer-trash2-icon`, `shadcn-cn-wrap-variants`, `shadcn-cva-variants-suffix`, `shadcn-prefer-spinner`)

### Patch Changes

- Updated dependencies [9cd534b]
  - @nelsonlaidev/eslint-plugin@0.1.0

## 3.6.0

### Minor Changes

- b77d673: Update ESLint plugin dependencies and migrate `eslint-plugin-better-tailwindcss` to v4.3.1 API

  The `TailwindCSSOptions` type has been updated to reflect breaking changes in `eslint-plugin-better-tailwindcss@4.3.1`. The separate `attributes`, `callees`, `variables`, and `tags` options have been replaced by a single unified `selectors` option.

  **Breaking change for `tailwindcss` config users:** Replace your `attributes`, `callees`, `variables`, and `tags` options with the new `selectors` option. See the [plugin docs](https://github.com/schoero/eslint-plugin-better-tailwindcss/blob/main/docs/settings/settings.md#selectors) for details.

  Also bumps the following dependencies to their latest versions:
  - `@eslint-react/eslint-plugin` `^2.8.1` → `^2.13.0`
  - `@stylistic/eslint-plugin` `^5.7.1` → `^5.9.0`
  - `@typescript-eslint/eslint-plugin` `^8.54.0` → `^8.56.1`
  - `@typescript-eslint/parser` `^8.54.0` → `^8.56.1`
  - `@vitest/eslint-plugin` `^1.6.6` → `^1.6.9`
  - `eslint-config-flat-gitignore` `^2.1.0` → `^2.2.1`
  - `eslint-plugin-command` `^3.4.0` → `^3.5.2`
  - `eslint-plugin-de-morgan` `^2.0.0` → `^2.1.1`
  - `eslint-plugin-n` `^17.23.2` → `^17.24.0`
  - `eslint-plugin-playwright` `^2.5.1` → `^2.8.0`
  - `eslint-plugin-sonarjs` `^3.0.6` → `^4.0.0`
  - `eslint-plugin-unicorn` `^62.0.0` → `^63.0.0`
  - `eslint-plugin-unused-imports` `^4.3.0` → `^4.4.1`
  - `globals` `^17.2.0` → `^17.4.0`

## 3.5.0

### Minor Changes

- 2f7e0a4: Add `import-x/consistent-type-specifier-style` rule to the import-x config

## 3.4.0

### Minor Changes

- 75f814e: Add `jsx-a11y/anchor-is-valid` rule to the JSX config with `Link` component and `to` specialLink support

## 3.3.0

### Minor Changes

- 53bbbea: Enable `unicorn/text-encoding-identifier-case` with `withDash: true` option in the unicorn config.

## 3.2.0

### Minor Changes

- 4bf1bfd: Add `noUnassignedImport` option to `import-x` config to allow custom glob patterns in the `no-unassigned-import` rule. This follows the same pattern as the existing `noNamespace` option, enabling users to extend the default allowed patterns for unassigned imports.

## 3.1.0

### Minor Changes

- 004bf7e: Add `eslint-plugin-promise` to enforce best practices for JavaScript promises, including rules for always returning values, avoiding nested promises, and preferring async/await over .then().catch() chains.

### Patch Changes

- 004bf7e: Replace `eslint-plugin-prettier` with `eslint-config-prettier`. This change removes the `prettier/prettier` ESLint rule which was causing significant performance issues. The new approach simply disables ESLint rules that conflict with Prettier, while letting Prettier handle formatting separately. This provides better performance while maintaining compatibility between ESLint and Prettier.
- 004bf7e: Add more ESLint rules to `javascript` and `typescript` configs.
- 004bf7e: Disable `@typescript-eslint/consistent-type-definitions` and `@typescript-eslint/consistent-indexed-object-style` rules in `.d.ts` declaration files. These rules are disabled to allow using interfaces in declaration files, which is necessary when extending types from other packages that use interfaces.

## 3.0.1

### Patch Changes

- 7e684c7: Add a `prettier` option to disable the Prettier ESLint plugin and auto-enable it only when Prettier is installed.

## 3.0.0

### Major Changes

- e0457bb: Refactor Tailwind CSS configuration to support more customization options.

  The `tailwindEntryPoint` option has been replaced with a more flexible `tailwindcss` object that accepts comprehensive configuration options:

  ```ts
  // Before
  export default defineConfig({
    tailwindEntryPoint: './src/globals.css',
  })

  // After
  export default defineConfig({
    tailwindcss: {
      entryPoint: './src/globals.css',
      tailwindConfig: './tailwind.config.ts',
      tsconfig: './tsconfig.json',
      canonicalClasses: { logical: true },
      consistentClassOrder: { order: 'official' },
      consistentLineWrapping: { printWidth: 120 },
      noUnknownClasses: { ignore: [] },
      noRestrictedClasses: { restrict: [] },
      noUnnecessaryWhitespace: { allowMultiline: true },
    },
  })
  ```

  All Tailwind CSS rule options are now individually configurable with sensible defaults applied automatically.

- e0457bb: Remove `overrides` configuration option from ESLint config

  The `overrides` option has been removed. Users should now pass custom ESLint configurations directly via the spread parameter in `defineConfig()`:

  ```ts
  // Before
  export default defineConfig({
    overrides: {
      typescript: { '@typescript-eslint/no-explicit-any': 'off' },
    },
  })

  // After
  export default defineConfig(
    {},
    {
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
      },
    },
  )
  ```

- e0457bb: Remove `tsconfigRootDir` configuration option

  The `tsconfigRootDir` option has been removed from the configuration API. The TypeScript configuration now automatically uses `process.cwd()` as the root directory. Users no longer need to specify this option.

  ```ts
  // Before
  export default defineConfig({
    tsconfigRootDir: import.meta.dirname,
  })

  // After
  export default defineConfig()
  ```

- e0457bb: Replace vitest/playwright glob options with option objects passed to their config helpers.

  ```ts
  // Before
  export default defineConfig({
    vitestGlob: 'tests/**/*.test.{ts,tsx}',
    playwrightGlob: 'e2e/**/*.spec.{ts,tsx}',
  })

  // After
  export default defineConfig({
    vitest: {
      files: 'tests/**/*.test.{ts,tsx}',
    },
    playwright: {
      files: 'e2e/**/*.spec.{ts,tsx}',
    },
  })
  ```

### Minor Changes

- e0457bb: Add JSX configuration options for customizing accessibility linting rules.

  You can now customize JSX accessibility settings through the new `jsx` configuration option:

  ```ts
  // Example usage
  export default defineConfig({
    jsx: {
      a11y: {
        // Map custom components to native elements
        components: {
          Button: 'button',
          CustomLink: 'a',
          CustomImage: 'img',
        },
        // Configure polymorphic components
        polymorphicPropName: 'as',
        polymorphicAllowList: ['div', 'span'],
      },
    },
  })
  ```

  This allows you to configure jsx-a11y plugin settings including:
  - Custom component to native element mappings
  - Custom attribute mappings
  - Polymorphic component configuration

- e0457bb: Add Playwright rule option types and defaults for expect-expect, max-nested-describe, missing-playwright-await, no-skipped-test, valid-expect, valid-title, and valid-test-tags.

### Patch Changes

- e0457bb: Improve type safety with satisfies operator and add missing default value documentation
- e0457bb: Change JSX a11y rules from strict to recommended preset.

  The JSX configuration now uses `jsxA11yPlugin.flatConfigs.recommended.rules` instead of `jsxA11yPlugin.flatConfigs.strict.rules`, providing a more balanced set of accessibility rules while maintaining essential checks.

- e0457bb: Update JSDoc documentation

## 2.5.1

### Patch Changes

- 5dd5188: Remove incompatible ESLint plugin type declarations
- 5dd5188: Bump dependencies:

  | Package                                         | Old      | New      |
  | ----------------------------------------------- | -------- | -------- |
  | @eslint-community/eslint-plugin-eslint-comments | ^4.5.0   | ^4.6.0   |
  | @eslint-react/eslint-plugin                     | ^2.3.5   | ^2.8.1   |
  | @eslint/config-inspector                        | ^1.3.0   | ^1.4.2   |
  | @eslint/js                                      | ^9.39.1  | ^9.39.2  |
  | @next/eslint-plugin-next                        | ^16.0.3  | ^16.1.6  |
  | @stylistic/eslint-plugin                        | ^5.5.0   | ^5.7.1   |
  | @typescript-eslint/eslint-plugin                | ^8.46.4  | ^8.54.0  |
  | @typescript-eslint/parser                       | ^8.46.4  | ^8.54.0  |
  | @vitest/eslint-plugin                           | ^1.4.2   | ^1.6.6   |
  | eslint                                          | ^9.39.1  | ^9.39.2  |
  | eslint-plugin-better-tailwindcss                | ^3.7.10  | ^4.0.2   |
  | eslint-plugin-command                           | ^3.3.1   | ^3.4.0   |
  | eslint-plugin-import-lite                       | ^0.3.0   | ^0.5.0   |
  | eslint-plugin-n                                 | ^17.23.1 | ^17.23.2 |
  | eslint-plugin-playwright                        | ^2.3.0   | ^2.5.1   |
  | eslint-plugin-prettier                          | ^5.5.4   | ^5.5.5   |
  | eslint-plugin-regexp                            | ^2.10.0  | ^3.0.0   |
  | eslint-plugin-sonarjs                           | ^3.0.5   | ^3.0.6   |
  | globals                                         | ^16.5.0  | ^17.2.0  |
  | tsdown                                          | ^0.16.4  | ^0.20.1  |

- 5dd5188: Removing custom callees for better-tailwindcss
- 5dd5188: eslint-plugin-regexp:
  - import rules from the 'recommended' config instead of 'flat/recommended'

- 5dd5188: Update better-tailwindcss rules for v4 plugin

## 2.5.0

### Minor Changes

- 9a6caf2: - Make `tsconfigRootDir` option optional with automatic `process.cwd()` default
  - Add error handling for package detection (React/Next.js)
  - Document `overrides` configuration option with all available keys
  - Enhance comments explaining Unicode escape usage in import sorting

## 2.4.5

### Patch Changes

- 7aa9826: Disable the following rules:
  - jsx-a11y/anchor-ambiguous-text
  - jsx-a11y/prefer-tag-over-role
  - sonarjs/prefer-read-only-props

## 2.4.4

### Patch Changes

- 61cfd4f: Disable unicorn/prefer-string-raw

## 2.4.3

### Patch Changes

- a1e8c76: Configure @typescript-eslint/no-empty-object-type to allow interfaces with single extends

## 2.4.2

### Patch Changes

- 0423a5c: Configure @typescript-eslint/only-throw-error rule for tanstack

## 2.4.1

### Patch Changes

- 44c92da: Disable sonarjs/function-return-type rule as it's unnecessary

## 2.4.0

### Minor Changes

- 927446d: Prepare for Tanstack Start

## 2.3.3

### Patch Changes

- 19b13f7: Disable the following rules:

  ## React
  - @eslint-react/naming-convention/use-state
  - @eslint-react/hooks-extra/no-direct-set-state-in-use-effect
  - react-hooks/set-state-in-effect
  - react-hooks/static-components

  ## SonarJS
  - sonarjs/pseudo-random

  ## Unicorn
  - unicorn/no-document-cookie

## 2.3.2

### Patch Changes

- f6e2d37: Update the following dependencies:
  - `@eslint-react/eslint-plugin` from `^1.52.6` to `^2.3.5`
  - `@eslint/js` from `^9.34.0` to `^9.39.1`
  - `@next/eslint-plugin-next` from `^16.0.0` to `^16.0.3`
  - `@stylistic/eslint-plugin` from `^5.3.1` to `^5.5.0`
  - `@typescript-eslint/eslint-plugin` from `^8.41.0` to `^8.46.4`
  - `@typescript-eslint/parser` from `^8.41.0` to `^8.46.4`
  - `@vitest/eslint-plugin` from `^1.3.4` to `^1.4.2`
  - `eslint-plugin-better-tailwindcss` from `^3.7.6` to `^3.7.10`
  - `eslint-plugin-de-morgan` from `^1.3.1` to `^2.0.0`
  - `eslint-plugin-import-zod` from `^1.2.0` to `^1.2.1`
  - `eslint-plugin-n` from `^17.21.3` to `^17.23.1`
  - `eslint-plugin-playwright` from `^2.2.2` to `^2.3.0`
  - `eslint-plugin-react-hooks` from `^5.2.0` to `^7.0.1`
  - `eslint-plugin-unicorn` from `^60.0.0` to `^62.0.0`
  - `eslint-plugin-unused-imports` from `^4.2.0` to `^4.3.0`
  - `globals` from `^16.3.0` to `^16.5.0`

- f6e2d37: Update export file extensions to .mjs and .d.mts

## 2.3.1

### Patch Changes

- 4f616d7: Bump @next/eslint-plugin-next

## 2.3.0

### Minor Changes

- 1db5fc1: Support class-variance-authority beta version

## 2.2.0

### Minor Changes

- 33315cf: Add `eslint-plugin-import-zod` ESLint plugin

## 2.1.1

### Patch Changes

- ab57eac: Disable unnecessary rule:
  - `@next/next/no-html-link-for-pages`

## 2.1.0

### Minor Changes

- 33e94d4: Enable the following rules:
  - @typescript-eslint/consistent-type-exports: error
  - @typescript-eslint/no-import-type-side-effects: error

## 2.0.4

### Patch Changes

- b4cd720: Disable some sonarjs rules due to the performance issue
  - sonarjs/deprecation
  - sonarjs/arguments-order

## 2.0.3

### Patch Changes

- 4355b1d: Always use separate lines for multiline comments

## 2.0.2

### Patch Changes

- fcd5816: Allow eslint-disable and eslint-enable ESLint comments

## 2.0.1

### Patch Changes

- 221325c: Correct react filename rule

## 2.0.0

### Major Changes

- 5c376ed: Remove `eslint-plugin-jsdoc`

### Minor Changes

- 9270103: Add `@stylistic/eslint-plugin` plugin and rules

## 1.1.0

### Minor Changes

- 8e4c4e9: Allow adding user configurations

## 1.0.0

### Major Changes

- 4168b2a: Re-configure some rules
  - Remove `n/prefer-global/buffer`
  - Remove `n/prefer-global/process`
  - Disable `@eslint-react/no-complex-conditional-rendering`
  - Disable `@eslint-react/no-array-index-key`
  - Disable `@typescript-eslint/no-floating-promises`
  - Disable `@typescript-eslint/no-unsafe-member-access`
  - Disable `@typescript-eslint/no-unsafe-assignment`
  - Disable `@typescript-eslint/no-non-null-assertion`
  - Disable `unicorn/no-null`

- 4168b2a: Update node plugin rules

### Minor Changes

- 4168b2a: Disable `@typescript-eslint/consistent-type-definitions` rule
- 4168b2a: Make tsconfigRootDir optional
- 4168b2a: Allow rule overrides for each plugin in ESLint config
- 4168b2a: Disable `@eslint-react/avoid-shorthand-boolean` rule
- 4168b2a: Remove `eslint-plugin-react-refresh` plugin
- 4168b2a: Configure some rules
  - `@eslint-community/eslint-comments/no-use` allows `eslint-disable-next-line`
  - `@eslint-react/naming-convention/filename` enforces kebab-case
  - `@eslint-react/avoid-shorthand-fragment` is turned off
  - `react-refresh/only-export-components` allows some Next.js specific export names

### Patch Changes

- 4168b2a: Remove `consistent-type-specifier-style` rule from import-lite
- 4168b2a: `eslint-plugin-better-tailwindcss` setting name correction
- 4168b2a: Remove unnecessary nullish coalescing
- e0ea602: Update package.json to match ESM-only style
- 4168b2a: Make all configs to be functions
  - Move types to types.ts for better organization
  - Rename `types.d.ts` to `global.d.ts`

- 4168b2a: Enable rules manually for better-tailwindcss

## 0.0.2

### Patch Changes

- 714f933: Fix type errors
  - Add documentation to ESLint `Option` type
  - Export useful globs
  - Remove `FlatConfigComposer` and renaming plugins
  - Remove duplicated imports in ESLint plugin declaration
  - Update README instructions

## 0.0.1

### Patch Changes

- 03bd2f6: Initial release
