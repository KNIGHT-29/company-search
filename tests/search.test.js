import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { createCompanySearch } from '../src/lib/search.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const search = createCompanySearch(companies)

test('returns all companies for empty search', () => {
  assert.equal(search('').length, 600)
  assert.equal(search('   ').length, 600)
})

test('finds an exact CIN', () => {
  const results = search('U63241UP2023PTC100000')

  assert.equal(results.length, 1)
  assert.equal(results[0].matchType, 'cin-exact')
})

test('finds company using partial CIN', () => {
  const results = search('100000')

  assert.equal(
    results[0].company.company_number,
    'U63241UP2023PTC100000'
  )
})

test('handles a mistyped CIN', () => {
  const results = search('U63241UP2023PTC100001')

  assert.ok(
    results.some(result =>
      result.company.company_number === 'U63241UP2023PTC100000' &&
      result.matchType === 'cin-fuzzy'
    )
  )
})

test('handles an extra character in a CIN', () => {
  const results = search('U63241UP2023PTC1000000')

  assert.ok(
    results.some(result =>
      result.company.company_number === 'U63241UP2023PTC100000'
    )
  )
})

test('ranks exact duplicate names first', () => {
  const results = search('Manthan Logistics Pvt Ltd')

  const exactMatches = results.slice(0, 5)

  assert.equal(exactMatches.length, 5)

  assert.ok(
    exactMatches.every(result =>
      result.company.name === 'Manthan Logistics Private Limited' &&
      result.matchType === 'name-exact'
    )
  )
})

test('prioritizes matching legal suffix', () => {
  const fixture = [
    {
      company_number: 'U11111UP2000PTC100001',
      name: 'Example Trading Private Limited',
      old_name: null,
    },
    {
      company_number: 'U11111UP2000PLC100002',
      name: 'Example Trading Limited',
      old_name: null,
    },
  ]

  const fixtureSearch = createCompanySearch(fixture)
  const results = fixtureSearch('Example Trading Ltd')

  assert.equal(results[0].company.name, 'Example Trading Limited')
  assert.equal(results[0].matchType, 'name-exact')
})

test('identifies former name matches', () => {
  const results = search('Everline Foods Pvt Ltd')

  const result = results.find(
    result =>
      result.company.company_number === 'U91543WB1991PTC100411'
  )

  assert.ok(result)
  assert.equal(result.matchType, 'old-name-exact')
  assert.equal(result.matchReason, 'Former name match')
})

test('supports partial company names', () => {
  const results = search('Manthan')

  assert.ok(results.length > 0)
  assert.equal(results[0].matchType, 'name-prefix')
})

test('supports spelling mistakes in company names', () => {
  const results = search('Manthn Logistcs')

  assert.ok(
    results.some(result =>
      result.company.coreName === 'manthan logistics' &&
      result.matchType === 'name-fuzzy'
    )
  )
})

test('returns unique CINs', () => {
  const results = search('Everline Foods')
  const cins = new Set(
    results.map(result => result.company.company_number)
  )

  assert.equal(cins.size, results.length)
})

test('handles invalid, unrelated and very long queries', () => {
  assert.deepEqual(search('!!!'), [])
  assert.deepEqual(search('zzzzzzzzzzzz'), [])
  assert.deepEqual(search('a'.repeat(1000)), [])
})