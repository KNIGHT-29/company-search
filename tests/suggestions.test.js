import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  createCompanySuggestions,
} from '../src/lib/suggestions.js'

const companies = [
  {
    name: 'Manthan Logistics Private Limited',
    old_name: 'Harbourly Electricals Pvt Ltd',
    company_number: 'U63241UP2023PTC100000',
  },
  {
    name: 'Manthan Logistics Private Limited',
    old_name: null,
    company_number: 'U63241UP2023PTC100137',
  },
  {
    name: 'Bluepeak Software Private Limited',
    old_name: null,
    company_number: 'U26441RJ1988PLC100137',
  },
]

const suggest = createCompanySuggestions(companies)

test('suggests a similar current company name', () => {
  const results = suggest('Manthan Logixzz')

  assert.equal(
    results[0].label,
    'Manthan Logistics Private Limited'
  )
})

test('includes former names as suggestions', () => {
  const results = suggest('Harbourly Electrczz')

  assert.ok(
    results.some(result =>
      result.label === 'Harbourly Electricals Pvt Ltd' &&
      result.source === 'former'
    )
  )
})

test('deduplicates company name suggestions', () => {
  const results = suggest('Manthan Logixzz')

  const matches = results.filter(result =>
    result.label === 'Manthan Logistics Private Limited'
  )

  assert.equal(matches.length, 1)
})

test('rejects empty, unrelated and excessively long queries', () => {
  assert.deepEqual(suggest(''), [])
  assert.deepEqual(suggest('zzzzzzzzzzzz'), [])
  assert.deepEqual(suggest('a'.repeat(1000)), [])
})

test('suggests similar complete CINs', () => {
  const results = suggest('U63241UP2023PTC100011')

  assert.ok(
    results.some(result =>
      result.label === 'U63241UP2023PTC100000' &&
      result.type === 'cin'
    )
  )
})

test('avoids guessing from short incomplete CIN queries', () => {
  assert.deepEqual(suggest('999999'), [])
})