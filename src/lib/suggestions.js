import {
  getCoreName,
  normalizeCIN,
} from './normalize.js'
import { isQueryTooLong } from './query.js'
import {
  isCINQuery,
  isNearCINQuery,
} from './cinSearch.js'

import { editDistance } from './similarity.js'

function getSimilarityScore(query, target) {
  return editDistance(query, target) /
    Math.max(query.length, target.length, 1)
}

export function createCompanySuggestions(companies) {
  const candidates = new Map()

  function addCandidate(name, source) {
    const core = getCoreName(name)

    if (!core || candidates.has(core)) {
      return
    }

    candidates.set(core, {
      label: name,
      query: name,
      core,
      source,
      type: 'name',
    })
  }

  for (const company of companies) {
    addCandidate(company.name, 'current')
  }

  for (const company of companies) {
    addCandidate(company.old_name, 'former')
  }

  const nameCandidates = [...candidates.values()]

  return function getSuggestions(value) {
    const raw = String(value ?? '').trim()

    if (!raw || isQueryTooLong(raw)) {
  return []
}

    if (isCINQuery(raw) || isNearCINQuery(raw)) {
      if (!isNearCINQuery(raw)) {
        return []
      }

      const query = normalizeCIN(raw)

      return companies
        .map(company => ({
          label: company.company_number,
          query: company.company_number,
          type: 'cin',
          distance: editDistance(
            query,
            company.company_number
          ),
        }))
        .filter(candidate =>
          candidate.distance > 0 &&
          candidate.distance <= 2
        )
        .sort((a, b) =>
          a.distance - b.distance ||
          a.label.localeCompare(b.label)
        )
        .slice(0, 3)
    }

    const query = getCoreName(raw)

    if (query.length < 4 || query.length > 64) {
      return []
    }

    const wordCount = query.split(' ').length

    return nameCandidates
      .map(candidate => {
        const prefix = candidate.core
          .split(' ')
          .slice(0, wordCount)
          .join(' ')

        const score = Math.min(
          getSimilarityScore(query, candidate.core),
          getSimilarityScore(query, prefix)
        )

        return {
          ...candidate,
          score,
        }
      })
      .filter(candidate => candidate.score <= 0.4)
      .sort((a, b) =>
        a.score - b.score ||
        Number(a.source === 'former') -
          Number(b.source === 'former') ||
        a.label.localeCompare(b.label)
      )
      .slice(0, 3)
  }
}