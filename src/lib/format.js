const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
})

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export function formatCapital(value) {
  if (!Number.isFinite(value) || value < 0) {
    return '—'
  }

  if (value >= 10000000) {
    return `₹${numberFormatter.format(value / 10000000)} Cr`
  }

  if (value >= 100000) {
    return `₹${numberFormatter.format(value / 100000)} L`
  }

  return `₹${numberFormatter.format(value)}`
}

export function formatExactCapital(value) {
  if (!Number.isFinite(value) || value < 0) {
    return '—'
  }

  return `₹${numberFormatter.format(value)}`
}

export function formatDate(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return '—'
  }

  const date = new Date(`${value}T00:00:00Z`)

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return '—'
  }

  return dateFormatter.format(date)
}