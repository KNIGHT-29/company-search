import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { buildCompanyIndex } from '../src/lib/companyIndex.js'
import { createFuzzySearch } from '../src/lib/fuzzySearch.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const index = buildCompanyIndex(companies)
const searchFuzzy = createFuzzySearch(index)

test('finds current names with spelling mistakes', () => {
  const results = searchFuzzy('Manthn Logistcs')

  assert.ok(
    results.some(
      result => result.company.coreName === 'manthan logistics'
    )
  )
})

test('finds former names with spelling mistakes', () => {
  const results = searchFuzzy('Everlne Fods')

  const match = results.find(
    result =>
      result.company.company_number === 'U91543WB1991PTC100411'
  )

  assert.ok(match)
  assert.equal(match.matchType, 'old-name-fuzzy')
})

test('supports abbreviated legal suffixes', () => {
  const results = searchFuzzy('Manthan Logistics Pvt Ltd')

  assert.ok(
    results.some(
      result => result.company.coreName === 'manthan logistics'
    )
  )
})

test('preserves companies with duplicate names', () => {
  const results = searchFuzzy('Manthan Logistics')

  const matches = results.filter(
    result =>
      result.company.name === 'Manthan Logistics Private Limited'
  )

  assert.equal(matches.length, 5)
})

test('does not return duplicate CINs', () => {
  const results = searchFuzzy('Everline Foods')

  const uniqueCINs = new Set(
    results.map(result => result.company.company_number)
  )

  assert.equal(uniqueCINs.size, results.length)
})

test('sorts results by relevance score', () => {
  const results = searchFuzzy('Bluepek Softwre')
  const scores = results.map(result => result.score)

  assert.ok(results.length > 0)

  assert.deepEqual(
    scores,
    [...scores].sort((a, b) => a - b)
  )
})

test('handles empty and very short queries', () => {
  assert.deepEqual(searchFuzzy(''), [])
  assert.deepEqual(searchFuzzy('a'), [])
  assert.deepEqual(searchFuzzy('  '), [])
})

test('handles unrelated and excessively long queries', () => {
  assert.deepEqual(searchFuzzy('zzzzzzzzzzzz'), [])
  assert.deepEqual(searchFuzzy('a'.repeat(1000)), [])
})