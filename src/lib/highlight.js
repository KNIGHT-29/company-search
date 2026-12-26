export function getHighlightParts(value, terms) {
  const text = String(value ?? '')
  const lower = text.toLowerCase()
  const ranges = []

  for (const term of terms) {
    const needle = String(term ?? '').toLowerCase()

    if (!needle) {
      continue
    }

    let start = lower.indexOf(needle)

    while (start !== -1) {
      ranges.push({
        start,
        end: start + needle.length,
      })

      start = lower.indexOf(
        needle,
        start + needle.length
      )
    }
  }

  ranges.sort((a, b) => a.start - b.start)

  const merged = []

  for (const range of ranges) {
    const last = merged[merged.length - 1]

    if (last && range.start <= last.end) {
      last.end = Math.max(last.end, range.end)
    } else {
      merged.push({ ...range })
    }
  }

  const parts = []
  let cursor = 0

  for (const range of merged) {
    if (cursor < range.start) {
      parts.push({
        text: text.slice(cursor, range.start),
        highlighted: false,
      })
    }

    parts.push({
      text: text.slice(range.start, range.end),
      highlighted: true,
    })

    cursor = range.end
  }

  if (cursor < text.length) {
    parts.push({
      text: text.slice(cursor),
      highlighted: false,
    })
  }

  return parts
}