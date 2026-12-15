# vue-cypress-sample

Vue 2.7 + Vite + Vitest + Cypress のサンプルです。

## 動作環境
- Node.js 22.12 以上

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run dev
```
（`npm run serve` でも同じく開発サーバーが http://localhost:8080 で起動します）

### Compiles and minifies for production
```
npm run build
```
型チェック（vue-tsc）の後に `vite build` を実行し、`dist/` に出力します。`npm run preview` でビルド結果を確認できます。

### Run your unit tests
```
npm run test:unit
```
Vitest（happy-dom 環境）で `tests/unit/**/*.spec.ts` を実行します。

### Run your end-to-end tests
```
npm run test:e2e
```
開発サーバーを起動してから Cypress を headless で実行します。GUI で実行する場合は `npm run test:e2e:open` を使います。

### Lints and fixes files
```
npm run lint
npm run lint:fix
```

### Customize configuration
- Vite / Vitest: `vite.config.ts`（[Vite Configuration Reference](https://vite.dev/config/)）
- Cypress: `cypress.config.js`
- ESLint: `eslint.config.js`
