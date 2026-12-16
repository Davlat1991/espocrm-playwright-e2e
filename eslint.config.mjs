// @ts-check
import { defineConfig } from 'eslint/config';
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default defineConfig(
  // Generated and local-only folders: never lint
  {
    ignores: [
      'node_modules/',
      'playwright-report/',
      'test-results/',
      'blob-report/',
      '.auth/',
      'allure-results/',
      'allure-report/',
    ],
  },

  // Base JS rules + TypeScript rules that use type information
  // (no-floating-promises = forgotten await, no-explicit-any, unsafe-* ...)
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },

  // Plain JS config files are not part of tsconfig: lint them without type info
  {
    files: ['**/*.mjs', '**/*.js'],
    extends: [tseslint.configs.disableTypeChecked],
  },

  // Playwright rules only for tests: missing await, waitForTimeout, test.only ...
  {
    files: ['tests/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
  },

  // Must be last: turns off ESLint formatting rules, Prettier owns formatting
  prettier,
);
