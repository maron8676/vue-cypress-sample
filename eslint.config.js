import pluginVue from 'eslint-plugin-vue';
import pluginCypress from 'eslint-plugin-cypress/flat';
import {
  defineConfigWithVueTs,
  vueTsConfigs
} from '@vue/eslint-config-typescript';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';

export default defineConfigWithVueTs(
  {
    ignores: ['dist/**', 'tests/e2e/videos/**', 'tests/e2e/screenshots/**']
  },
  pluginVue.configs['flat/vue2-essential'],
  vueTsConfigs.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
    }
  },
  {
    // ルーティング用のページコンポーネントは 1 単語名を許可する
    files: ['src/views/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    files: ['tests/e2e/**/*.{js,ts}'],
    ...pluginCypress.configs.recommended
  },
  prettierRecommended
);
