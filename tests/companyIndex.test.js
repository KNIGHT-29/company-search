import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

import { buildCompanyIndex } from '../src/lib/companyIndex.js'

const companies = JSON.parse(
  readFileSync(
    new URL('../src/data/companies.json', import.meta.url),
    'utf-8'
  )
)

const index = buildCompanyIndex(companies)

test('indexes all 600 companies', () => {
  assert.equal(index.length, 600)
})

test('preserves unique company numbers', () => {
  const uniqueCINs = new Set(
    index.map(company => company.normalizedCIN)
  )

  assert.equal(uniqueCINs.size, 600)
})

test('normalizes current company names', () => {
  assert.equal(
    index[0].normalizedName,
    'chandika textiles private limited'
  )

  assert.equal(
    index[0].coreName,
    'chandika textiles'
  )
})

test('normalizes historical company names', () => {
  const company = index.find(
    company => company.old_name === 'Everline Foods Pvt Ltd'
  )

  assert.equal(
    company.normalizedOldName,
    'everline foods private limited'
  )

  assert.equal(company.coreOldName, 'everline foods')
})

test('handles missing historical names', () => {
  const company = index.find(
    company => company.old_name === null
  )

  assert.equal(company.normalizedOldName, '')
  assert.equal(company.coreOldName, '')
})

test('does not modify original records', () => {
  assert.equal(companies[0].normalizedName, undefined)
  assert.notEqual(index[0], companies[0])
})

test('preserves duplicate company names', () => {
  const matches = index.filter(
    company =>
      company.normalizedName ===
      'manthan logistics private limited'
  )

  assert.equal(matches.length, 5)
})