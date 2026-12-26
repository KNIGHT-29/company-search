import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { createCompanySearch } from '../src/lib/search.js'

import {
  EMPTY_FILTERS,
  getFilterOptions,
  toggleValue,
  applyFilters,
  getFacetCounts,
} from '../src/lib/filters.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const search = createCompanySearch(companies)
const allResults = search('')

test('extracts all states and statuses', () => {
  const options = getFilterOptions(companies)

  assert.equal(options.states.length, 10)
  assert.equal(options.statuses.length, 4)
})

test('returns all companies without active filters', () => {
  const results = applyFilters(allResults, EMPTY_FILTERS)

  assert.equal(results.length, 600)
})

test('filters active companies', () => {
  const results = applyFilters(allResults, {
    states: [],
    statuses: ['Active'],
  })

  assert.equal(results.length, 339)
})

test('supports multiple statuses using OR logic', () => {
  const results = applyFilters(allResults, {
    states: [],
    statuses: ['Active', 'Amalgamated'],
  })

  assert.equal(results.length, 430)
})

test('combines state and status using AND logic', () => {
  const results = applyFilters(allResults, {
    states: ['Rajasthan'],
    statuses: ['Active'],
  })

  const expected = companies.filter(company =>
    company.state === 'Rajasthan' &&
    company.status === 'Active'
  )

  assert.equal(results.length, expected.length)

  assert.ok(
    results.every(({ company }) =>
      company.state === 'Rajasthan' &&
      company.status === 'Active'
    )
  )
})

test('calculates initial live counts', () => {
  const counts = getFacetCounts(allResults, EMPTY_FILTERS)

  assert.equal(counts.statuses.get('Active'), 339)
  assert.equal(counts.statuses.get('Amalgamated'), 91)
  assert.equal(counts.statuses.get('Strike Off'), 85)
  assert.equal(counts.states.get('Rajasthan'), 65)
})

test('updates status counts using selected states', () => {
  const counts = getFacetCounts(allResults, {
    states: ['Rajasthan'],
    statuses: [],
  })

  const expected = companies.filter(company =>
    company.state === 'Rajasthan' &&
    company.status === 'Active'
  ).length

  assert.equal(
    counts.statuses.get('Active') ?? 0,
    expected
  )
})

test('updates state counts using selected statuses', () => {
  const counts = getFacetCounts(allResults, {
    states: [],
    statuses: ['Active'],
  })

  const expected = companies.filter(company =>
    company.status === 'Active' &&
    company.state === 'Rajasthan'
  ).length

  assert.equal(
    counts.states.get('Rajasthan') ?? 0,
    expected
  )
})

test('calculates counts from search results', () => {
  const searchResults = search('Manthan Logistics')

  const counts = getFacetCounts(
    searchResults,
    EMPTY_FILTERS
  )

  const total = [...counts.statuses.values()]
    .reduce((sum, count) => sum + count, 0)

  assert.equal(total, searchResults.length)
})

test('toggles filter selections without mutation', () => {
  const original = ['Active']

  const added = toggleValue(original, 'Strike Off')
  const removed = toggleValue(added, 'Active')

  assert.deepEqual(original, ['Active'])
  assert.deepEqual(added, ['Active', 'Strike Off'])
  assert.deepEqual(removed, ['Strike Off'])
})

test('handles filters that produce no results', () => {
  const results = applyFilters(allResults, {
    states: ['Nonexistent State'],
    statuses: [],
  })

  assert.deepEqual(results, [])
})

test('preserves search result ranking during filtering', () => {
  const searchResults = search('Manthan Logistics')

  const filtered = applyFilters(searchResults, {
    states: [],
    statuses: ['Active'],
  })

  const expected = searchResults.filter(
    result => result.company.status === 'Active'
  )

  assert.deepEqual(filtered, expected)
})