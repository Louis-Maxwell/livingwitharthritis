import "@testing-library/jest-dom/vitest";

// The "node" Vitest project has no DOM; only install browser shims under jsdom.
if (typeof window !== "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  });

  class IntersectionObserverMock {
    observe = () => {};
    disconnect = () => {};
    unobserve = () => {};
    takeRecords = () => [] as IntersectionObserverEntry[];
  }

  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: IntersectionObserverMock,
  });
}
