import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import { defineConfig, } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import importPlugin from 'eslint-plugin-import'

export default defineConfig([ {
  settings: {
    react: {
      version: 'detect',
      pragma: 'React',
      jsxRuntime: 'automatic',
    },
  },
  files: [ '**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}', ],
  languageOptions: {
    globals: globals.browser,
    parser: tseslint.parser,
    parserOptions: {
      project: './tsconfig.json',
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  plugins: {
    js,
    import: importPlugin,
    '@typescript-eslint': tseslint.plugin,
    react: pluginReact,
    'react-hooks': reactHooks,
  },
  extends: [
    js.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    pluginReact.configs.flat.recommended,
    reactHooks.configs.flat.recommended,
  ],
  rules: {
    '@typescript-eslint/no-unsafe-call': 'off',
    '@typescript-eslint/no-unsafe-member-access': 'off',
    '@typescript-eslint/no-floating-promises': 'off',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-redundant-type-constituents': 'off',
    'react-hooks/set-state-in-effect': 'off',
    'react/react-in-jsx-scope': 'off',
    'import/no-named-as-default': 0,
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    '@typescript-eslint/no-unused-vars': [ 'error', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
    }, ],
    'no-console': 'warn',
    'no-debugger': 'error',
    'spaced-comment': [ 'error', 'always', ],
    'block-spacing': 'error',
    'brace-style': [
      'error',
      '1tbs',
      {
        'allowSingleLine': false,
      },
    ],
    'comma-dangle': [ 'error', {
      'arrays': 'always',
      'objects': 'always',
      'imports': 'always',
      'exports': 'never',
      'functions': 'never',
    }, ],
    'comma-spacing': [ 'error', {
      'before': false,
      'after': true,
    }, ],
    'comma-style': [ 'error', 'last', ],
    'array-callback-return': 'error',
    'no-case-declarations': 'error',
    'no-confusing-arrow': 'error',
    'import/no-duplicates': [ 'error', {
      'considerQueryString': true,
    }, ],
    'no-useless-constructor': 'error',
    'prefer-rest-params': 'error',
    'template-curly-spacing': 'off',
    'no-var': 'error',
    'curly': [ 'error', 'all', ],
    'prefer-arrow-callback': 'error',
    'generator-star-spacing': [ 'error', 'before', ],
    'prefer-template': 'error',
    'prefer-const': 'error',
    'func-call-spacing': [ 'error', 'never', ],
    'func-style': [
      'error',
      'declaration',
      {
        'allowArrowFunctions': true,
      },
    ],
    'id-length': 'error',
    'implicit-arrow-linebreak': [ 'error', 'beside', ],
    'import/extensions': [
      'error',
      'never',
      {
        'svg': 'always',
        'jpg': 'always',
      },
    ],
    'import/first': 'error',
    'import/no-mutable-exports': 'error',
    'indent': [
      'error',
      2,
      {
        'SwitchCase': 1,
      },
    ],
    'key-spacing': 'error',
    'keyword-spacing': [ 'error', {
      'before': true,
      'after': true,
    }, ],
    'new-cap': 'error',
    'no-array-constructor': 'error',
    'no-cond-assign': 'error',
    'no-constant-condition': 'error',
    'no-control-regex': 'error',
    'no-dupe-args': 'error',
    'no-dupe-keys': 'error',
    'no-duplicate-case': 'error',
    'no-empty': 'error',
    'no-empty-character-class': 'error',
    'no-extra-boolean-cast': 'error',
    'no-mixed-operators': [ 'error', {
      'allowSamePrecedence': true,
    }, ],
    'no-multi-assign': 'error',
    'no-multiple-empty-lines': 'error',
    'no-nested-ternary': 'error',
    'no-new-object': 'error',
    'no-prototype-builtins': 'error',
    'no-sparse-arrays': 'error',
    'no-template-curly-in-string': 'error',
    'no-trailing-spaces': 'error',
    'no-undef': 'error',
    'no-underscore-dangle': [ 'error', {
      'allowAfterThis': true,
    }, ],
    'no-unneeded-ternary': 'error',
    'nonblock-statement-body-position': [ 'error', 'beside', ],
    'object-curly-newline': [ 'error', {
      'consistent': true,
    }, ],
    'object-curly-spacing': [ 'error', 'always', ],
    'object-property-newline': 'error',
    'one-var': [ 'error', 'never', ],
    'padded-blocks': [ 'error', 'never', ],
    'no-new-func': 'error',
    'no-loop-func': 'error',
    'no-new-wrappers': 'error',
    'no-param-reassign': 'error',
    'no-dupe-class-members': 'error',
    'no-eval': 'error',
    'no-const-assign': 'error',
    'no-else-return': 'error',
    'dot-notation': 'error',
    'quotes': [
      'error',
      'single',
      {
        'allowTemplateLiterals': true,
        'avoidEscape': true,
      },
    ],
    'wrap-iife': [ 'error', 'outside', ],
    'arrow-parens': [ 'error', 'as-needed', ],
    'arrow-spacing': 'error',
    'semi': [ 'error', 'never', ],
    'space-before-blocks': 'error',
    'space-before-function-paren': 'error',
    'space-in-parens': [ 'error', 'never', ],
    'space-infix-ops': [ 'error', {
      'int32Hint': false,
    }, ],
    'array-element-newline': [ 'error', {
      'minItems': 3,
    }, ],
    'array-bracket-newline': [ 'error', {
      'minItems': 3,
    }, ],
    'array-bracket-spacing': [
      'error',
      'always',
      {
        'singleValue': true,
      },
    ],
  },
}, ])
