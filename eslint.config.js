import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
    js.configs.recommended,
    tseslint.configs.recommended,
    prettier,
    {
        languageOptions: { globals: { process: 'readonly', console: 'readonly' } },
    },
    {
        files: ['src/2020/**', 'src/2021/**', 'src/2022/**'],
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            '@typescript-eslint/no-unused-vars': 'off',
            'no-case-declarations': 'off',
            'prefer-const': 'off',
        },
    },
);
