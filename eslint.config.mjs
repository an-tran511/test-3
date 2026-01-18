import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import solid from 'eslint-plugin-solid';
import prettier from 'eslint-config-prettier';

export default [
  // --------------------------------------------------
  // Global ignores
  // --------------------------------------------------
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/target/**',
      '.moon/cache/**',
      'apps/server/**',
      'crates/**',
    ],
  },

  js.configs.recommended,

  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['**/*.ts', '**/*.tsx'],
  })),

  {
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/consistent-type-imports': 'warn',
    },
  },

  // --------------------------------------------------
  // SolidJS — apps/web
  // --------------------------------------------------
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    plugins: { solid },
    rules: {
      ...solid.configs.recommended.rules,
    },
  },

  // --------------------------------------------------
  // SolidJS — packages/ui (NEW)
  // --------------------------------------------------
  {
    files: ['packages/ui/**/*.{ts,tsx}'],
    plugins: { solid },
    rules: {
      ...solid.configs.recommended.rules,
    },
  },

  // --------------------------------------------------
  // Prettier
  // --------------------------------------------------
  prettier,

  // --------------------------------------------------
  // Global ignores
  // --------------------------------------------------
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/target/**',
      '.moon/cache/**',
      'apps/server/**',
      'crates/**',
    ],
  },
];
