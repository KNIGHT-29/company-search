import { buildCompanyIndex } from './companyIndex.js'
import { normalizeName, getCoreName } from './normalize.js'
import { isQueryTooLong } from './query.js'
import {
  isCINQuery,
  isNearCINQuery,
  searchByCIN,
  searchBySimilarCIN,
} from './cinSearch.js'
import { createFuzzySearch } from './fuzzySearch.js'

const MATCH_REASONS = {
  'cin-exact': 'Exact CIN match',
  'cin-suffix': 'Partial CIN match',
  'cin-prefix': 'Partial CIN match',
  'cin-partial': 'Partial CIN match',
  'cin-fuzzy': 'Possible CIN match',
  'name-exact': 'Exact name match',
  'old-name-exact': 'Former name match',
  'name-core': 'Name match',
  'old-name-core': 'Former name match',
  'name-prefix': 'Current name match',
  'old-name-prefix': 'Former name match',
  'name-partial': 'Current name match',
  'old-name-partial': 'Former name match',
  'name-fuzzy': 'Similar company name',
  'old-name-fuzzy': 'Similar former name',
}

function getDirectNameMatch(company, normalized, core) {
  if (company.normalizedName === normalized) {
    return { matchType: 'name-exact', priority: 10 }
  }

  if (company.normalizedOldName === normalized) {
    return { matchType: 'old-name-exact', priority: 11 }
  }

  if (company.coreName === core) {
    return { matchType: 'name-core', priority: 12 }
  }

  if (company.coreOldName === core) {
    return { matchType: 'old-name-core', priority: 13 }
  }

  if (
    company.coreName.startsWith(core) ||
    company.normalizedName.startsWith(normalized)
  ) {
    return { matchType: 'name-prefix', priority: 14 }
  }

  if (
    company.coreOldName.startsWith(core) ||
    company.normalizedOldName.startsWith(normalized)
  ) {
    return { matchType: 'old-name-prefix', priority: 15 }
  }

  if (
    company.coreName.includes(core) ||
    company.normalizedName.includes(normalized)
  ) {
    return { matchType: 'name-partial', priority: 16 }
  }

  if (
    company.coreOldName.includes(core) ||
    company.normalizedOldName.includes(normalized)
  ) {
    return { matchType: 'old-name-partial', priority: 17 }
  }

  return null
}

function addMatchReason(result) {
  return {
    ...result,
    matchReason: MATCH_REASONS[result.matchType] ?? null,
  }
}

function compareResults(a, b) {
  return (
    a.priority - b.priority ||
    (a.score ?? 0) - (b.score ?? 0) ||
    a.company.name.localeCompare(b.company.name) ||
    a.company.company_number.localeCompare(
      b.company.company_number
    )
  )
}

export function createCompanySearch(companies) {
  const index = buildCompanyIndex(companies)
  const searchFuzzy = createFuzzySearch(index)

  return function searchCompanies(query = '') {
    const raw = String(query ?? '').trim()

    if (!raw) {
      return index.map(company => ({
        company,
        matchType: 'all',
        matchReason: null,
        priority: 99,
      }))
    }

    if (isQueryTooLong(raw)) {
  return []
}

    if (isCINQuery(raw) || isNearCINQuery(raw)) {
      const matches = searchByCIN(raw, index)

      if (matches.length > 0) {
        return matches.sort(compareResults).map(addMatchReason)
      }

      return searchBySimilarCIN(raw, index)
        .sort(compareResults)
        .map(addMatchReason)
    }

    const normalized = normalizeName(raw)
    const core = getCoreName(raw)

    if (!normalized || !core) {
      return []
    }

    const matches = new Map()

    for (const company of index) {
      const match = getDirectNameMatch(company, normalized, core)

      if (match) {
        matches.set(company.company_number, {
          company,
          ...match,
          score: 0,
        })
      }
    }

    if (matches.size === 0) {
  for (const result of searchFuzzy(raw)) {
    const cin = result.company.company_number

    matches.set(cin, {
      ...result,
      priority: 18,
    })
  }
}

    return [...matches.values()]
      .sort(compareResults)
      .map(addMatchReason)
  }
}