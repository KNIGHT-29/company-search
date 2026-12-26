import Fuse from 'fuse.js'

import { getCoreName } from './normalize.js'
import { matchesAllWords } from './similarity.js'

const fuseOptions = {
  includeScore: true,
  threshold: 0.32,
  ignoreLocation: true,
  ignoreFieldNorm: true,
  minMatchCharLength: 2,
  shouldSort: true,
}

export function createFuzzySearch(companyIndex) {
  const currentNameFuse = new Fuse(companyIndex, {
    ...fuseOptions,
    keys: ['coreName'],
  })

  const formerNameFuse = new Fuse(
    companyIndex.filter(company => company.coreOldName),
    {
      ...fuseOptions,
      keys: ['coreOldName'],
    }
  )

  return function searchFuzzy(query) {
    const normalized = getCoreName(query)

    if (normalized.length < 3 || normalized.length > 64) {
      return []
    }

    const currentMatches = currentNameFuse
      .search(normalized)
      .filter(result =>
        matchesAllWords(
          normalized,
          result.item.coreName
        )
      )
      .map(result => ({
        company: result.item,
        matchType: 'name-fuzzy',
        score: result.score ?? 1,
      }))

    const formerMatches = formerNameFuse
      .search(normalized)
      .filter(result =>
        matchesAllWords(
          normalized,
          result.item.coreOldName
        )
      )
      .map(result => ({
        company: result.item,
        matchType: 'old-name-fuzzy',
        score: result.score ?? 1,
      }))

    const merged = new Map()

    for (const result of [...currentMatches, ...formerMatches]) {
      const cin = result.company.company_number
      const existing = merged.get(cin)

      if (!existing || result.score < existing.score) {
        merged.set(cin, result)
      }
    }

    return [...merged.values()]
      .sort((a, b) => a.score - b.score)
  }
}