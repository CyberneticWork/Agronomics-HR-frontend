/** console.log that Vite strips from production builds. Use only for sensitive debug output. */
export function devLog(...args) {
  if (import.meta.env.DEV) {
    console.log(...args);
  }
}
