import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/markdown-editor-pro/',
  test: {
    environment: 'jsdom',
    // Role queries over the whole app are slow in jsdom on busy machines.
    testTimeout: 20_000,
    coverage: {
      include: ['src/**/*.{ts,tsx}'],
      reporter: ['text', 'lcov'],
    },
  },
});
