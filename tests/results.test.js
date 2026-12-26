import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  sortResults,
  paginateResults,
} from '../src/lib/results.js'

const results = [
  {
    company: {
      company_number: '001',
      name: 'Bluepeak',
      incorporated: '2020-01-01',
      paid_up_capital_inr: 200000,
    },
  },
  {
    company: {
      company_number: '002',
      name: 'Aarohan',
      incorporated: '1990-01-01',
      paid_up_capital_inr: 2000000,
    },
  },
  {
    company: {
      company_number: '003',
      name: 'Manthan',
      incorporated: '2024-01-01',
      paid_up_capital_inr: 1000000,
    },
  },
]

test('preserves relevance ordering', () => {
  assert.deepEqual(
    sortResults(results, 'relevance'),
    results
  )
})

test('sorts alphabetically without modifying original results', () => {
  const sorted = sortResults(results, 'name-asc')

  assert.equal(sorted[0].company.name, 'Aarohan')
  assert.equal(results[0].company.name, 'Bluepeak')
})

test('sorts by paid-up capital', () => {
  const sorted = sortResults(results, 'capital-high')

  assert.equal(
    sorted[0].company.paid_up_capital_inr,
    2000000
  )
})

test('sorts by most recent incorporation date', () => {
  const sorted = sortResults(results, 'newest')

  assert.equal(sorted[0].company.name, 'Manthan')
})

test('returns the appropriate records for a page', () => {
  const first = paginateResults(results, 1, 2)
  const second = paginateResults(results, 2, 2)

  assert.equal(first.items.length, 2)
  assert.equal(second.items.length, 1)
  assert.equal(second.start, 3)
  assert.equal(second.end, 3)
})

test('clamps page numbers to valid bounds', () => {
  assert.equal(
    paginateResults(results, 100, 2).page,
    2
  )

  assert.equal(
    paginateResults(results, -5, 2).page,
    1
  )
})

test('handles empty results', () => {
  const pagination = paginateResults([], 1, 12)

  assert.equal(pagination.start, 0)
  assert.equal(pagination.end, 0)
  assert.equal(pagination.total, 0)
  assert.deepEqual(pagination.items, [])
})