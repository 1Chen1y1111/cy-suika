/**
 * eslint 9.22.0
 */

import eslint_js from '@eslint/js';
import eslint_ts_parser from '@typescript-eslint/parser';
import import_sort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import eslint_ts from 'typescript-eslint';

export default eslint_ts.config(
  {
    ignores: ['node_modules', 'docs', 'dist'],
  },

  eslint_js.configs.recommended,
  ...eslint_ts.configs.recommended,

  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // 'no-undef': 'warn',
      // 'no-console': 'error',

      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
    },

    plugins: {
      'simple-import-sort': import_sort,
    },
  },

  {
    files: ['**/*.js'],
    extends: [eslint_ts.configs.disableTypeChecked],
  },

  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: eslint_ts_parser,
      parserOptions: {
        project: ['./tsconfig.eslint.json', '**/*/tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/array-type': 'error',
      '@typescript-eslint/no-for-in-array': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
    plugins: {
      '@typescript-eslint': eslint_ts.plugin,
    },
  },
);
