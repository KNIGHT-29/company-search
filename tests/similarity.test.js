import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import {
  editDistance,
  matchesAllWords,
} from '../src/lib/similarity.js'

import { createCompanySearch } from '../src/lib/search.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const search = createCompanySearch(companies)

test('calculates edit distance for spelling errors', () => {
  assert.equal(editDistance('manthn', 'manthan'), 1)
  assert.equal(editDistance('foods', 'foods'), 0)
})

test('handles adjacent character transposition', () => {
  assert.equal(editDistance('acitve', 'active'), 1)
})

test('accepts queries containing multiple spelling errors', () => {
  assert.equal(
    matchesAllWords(
      'manthn logistcs',
      'manthan logistics'
    ),
    true
  )
})

test('rejects unrelated brands sharing industry keywords', () => {
  assert.equal(
    matchesAllWords(
      'manthn logistcs',
      'aarohan logistics'
    ),
    false
  )
})

test('does not supplement direct matches with fuzzy results', () => {
  const results = search('Manthan Logistics')

  assert.ok(results.length > 0)

  assert.ok(
    results.every(
      result => !result.matchType.endsWith('-fuzzy')
    )
  )

  const duplicateNames = results.filter(
    result =>
      result.company.name ===
      'Manthan Logistics Private Limited'
  )

  assert.equal(duplicateNames.length, 5)
})

test('retains fuzzy matching for mistyped former names', () => {
  const results = search('Everlne Fods')

  assert.ok(
    results.some(result =>
      result.company.company_number ===
        'U91543WB1991PTC100411' &&
      result.matchType === 'old-name-fuzzy'
    )
  )
})