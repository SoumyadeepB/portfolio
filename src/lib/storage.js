export function readStorage(storage, key) {
  try {
    return storage?.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(storage, key, value) {
  try {
    storage?.setItem(key, value)
  } catch {
    // Storage can be unavailable in privacy-restricted browser contexts.
  }
}
