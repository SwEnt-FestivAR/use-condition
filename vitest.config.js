/**
 * Vitest configuration.
 *
 * Tests run in a jsdom environment so the page modules can build real DOM
 * nodes. Coverage is measured on the site's JavaScript only (not on tests or
 * tooling scripts) and the build fails if it drops below the thresholds.
 */
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    coverage: {
      provider: 'v8',
      include: ['site/js/**/*.js'],
      // Entry scripts with no logic of their own: theme-boot.js mirrors
      // core/theme.js, main.js only calls startApp() from app.js.
      exclude: ['site/js/theme-boot.js', 'site/js/main.js'],
      reporter: ['text', 'html'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 80,
        statements: 90,
      },
    },
  },
});
