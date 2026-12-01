// Vitest configuration for the Eigen website.
//
// How to run the suite:
//   npm test             run once (what CI runs)
//   npm run test:watch   re-run on every file change while developing
//   npm run test:coverage run once and print a coverage report
//
// Coverage is REPORT ONLY on purpose: there are no thresholds here, so a
// low number never fails the build. The report tells us what is tested;
// it does not gate a deploy.
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Same base as vite.config.js, so paths resolve the same way in tests.
  // Note: import.meta.env.BASE_URL is empty under Vitest, so the router
  // base itself is guarded by a config test in router.test.js, not here.
  base: '/eigen-software-solutions/',
  test: {
    // jsdom gives every test a fake browser (document, window, localStorage).
    environment: 'jsdom',
    // One test file per component, kept next to the component it tests.
    include: ['src/**/*.test.js'],
    // Runs before every test file — stubs browser APIs jsdom lacks.
    setupFiles: ['src/test/setup.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      // No `thresholds` key: coverage is reported, never enforced.
    },
  },
})
