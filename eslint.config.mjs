import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import tsParser from '@typescript-eslint/parser'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import unusedImports from 'eslint-plugin-unused-imports'

export default [
  { linterOptions: { reportUnusedDisableDirectives: 'off' } },
  { ignores: ['.nuxt/**', '.output/**', 'dist/**', 'node_modules/**', 'website1/**', 'functions/**', 'public/**', 'data/blog/**', 'data/blog-meta.js', 'data/blog-loaders.js', 'data/knowledge/**'] },
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.{js,mjs,cjs,ts,vue}'],
    plugins: { '@typescript-eslint': tseslint.plugin, 'unused-imports': unusedImports },
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.es2022 } },
    rules: { 'no-unused-vars': 'off', 'no-undef': 'off', 'no-irregular-whitespace': ['error', { skipStrings: true, skipTemplates: true, skipJSXText: true }], 'vue/multi-word-component-names': 'off' },
  },
  { files: ['**/*.ts'], languageOptions: { parser: tsParser } },
  { files: ['**/*.vue'], rules: { 'no-irregular-whitespace': 'off' }, languageOptions: { parserOptions: { parser: tsParser, extraFileExtensions: ['.vue'] } } },
]
