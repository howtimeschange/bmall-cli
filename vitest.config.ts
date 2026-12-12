import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // A temporary config directory does not isolate the macOS login Keychain.
    env: { BMALL_SECRET_STORAGE: 'file' },
    include: ['tests/**/*.test.ts'],
    restoreMocks: true,
    testTimeout: 10000
  }
});
