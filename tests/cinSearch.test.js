import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { buildCompanyIndex } from '../src/lib/companyIndex.js'
import { searchByCIN, isCINQuery } from '../src/lib/cinSearch.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const index = buildCompanyIndex(companies)

test('finds exact CIN', () => {
  const results = searchByCIN('U63241UP2023PTC100000', index)

  assert.equal(results.length, 1)
  assert.equal(results[0].matchType, 'cin-exact')

  assert.equal(
    results[0].company.name,
    'Chandika Textiles Private Limited'
  )
})

test('handles lowercase CIN', () => {
  const results = searchByCIN('u63241up2023ptc100000', index)

  assert.equal(results.length, 1)
  assert.equal(results[0].matchType, 'cin-exact')
})

test('finds company using last six digits', () => {
  const results = searchByCIN('100000', index)

  assert.equal(results[0].matchType, 'cin-suffix')

  assert.equal(
    results[0].company.company_number,
    'U63241UP2023PTC100000'
  )
})

test('handles formatted CIN', () => {
  const results = searchByCIN(
    'U63241 UP 2023 PTC 100000',
    index
  )

  assert.equal(results.length, 1)
  assert.equal(results[0].matchType, 'cin-exact')
})

test('matches CIN prefix', () => {
  const results = searchByCIN('U63241', index)

  assert.equal(results[0].matchType, 'cin-prefix')
})

test('matches CIN substring', () => {
  const results = searchByCIN('UP2023', index)

  assert.ok(results.length > 0)
  assert.equal(results[0].matchType, 'cin-partial')
})

test('rejects ordinary company names as CIN queries', () => {
  assert.equal(isCINQuery('Manthan Logistics'), false)
})

test('rejects empty and very short queries', () => {
  assert.deepEqual(searchByCIN('', index), [])
  assert.deepEqual(searchByCIN('12', index), [])
})

test('returns no results for a nonexistent CIN', () => {
  assert.deepEqual(
    searchByCIN('U00000ZZ1900PTC999999', index),
    []
  )
})

test('rejects excessively long CIN queries', () => {
  assert.deepEqual(searchByCIN('1'.repeat(1000), index), [])
})

test('sorts CIN matches by priority', () => {
  const results = searchByCIN('2023', index)
  const priorities = results.map(result => result.priority)

  assert.deepEqual(
    priorities,
    [...priorities].sort((a, b) => a - b)
  )
})