import type { ESLint } from 'eslint'
import type { FlatConfig } from '../types'

import { loadOptionalDependency, mergeConfig } from '../utils'

const pluginCache = new Map<string, ESLint.Plugin>()

function readStringProperty(value: unknown, key: string): string | undefined {
  if (typeof value !== 'object' || value === null || !(key in value)) {
    return undefined
  }

  const property: unknown = Reflect.get(value, key)
  return typeof property === 'string' && property.length > 0 ? property : undefined
}

export const pandacssRules: NonNullable<FlatConfig['rules']> = {
  '@pandacss/consistent-property-style': 'error',
  '@pandacss/extraction-diagnostics': 'error',
  '@pandacss/file-not-included': 'error',
  '@pandacss/no-debug': 'error',
  '@pandacss/no-deprecated': 'error',
  '@pandacss/no-dynamic-styling': 'error',
  '@pandacss/no-important': 'error',
  '@pandacss/no-invalid-nesting': 'error',
  '@pandacss/no-invalid-token-paths': 'error',
  '@pandacss/no-margin-properties': 'error',
  '@pandacss/no-shorthand-longhand-mix': 'error',
  '@pandacss/no-unsafe-token-fn-usage': 'error',
  '@pandacss/prefer-token': 'error',
  '@pandacss/sort-properties': 'error',
}

export const pandacss = async (options: FlatConfig = {}): Promise<FlatConfig> => {
  const pandaPlugin = await loadOptionalDependency('@pandacss/eslint-plugin')
  const pandaSettings = options.settings?.panda
  const configPath = readStringProperty(pandaSettings, 'configPath')
  const cwd = readStringProperty(pandaSettings, 'cwd') ?? process.cwd()
  const cacheKey = `${cwd}\0${configPath ?? ''}`

  let plugin = pluginCache.get(cacheKey)

  if (!plugin) {
    const recommended = await pandaPlugin.configs.recommended({
      cwd,
      ...(configPath ? { configPath } : {}),
    })
    const loadedPlugin = recommended.plugins['@pandacss']

    if (!loadedPlugin) {
      throw new Error('Failed to load "@pandacss" plugin from "@pandacss/eslint-plugin".')
    }

    plugin = loadedPlugin as unknown as ESLint.Plugin
    pluginCache.set(cacheKey, plugin)
  }

  const base: FlatConfig = {
    name: 'nelsonlaidev/pandacss',
    plugins: {
      '@pandacss': plugin,
    },
    rules: pandacssRules,
  }

  return mergeConfig(base, options)
}
