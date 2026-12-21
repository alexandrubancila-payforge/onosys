import { defineConfig } from 'vitest/config'

// The phone test (tests/phone/): every built page in Chrome, so it needs dist/ and runs on its own, with
// `npm run test:phone` after the build. `npm test` leaves it out to stay fast.
export default defineConfig({
  test: {
    include: ['tests/phone/**/*.test.ts'],
    testTimeout: 300_000,
    hookTimeout: 60_000,
  },
})
