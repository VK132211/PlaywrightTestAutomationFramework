import tseslint from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier/recommended';

export default tseslint.config(
  ...tseslint.configs.recommended,
  prettier,
  {
    ignores: ['node_modules/**', 'playwright-report/**', 'allure-report/**', 'test-results/**'],
  },
  {
    files: ['**/*.ts'],
    rules: { 'prettier/prettier': 'error' },
  },
);
