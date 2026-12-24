import { normalizeCIN } from './normalize.js'

export function isCINQuery(query) {
  const raw = String(query ?? '').trim()
  const normalized = normalizeCIN(raw)

  return (
    /^[a-zA-Z0-9\s-]+$/.test(raw) &&
    /\d/.test(normalized) &&
    normalized.length >= 3 &&
    normalized.length <= 21
  )
}

export function searchByCIN(query, companyIndex) {
  if (!isCINQuery(query)) {
    return []
  }

  const normalized = normalizeCIN(query)
  const results = []

  for (const company of companyIndex) {
    const cin = company.normalizedCIN

    let matchType
    let priority

    if (cin === normalized) {
      matchType = 'cin-exact'
      priority = 1
    } else if (cin.endsWith(normalized)) {
      matchType = 'cin-suffix'
      priority = 2
    } else if (cin.startsWith(normalized)) {
      matchType = 'cin-prefix'
      priority = 3
    } else if (cin.includes(normalized)) {
      matchType = 'cin-partial'
      priority = 4
    } else {
      continue
    }

    results.push({
      company,
      matchType,
      priority,
    })
  }

  return results.sort((a, b) => a.priority - b.priority)
}
export function isNearCINQuery(query) {
  const raw = String(query ?? '').trim()
  const cin = normalizeCIN(raw)

  return (
    /^[a-zA-Z0-9\s-]+$/.test(raw) &&
    cin.length >= 20 &&
    cin.length <= 22 &&
    /[A-Z]/.test(cin) &&
    (cin.match(/\d/g) ?? []).length >= 8
  )
}

function isOneEditApart(a, b) {
  if (Math.abs(a.length - b.length) > 1) {
    return false
  }

  if (a.length === b.length) {
    const differences = []

    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) {
        differences.push(i)
      }
    }

    if (differences.length === 1) {
      return true
    }

    if (differences.length === 2) {
      const [i, j] = differences

      return (
        j === i + 1 &&
        a[i] === b[j] &&
        a[j] === b[i]
      )
    }

    return false
  }

  const shorter = a.length < b.length ? a : b
  const longer = a.length < b.length ? b : a

  let i = 0

  while (i < shorter.length && shorter[i] === longer[i]) {
    i++
  }

  return shorter === longer.slice(0, i) + longer.slice(i + 1)
}

export function searchBySimilarCIN(query, companyIndex) {
  if (!isNearCINQuery(query)) {
    return []
  }

  const normalized = normalizeCIN(query)

  return companyIndex
    .filter(company =>
      isOneEditApart(normalized, company.normalizedCIN)
    )
    .map(company => ({
      company,
      matchType: 'cin-fuzzy',
      priority: 5,
    }))
}