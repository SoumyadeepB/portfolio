const PERIOD_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
})

export function formatPeriod(start, end) {
  return `${PERIOD_FORMATTER.format(start)} – ${end ? PERIOD_FORMATTER.format(end) : 'Present'}`
}

export function formatDuration(start, end = new Date()) {
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1
  const years = Math.floor(months / 12)
  const remainder = months % 12

  if (years && remainder) return `${years} yr${years > 1 ? 's' : ''} ${remainder} mo`
  if (years) return `${years} yr${years > 1 ? 's' : ''}`
  return `${remainder} mo`
}
