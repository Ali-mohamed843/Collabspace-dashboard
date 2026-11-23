import js from '@eslint/js'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

const FEATURES = [
  'auth',
  'dashboard',
  'projects',
  'tasks',
  'chats',
  'meetings',
  'reports',
  'profile',
  'ask-ai',
  'teams',
  'admin',
]

const otherFeatures = (feature) => ({
  group: FEATURES.filter((other) => other !== feature).map((other) => `@/features/${other}/**`),
  message: 'Features must not import each other. Move shared code to components/, data/ or lib/.',
})

const dataAccess = {
  group: ['**/*-data', '**/*-data.js', '@/data/*'],
  message: 'Read data through the feature *-selectors.js file.',
}

const apiAccess = {
  group: ['@/api/*'],
  message: 'Call the API from *-actions.js, *-loaders.js or *-selectors.js, never from components.',
}

const restrictImports = (patterns) => ({
  'no-restricted-imports': ['error', { patterns }],
})

const featureBoundaries = (feature) => [
  {
    files: [`src/features/${feature}/**/*.{js,jsx}`],
    rules: restrictImports([otherFeatures(feature), dataAccess, apiAccess]),
  },
  {
    files: [
      `src/features/${feature}/*-selectors.js`,
      `src/features/${feature}/*-actions.js`,
      `src/features/${feature}/*-loaders.js`,
    ],
    rules: restrictImports([otherFeatures(feature)]),
  },
]

export default [
  { ignores: ['dist', 'node_modules'] },
  {
    files: ['**/*.{js,jsx,mjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs['recommended-latest'].rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'no-unused-vars': 'error',
      'no-console': 'error',
    },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'ExportDefaultDeclaration', message: 'Use named exports.' },
      ],
    },
  },
  {
    files: ['src/components/**/*.{js,jsx}'],
    rules: restrictImports([
      { group: ['@/features/**'], message: 'Shared components must not depend on features.' },
      apiAccess,
    ]),
  },
  ...FEATURES.flatMap(featureBoundaries),
]
