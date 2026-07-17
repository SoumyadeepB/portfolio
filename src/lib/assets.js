/** Resolve an asset stored under public/assets while respecting Vite's base URL. */
export function assetUrl(fileName) {
  return `${import.meta.env.BASE_URL}assets/${fileName}`
}
