// Runs before every test file (see vitest.config.js `setupFiles`).
//
// jsdom does not implement window.matchMedia, but the router's
// scrollBehavior calls it on every navigation. Stub it so routing tests
// do not throw: "reduced motion" is off in tests.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false
    },
  }),
})
