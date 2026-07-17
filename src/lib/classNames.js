/** Join conditional class names without introducing a runtime dependency. */
export function cx(...values) {
  return values.filter(Boolean).join(' ')
}
