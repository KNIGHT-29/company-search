export const EMPTY_FILTERS = {
  states: [],
  statuses: [],
}

export function getFilterOptions(companies) {
  return {
    states: [...new Set(
      companies.map(company => company.state)
    )].sort(),

    statuses: [...new Set(
      companies.map(company => company.status)
    )].sort(),
  }
}

export function toggleValue(values, value) {
  if (values.includes(value)) {
    return values.filter(item => item !== value)
  }

  return [...values, value]
}

function matchesState(company, states) {
  return (
    states.length === 0 ||
    states.includes(company.state)
  )
}

function matchesStatus(company, statuses) {
  return (
    statuses.length === 0 ||
    statuses.includes(company.status)
  )
}

export function applyFilters(results, filters) {
  return results.filter(({ company }) =>
    matchesState(company, filters.states) &&
    matchesStatus(company, filters.statuses)
  )
}

export function getFacetCounts(results, filters) {
  const states = new Map()
  const statuses = new Map()

  for (const { company } of results) {
    if (matchesStatus(company, filters.statuses)) {
      states.set(
        company.state,
        (states.get(company.state) ?? 0) + 1
      )
    }

    if (matchesState(company, filters.states)) {
      statuses.set(
        company.status,
        (statuses.get(company.status) ?? 0) + 1
      )
    }
  }

  return { states, statuses }
}